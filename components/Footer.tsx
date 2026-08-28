export default function Footer() {
  return (
    <footer>
      <span className="logo">
        KEBAP<b>HAUS</b>
        <span className="dot">.</span>
      </span>
      <span>Ob. Marktstraße 7 · 97688 Bad Kissingen · 0971 699 26 93</span>
      <span>© {new Date().getFullYear()} Kebap Haus</span>
    </footer>
  )
}
