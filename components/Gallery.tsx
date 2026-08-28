"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { galleryItems } from "@/lib/menu"
import Reveal from "./Reveal"

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement | null>(null)
  const [index, setIndex] = useState(0)

  const goTo = (i: number) => {
    const track = trackRef.current
    if (!track) return
    const clamped = Math.max(0, Math.min(galleryItems.length - 1, i))
    track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" })
  }

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        setIndex(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)))
        raf = 0
      })
    }
    track.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      track.removeEventListener("scroll", onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="gallery" id="galerie">
      <div className="container">
        <div className="sec-head">
          <Reveal className="eyebrow">Galerie</Reveal>
          <Reveal variant="blur">
            <h2>
              Ein Blick genügt.
              <br />
              Der Rest ist Appetit.
            </h2>
          </Reveal>
        </div>

        <Reveal variant="zoom" className="slider-reveal">
          <div className="slider">
            <div className="slider-track" ref={trackRef} aria-label="Fotogalerie">
              {galleryItems.map((item, i) => (
                <figure className="slide" key={item.img}>
                  <Image
                    src={item.img}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1180px) 100vw, 1116px"
                    loading={i === 0 ? undefined : "lazy"}
                  />
                  <figcaption className="slide-cap">
                    <span>{item.caption}</span>
                    <span className="slide-count">
                      {i + 1} / {galleryItems.length}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <button
              type="button"
              className="slider-btn prev"
              aria-label="Vorheriges Foto"
              onClick={() => goTo(index - 1)}
            >
              ←
            </button>
            <button
              type="button"
              className="slider-btn next"
              aria-label="Nächstes Foto"
              onClick={() => goTo(index + 1)}
            >
              →
            </button>
            <div className="slider-dots" role="tablist" aria-label="Foto auswählen">
              {galleryItems.map((item, i) => (
                <button
                  key={item.img}
                  type="button"
                  className={`dot${i === index ? " active" : ""}`}
                  aria-label={`Foto ${i + 1}: ${item.caption}`}
                  aria-selected={i === index}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
