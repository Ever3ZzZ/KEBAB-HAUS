"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { CATEGORIES, menuItems, type Category } from "@/lib/menu"
import Reveal from "./Reveal"

type Filter = Category | "Alle"

const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, " ").trim()

export default function MenuSection() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<Filter>("Alle")

  const filtered = useMemo(() => {
    const q = normalize(query)
    return menuItems.filter((item) => {
      if (filter !== "Alle" && item.category !== filter) return false
      if (!q) return true
      const haystack = normalize(
        `${item.no ?? ""} ${item.name} ${item.desc ?? ""} ${item.price ?? ""} ${item.category}`,
      )
      return q.split(" ").every((part) => haystack.includes(part))
    })
  }, [query, filter])

  return (
    <section className="menu" id="menu">
      <div className="container">
        <div className="sec-head">
          <Reveal className="eyebrow">Speisekarte</Reveal>
          <Reveal variant="blur">
            <h2>
              Die ganze Karte.
              <br />
              <em className="grad-text">Ein Suchfeld.</em>
            </h2>
          </Reveal>
          <Reveal>
            <p className="sub">
              Alle Gerichte, alle Preise — tippe einen Namen, eine Nummer oder eine Zutat und
              finde sofort dein Lieblingsgericht.
            </p>
          </Reveal>
        </div>

        <Reveal className="mx-tools">
          <input
            className="mx-search"
            type="search"
            placeholder="Gericht, Nummer oder Zutat suchen …"
            aria-label="Speisekarte durchsuchen"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="mx-chips">
            {(["Alle", ...CATEGORIES] as Filter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                className={`chip${filter === cat ? " active" : ""}`}
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="mx-count" aria-live="polite">
            {filtered.length} von {menuItems.length} Positionen
          </p>
        </Reveal>

        {filtered.length === 0 ? (
          <p className="mx-empty">
            Nichts gefunden — probiere z. B. „Pizza“, „Falafel“ oder eine Nummer wie „43“.
          </p>
        ) : (
          <div className="mx-grid">
            {filtered.map((item) => (
              <article key={`${item.category}-${item.no ?? item.name}`} className="mx-card">
                {item.img ? (
                  <div className="mx-media">
                    <Image
                      src={item.img}
                      alt={item.alt ?? item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
                    />
                  </div>
                ) : (
                  <div className="mx-media mx-placeholder" aria-hidden="true">
                    <span className="grad-text">{item.no ?? "\u2726"}</span>
                  </div>
                )}
                <div className="mx-body">
                  <div className="mx-top">
                    <h3 className="mx-name">{item.name}</h3>
                    {item.no && <span className="mx-no">Nr. {item.no}</span>}
                  </div>
                  {item.desc && <p className="mx-desc">{item.desc}</p>}
                  <div className="mx-foot">
                    <span className="mx-cat">{item.category}</span>
                    {item.price && <span className="mx-price">{item.price}</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <Reveal className="extras">
          <span>
            Extra Drehspießfleisch <b>+2,50 €</b>
          </span>
          <span>
            Extra Soße <b>+1,50 €</b>
          </span>
          <span>Alle Pizzen: 28 cm · mit Tomatensoße und Käse</span>
        </Reveal>
        <p className="menu-note">
          Drehspieß aus Kalb- und Putenfleisch · Alle Preise inkl. MwSt.
        </p>
      </div>
    </section>
  )
}
