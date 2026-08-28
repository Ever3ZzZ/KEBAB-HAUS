"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

export type RevealVariant = "fade" | "blur" | "left" | "right" | "mask" | "wipe" | "zoom"

type RevealProps = {
  children?: ReactNode
  /** Animation style, mirrors the CSS [data-reveal] variants. */
  variant?: RevealVariant
  /** Stagger delay in seconds. */
  delay?: number
  className?: string
}

/**
 * Scroll-reveal wrapper: hidden until it enters the viewport, then the
 * CSS variant animation plays once. Falls back to visible content when
 * JavaScript or IntersectionObserver is unavailable.
 */
export default function Reveal({ children, variant = "fade", delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (!("IntersectionObserver" in window)) {
      el.classList.add("in")
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in")
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    )
    io.observe(el)

    // Safety net: never leave content hidden.
    const safety = window.setTimeout(() => el.classList.add("in"), 9000)

    return () => {
      io.disconnect()
      window.clearTimeout(safety)
    }
  }, [])

  const style: CSSProperties | undefined =
    delay > 0 ? { transitionDelay: `${delay}s` } : undefined

  return (
    <div ref={ref} data-reveal={variant === "fade" ? "" : variant} className={className} style={style}>
      {children}
    </div>
  )
}
