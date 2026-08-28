import Reveal from "./Reveal"

const MAPS_URL =
  "https://maps.google.com/?q=Kebap+Haus,+Ob.+Marktstra%C3%9Fe+7,+97688+Bad+Kissingen"

export default function Contact() {
  return (
    <section className="contact" id="kontakt">
      <div className="container contact-inner">
        <Reveal className="eyebrow">Kontakt</Reveal>
        <Reveal variant="blur">
          <h2>
            Hunger?
            <br />
            <em className="grad-text">Wir sind da.</em>
          </h2>
        </Reveal>
        <Reveal>
          <p className="sub2">
            Anrufen, abholen oder direkt auf der Terrasse genießen — ganz ohne Reservierung.
          </p>
        </Reveal>
        <Reveal className="contact-cta">
          <a className="btn btn-primary" href="tel:+499716992693">
            0971 699 26 93
          </a>
          <a className="btn btn-ghost" href={MAPS_URL} target="_blank" rel="noopener">
            Route planen
          </a>
        </Reveal>
        <div className="info-grid">
          <Reveal delay={0.05}>
            <div className="info">
              <span className="k">Adresse</span>
              <p>
                Ob. Marktstraße 7<small>97688 Bad Kissingen</small>
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="info">
              <span className="k">Öffnungszeiten</span>
              <p>
                Täglich bis 21:30 Uhr
                <small>Terrasse vorhanden · keine Reservierung nötig</small>
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="info">
              <span className="k">Bestellung</span>
              <p>
                0971 699 26 93
                <small>Abholung &amp; Verzehr vor Ort · 10–20 € pro Person</small>
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
