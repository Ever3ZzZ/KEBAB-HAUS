import Image from "next/image"
import { signatureCards } from "@/lib/menu"
import Reveal from "./Reveal"
import Tilt from "./Tilt"

export default function Signature() {
  return (
    <section className="signature" id="klassiker">
      <div className="container">
        <div className="sec-head">
          <Reveal className="eyebrow">Bestseller</Reveal>
          <Reveal variant="blur">
            <h2>
              Fünf Gründe, sofort
              <br />
              vorbeizukommen.
            </h2>
          </Reveal>
        </div>
        <div className="sig-grid">
          {signatureCards.map((card) => (
            <Reveal key={card.name} variant="mask" delay={card.delay}>
              <Tilt className="sig-card">
                <Image
                  src={card.img}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 20vw"
                />
                <div className="sig-meta">
                  <span className="tag">{card.tag}</span>
                  <h3>{card.name}</h3>
                  <p className="price">
                    ab <b>{card.price}</b>
                  </p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
