import { useEffect, useState, useRef } from 'react'
import { useLocation } from 'react-router-dom'

interface Props {
  children: React.ReactNode
}

export default function PageTransition({ children }: Props) {
  const location = useLocation()
  const [displayChildren, setDisplayChildren] = useState(children)
  const [curtainState, setCurtainState] = useState<'idle' | 'closing' | 'opening'>('idle')
  const prevKey = useRef(location.key)

  useEffect(() => {
    if (location.key !== prevKey.current) {
      setCurtainState('closing')
      const closeTimeout = setTimeout(() => {
        prevKey.current = location.key
        setDisplayChildren(children)
        window.scrollTo({ top: 0 })
        setCurtainState('opening')
        const openTimeout = setTimeout(() => {
          setCurtainState('idle')
        }, 800)
        return () => clearTimeout(openTimeout)
      }, 700)
      return () => clearTimeout(closeTimeout)
    }
  }, [location.key, children])

  return (
    <>
      {/* Curtain overlay */}
      <div className={`curtain ${curtainState === 'closing' ? 'closing' : curtainState === 'opening' ? 'opening' : ''}`}>
        <div className="curtain__panel" />
        <div className="curtain__panel" />
        <div className="curtain__panel" />
        <div className="curtain__panel" />
        <div className="curtain__panel" />
        <div className="curtain__panel" />
      </div>
      <div
        className="curtain__mark"
        style={{ opacity: curtainState !== 'idle' ? 1 : 0 }}
      >
        <em style={{ fontStyle: 'italic' }}></em>
      </div>

      {displayChildren}
    </>
  )
}
