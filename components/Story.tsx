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
              src="/img/demo-restaurant-wide.jpg"
              alt="Stilvoller, neutraler Restaurant-Innenraum"
              width={1000}
              height={565}
              loading="lazy"
            />
            <Image
              className="ph-interior"
              src="/img/demo-restaurant-interior.jpg"
              alt="Neutraler Restaurant-Innenraum mit warmem Licht"
              width={758}
              height={934}
              loading="lazy"
            />
            <Image
              className="ph-team"
              src="/img/ai-community.svg"
              alt="KI-generierte, abstrakte Gruppe von Gästen"
              width={762}
              height={996}
              loading="lazy"
            />
          </Reveal>
          <Reveal variant="right" className="story-copy">
            <p className="eyebrow">Über uns</p>
            <h2>
              Mitten in Berlin.
              <br />
              <em className="grad-text">Mitten im Herzen.</em>
            </h2>
            <p className="lede2">
              Bei SULTAN KEBAP dreht sich alles um frisch zubereitete Klassiker, aromatische
              Zutaten und unkomplizierten Genuss. Ob zum Mitnehmen oder vor Ort — immer frisch,
              immer herzlich.
            </p>
            <div className="stats">
              <div className="stat">
                <b className="grad-text">100%</b>
                <span>Demo-Konzept</span>
              </div>
              <div className="stat">
                <b className="grad-text">50+</b>
                <span>Gerichte</span>
              </div>
              <div className="stat">
                <b className="grad-text">Täglich</b>
                <span>frisch zubereitet</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
