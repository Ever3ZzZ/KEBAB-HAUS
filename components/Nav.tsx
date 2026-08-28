"use client"

import { useEffect, useState } from "react"

const LINKS = [
  { href: "#klassiker", label: "Klassiker" },
  { href: "#menu", label: "Speisekarte" },
  { href: "#galerie", label: "Galerie" },
  { href: "#ueber", label: "\u00dcber uns" },
  { href: "#kontakt", label: "Kontakt" },
]

export default function Nav() {
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setSolid(window.scrollY > 40)
        ticking = false
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className={`nav${solid ? " solid" : ""}`}>
      <a className="logo" href="#start">
        KEBAP<b>HAUS</b>
        <span className="dot">.</span>
      </a>
      <nav className="nav-links" aria-label="Hauptnavigation">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="tel:+499716992693">
        0971 699 26 93
      </a>
    </header>
  )
}
