"use client"

import { useRef, type MouseEvent, type ReactNode } from "react"

type TiltProps = {
  children: ReactNode
  className?: string
}

/**
 * Cursor-follow 3D tilt (max ~5deg). The element's CSS reads the
 * --rx / --ry custom properties set here. Respects reduced motion.
 */
export default function Tilt({ children, className }: TiltProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (!window.matchMedia("(pointer: fine)").matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty("--rx", (x * 5).toFixed(3))
    el.style.setProperty("--ry", (-y * 5).toFixed(3))
  }

  const handleLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty("--rx", "0")
    el.style.setProperty("--ry", "0")
  }

  return (
    <div ref={ref} className={className} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {children}
    </div>
  )
}
