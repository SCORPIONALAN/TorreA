import { useEffect, useState } from 'react'
import axios, { type InternalAxiosRequestConfig } from 'axios'

type LoadingListener = (value: boolean) => void

const listeners = new Set<LoadingListener>()
const requestTimers = new WeakMap<InternalAxiosRequestConfig, ReturnType<typeof setTimeout>>()
const slowRequests = new WeakSet<InternalAxiosRequestConfig>()

const SLOW_REQUEST_THRESHOLD_MS = 700

let visible = false
let activeSlowRequests = 0
let configured = false

function emit() {
  for (const listener of listeners) {
    listener(visible)
  }
}

function setVisible(next: boolean) {
  if (visible === next) return
  visible = next
  emit()
}

function startSlowRequest() {
  activeSlowRequests += 1
  setVisible(true)
}

function endSlowRequest() {
  activeSlowRequests = Math.max(0, activeSlowRequests - 1)
  if (activeSlowRequests === 0) {
    setVisible(false)
  }
}

function settleRequest(config?: InternalAxiosRequestConfig) {
  if (!config) return

  const timer = requestTimers.get(config)
  if (timer) {
    clearTimeout(timer)
    requestTimers.delete(config)
  }

  if (slowRequests.has(config)) {
    slowRequests.delete(config)
    endSlowRequest()
  }
}

export function setupAxiosGlobalLoading() {
  if (configured) return
  configured = true

  axios.interceptors.request.use((config) => {
    const timer = setTimeout(() => {
      slowRequests.add(config)
      startSlowRequest()
    }, SLOW_REQUEST_THRESHOLD_MS)

    requestTimers.set(config, timer)
    return config
  })

  axios.interceptors.response.use(
    (response) => {
      settleRequest(response.config)
      return response
    },
    (error) => {
      settleRequest(error?.config)
      return Promise.reject(error)
    }
  )
}

export function subscribeGlobalLoading(listener: LoadingListener) {
  listeners.add(listener)
  listener(visible)

  return () => {
    listeners.delete(listener)
  }
}

export function useGlobalLoading() {
  const [isLoading, setIsLoading] = useState(visible)

  useEffect(() => subscribeGlobalLoading(setIsLoading), [])

  return isLoading
}