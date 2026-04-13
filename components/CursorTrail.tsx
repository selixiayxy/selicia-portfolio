'use client'

import { useEffect, useRef } from 'react'

export default function CursorTrail() {
  const containerRef = useRef<HTMLDivElement>(null)
  const lastTime = useRef(0)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      // Throttle — spawn a rectangle every 30ms max
      const now = Date.now()
      if (now - lastTime.current < 30) return
      lastTime.current = now

      const rect = document.createElement('div')

      // Slight random variation in size and rotation for organic feel
      const w = 8 + Math.random() * 8          // 8–16px wide
      const h = 12 + Math.random() * 10        // 12–22px tall
      const rotate = (Math.random() - 0.5) * 30 // ±15deg

      rect.style.cssText = `
        position: fixed;
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        width: ${w}px;
        height: ${h}px;
        background: #D58CFF;
        pointer-events: none;
        transform: translate(-50%, -50%) rotate(${rotate}deg);
        opacity: 1;
        transition: opacity 0.6s ease, transform 0.6s ease;
        z-index: 9999;
      `

      container.appendChild(rect)

      // Trigger fade + shrink on next frame
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          rect.style.opacity = '0'
          rect.style.transform = `translate(-50%, -50%) rotate(${rotate}deg) scale(0.3)`
        })
      })

      // Remove from DOM after transition
      setTimeout(() => {
        if (container.contains(rect)) container.removeChild(rect)
      }, 650)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 9998 }}
    />
  )
}
