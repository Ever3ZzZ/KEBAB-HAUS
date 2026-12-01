"use client"

import Image from "next/image"
import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  life: number
  max: number
  color: string
  sway: number
}

const EMBER_COLORS = [
  "rgba(242,163,60,",
  "rgba(224,118,42,",
  "rgba(232,192,122,",
  "rgba(200,90,45,",
]

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const innerRef = useRef<HTMLDivElement | null>(null)
  const donerRef = useRef<HTMLElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    const inner = innerRef.current
    const doner = donerRef.current
    const canvas = canvasRef.current
    if (!section || !inner || !doner || !canvas) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const finePointer = window.matchMedia("(pointer: fine)").matches
    const body = document.body
    const timers: number[] = []

    /* ---------- Cinematic intro timeline ---------- */
    const startIntro = () => {
      if (body.classList.contains("play")) return
      body.classList.add("play")
      timers.push(
        window.setTimeout(() => body.classList.add("idle"), reduceMotion ? 0 : 3000),
      )
    }
    if (document.readyState === "complete") {
      startIntro()
    } else {
      window.addEventListener("load", startIntro)
      timers.push(window.setTimeout(startIntro, 600)) // safety net
    }

    /* ---------- Scroll: hero exit (transform + opacity only) ---------- */
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        if (!reduceMotion && y < window.innerHeight * 1.2) {
          const p = y / window.innerHeight
          inner.style.opacity = String(Math.max(0, 1 - p * 1.25))
          inner.style.transform = `translateY(${-y * 0.28}px)`
          doner.style.transform = `translateY(${-y * 0.22}px)`
        }
        ticking = false
      })
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    /* ---------- Mouse parallax via CSS variables ---------- */
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    let parallaxRaf = 0
    const settle = () => {
      parallaxRaf = requestAnimationFrame(() => {
        cx += (tx - cx) * 0.07
        cy += (ty - cy) * 0.07
        section.style.setProperty("--mx", cx.toFixed(4))
        section.style.setProperty("--my", cy.toFixed(4))
        if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
          settle()
        } else {
          parallaxRaf = 0
        }
      })
    }
    const onMove = (e: globalThis.MouseEvent) => {
      const r = section.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2
      if (!parallaxRaf) settle()
    }
    const onLeave = () => {
      tx = 0
      ty = 0
      if (!parallaxRaf) settle()
    }
    if (!reduceMotion && finePointer) {
      section.addEventListener("mousemove", onMove)
      section.addEventListener("mouseleave", onLeave)
    }

    /* ---------- Ember / spice particles (canvas) ---------- */
    const ctx = canvas.getContext("2d")
    const particles: Particle[] = []
    let running = false
    let particleRaf = 0
    let io: IntersectionObserver | null = null

    const resize = () => {
      canvas.width = section.offsetWidth
      canvas.height = section.offsetHeight
    }
    const spawn = (): Particle => ({
      x: canvas.width * (0.45 + Math.random() * 0.55),
      y: canvas.height * (0.35 + Math.random() * 0.65),
      r: 0.7 + Math.random() * 2.1,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.18 + Math.random() * 0.5),
      life: 0,
      max: 240 + Math.random() * 260,
      color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
      sway: Math.random() * Math.PI * 2,
    })
    const frame = () => {
      if (!running || !ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const mx = parseFloat(section.style.getPropertyValue("--mx")) || 0
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.life++
        p.sway += 0.012
        p.x += p.vx + Math.sin(p.sway) * 0.22 + mx * 0.6
        p.y += p.vy
        const t = p.life / p.max
        const alpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85
        if (t >= 1 || p.y < -10) {
          particles[i] = spawn()
          particles[i].y = canvas.height + 8
          continue
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `${p.color}${(alpha * 0.75).toFixed(3)})`
        ctx.shadowColor = "rgba(240,150,60,.8)"
        ctx.shadowBlur = 6
        ctx.fill()
        ctx.shadowBlur = 0
      }
      particleRaf = requestAnimationFrame(frame)
    }

    if (ctx && !reduceMotion) {
      resize()
      window.addEventListener("resize", resize)
      for (let i = 0; i < 42; i++) {
        const p = spawn()
        p.life = Math.random() * p.max
        particles.push(p)
      }
      running = true
      frame()
      // Pause the loop while the hero is offscreen.
      if ("IntersectionObserver" in window) {
        io = new IntersectionObserver((entries) => {
          const visible = entries[0]?.isIntersecting ?? true
          if (visible && !running) {
            running = true
            frame()
          } else if (!visible) {
            running = false
          }
        })
        io.observe(section)
      }
    }

    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener("load", startIntro)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", resize)
      section.removeEventListener("mousemove", onMove)
      section.removeEventListener("mouseleave", onLeave)
      if (parallaxRaf) cancelAnimationFrame(parallaxRaf)
      if (particleRaf) cancelAnimationFrame(particleRaf)
      running = false
      io?.disconnect()
    }
  }, [])

  return (
    <section ref={sectionRef} className="hero" id="start" aria-label="Willkommen">
      <div className="hero-glow" />
      <div className="hero-smoke smoke-a" />
      <div className="hero-smoke smoke-b" />
      <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />
      <div ref={innerRef} className="hero-inner hero-scene">
        <div className="hero-copy">
          <p className="eyebrow">Berlin · Hauptstraße&nbsp;45</p>
          <h1>
            Frisch vom
            <br />
            <em className="grad-text">Drehspieß.</em>
          </h1>
          <p className="lede">
            Saftiges Fleisch, ofenwarmes Fladenbrot und hausgemachte Soßen — jeden Tag frisch
            für dich zubereitet.
          </p>
          <div className="hero-cta">
            <a className="btn btn-primary" href="tel:+493012345678">
              Jetzt bestellen
            </a>
            <a className="btn btn-ghost" href="#menu">
              Speisekarte ansehen
            </a>
          </div>
          <p className="hero-rating">
            <span className="stars" aria-hidden="true">
              ★★★★★
            </span>
            Frisch zubereitet · zum Mitnehmen oder Genießen vor Ort
          </p>
        </div>
        <figure ref={donerRef} className="hero-doner">
          <div className="doner-wrap">
            <div className="doner-float">
              <Image
                src="/img/hero-doner.jpg"
                alt="Schwebender Döner mit frischem Fleisch, Gemüse und Soße"
                width={1000}
                height={667}
                priority
              />
            </div>
          </div>
        </figure>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        Scrollen<span />
      </div>
    </section>
  )
}
