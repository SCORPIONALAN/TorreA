import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let rafId: number

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`
    }

    function raf() {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`
      rafId = requestAnimationFrame(raf)
    }

    const onOver = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest('a,button,[data-magnet],[data-nav],[data-drag]')
      if (t) {
        ring.classList.add('hover')
        dot.classList.add('hover')
        if ((t as HTMLElement).matches('[data-drag]')) ring.classList.add('drag')
      }
    }

    const onOut = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest('a,button,[data-magnet],[data-nav],[data-drag]')
      if (t) {
        ring.classList.remove('hover', 'drag')
        dot.classList.remove('hover')
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver as EventListener)
    document.addEventListener('pointerout', onOut as EventListener)
    rafId = requestAnimationFrame(raf)

    // Hide default cursor
    document.body.style.cursor = 'none'

    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver as EventListener)
      document.removeEventListener('pointerout', onOut as EventListener)
      cancelAnimationFrame(rafId)
      document.body.style.cursor = ''
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  )
}
