import { useEffect, useRef, useState } from 'react'
import dotAnimation from '../assets/dot (1).json'

interface GlobalLottieLoaderProps {
  visible: boolean
}

interface LottieAnimation {
  destroy: () => void
}

interface LottiePlayer {
  loadAnimation: (params: {
    container: Element
    renderer: 'svg' | 'canvas' | 'html'
    loop: boolean
    autoplay: boolean
    animationData: unknown
  }) => LottieAnimation
}

declare global {
  interface Window {
    lottie?: LottiePlayer
  }
}

const LOTTIE_SCRIPT_ID = 'global-lottie-web-script'
const LOTTIE_SCRIPT_SRC = 'https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js'

function loadLottieScript() {
  if (window.lottie) {
    return Promise.resolve(window.lottie)
  }

  const existing = document.getElementById(LOTTIE_SCRIPT_ID) as HTMLScriptElement | null
  if (existing) {
    return new Promise<LottiePlayer>((resolve, reject) => {
      existing.addEventListener('load', () => {
        if (window.lottie) resolve(window.lottie)
      })
      existing.addEventListener('error', () => reject(new Error('No se pudo cargar Lottie.')))
    })
  }

  return new Promise<LottiePlayer>((resolve, reject) => {
    const script = document.createElement('script')
    script.id = LOTTIE_SCRIPT_ID
    script.src = LOTTIE_SCRIPT_SRC
    script.async = true

    script.onload = () => {
      if (window.lottie) {
        resolve(window.lottie)
      } else {
        reject(new Error('Lottie no se inicializo correctamente.'))
      }
    }

    script.onerror = () => reject(new Error('No se pudo cargar Lottie.'))

    document.head.appendChild(script)
  })
}

export default function GlobalLottieLoader({ visible }: GlobalLottieLoaderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const animationRef = useRef<LottieAnimation | null>(null)
  const [failedToLoad, setFailedToLoad] = useState(false)

  useEffect(() => {
    let mounted = true

    loadLottieScript()
      .then((lottie) => {
        if (!mounted || !containerRef.current) return

        animationRef.current?.destroy()
        animationRef.current = lottie.loadAnimation({
          container: containerRef.current,
          renderer: 'svg',
          loop: true,
          autoplay: true,
          animationData: dotAnimation,
        })
      })
      .catch(() => {
        if (mounted) {
          setFailedToLoad(true)
        }
      })

    return () => {
      mounted = false
      animationRef.current?.destroy()
      animationRef.current = null
    }
  }, [])

  return (
    <div
      className={`fixed inset-0 z-100 flex items-center justify-center bg-sand-50/90 backdrop-blur-sm transition-opacity duration-300 ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-hidden={!visible}
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3">
        {failedToLoad ? (
          <div className="w-10 h-10 border-2 border-sand-300 border-t-sand-700 rounded-full animate-spin" />
        ) : (
          <div ref={containerRef} className="w-32 h-32" />
        )}
        <p className="text-xs tracking-[0.25em] uppercase text-sand-500">Cargando</p>
      </div>
    </div>
  )
}