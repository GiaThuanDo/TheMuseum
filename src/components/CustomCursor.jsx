import { useEffect, useRef, useState } from 'react'

/**
 * A quiet gold ring that trails the pointer, on fine-pointer (desktop) devices only.
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setEnabled(fine && !reduced)
  }, [])

  useEffect(() => {
    if (!enabled) return
    let ringX = 0,
      ringY = 0,
      targetX = 0,
      targetY = 0
    let raf

    const onMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetX}px, ${targetY}px)`
      }
      const el = document.elementFromPoint(targetX, targetY)
      setHovering(!!el?.closest('a, button, [role="button"], .cursor-interactive'))
    }

    const animate = () => {
      ringX += (targetX - ringX) * 0.16
      ringY += (targetY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px)`
      }
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    raf = requestAnimationFrame(animate)
    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[999] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-gold)]"
      />
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[999] -translate-x-1/2 -translate-y-1/2 rounded-full border transition-[width,height,opacity] duration-200 ease-out"
        style={{
          width: hovering ? 44 : 28,
          height: hovering ? 44 : 28,
          borderColor: 'rgba(176,141,87,0.55)',
          opacity: 0.9,
        }}
      />
    </>
  )
}
