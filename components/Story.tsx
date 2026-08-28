import Image from "next/image"
import Reveal from "./Reveal"

export default function Story() {
  return (
    <section className="story" id="ueber">
      <div className="container">
        <div className="story-grid">
          <Reveal variant="left" className="story-photos">
            <Image
              className="ph-facade"
              src="/img/facade.jpg"
              alt="Kebap Haus in Bad Kissingen von außen"
              width={1000}
              height={565}
              loading="lazy"
            />
            <Image
              className="ph-interior"
              src="/img/interior.jpg"
              alt="Innenraum des Kebap Haus"
              width={758}
              height={934}
              loading="lazy"
            />
            <Image
              className="ph-team"
              src="/img/team.jpg"
              alt="Das Team des Kebap Haus mit Gästen"
              width={762}
              height={996}
              loading="lazy"
            />
          </Reveal>
          <Reveal variant="right" className="story-copy">
            <p className="eyebrow">Über uns</p>
            <h2>
              Mitten in Bad Kissingen.
              <br />
              <em className="grad-text">Mitten im Herzen.</em>
            </h2>
            <p className="lede2">
              Im Fachwerkhaus an der Oberen Marktstraße drehen sich unsere Spieße seit Jahren
              für Stammgäste, Familien und alle, die ehrliches Essen lieben. Drinnen gemütlich,
              draußen auf der Terrasse — immer frisch, immer herzlich.
            </p>
            <div className="stats">
              <div className="stat">
                <b className="grad-text">4,4 ★</b>
                <span>Google-Bewertung</span>
              </div>
              <div className="stat">
                <b className="grad-text">741</b>
                <span>Bewertungen</span>
              </div>
              <div className="stat">
                <b className="grad-text">50+</b>
                <span>Gerichte</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
