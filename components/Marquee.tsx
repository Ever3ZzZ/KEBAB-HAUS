const ITEMS = [
  "Drehspieß",
  "Pizza",
  "Falafel",
  "Hausgemachte Soßen",
  "Täglich frisch",
  "Terrasse",
]

export default function Marquee() {
  // Content is duplicated so the CSS keyframe loop is seamless.
  const loop = [...ITEMS, ...ITEMS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`}>
            {item} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}
