export default function Footer() {
  return (
    <footer>
      <span className="logo">
        SULTAN<b>KEBAP</b>
        <span className="dot">.</span>
      </span>
      <span>Hauptstraße 45 · 10115 Berlin · 030 12345678 · info@sultan-kebap-demo.de</span>
      <span>© {new Date().getFullYear()} SULTAN KEBAP</span>
      <small style={{ flexBasis: "100%", textAlign: "center" }}>
        Hinweis: Dies ist ein fiktives Design-Konzept / Demo-Projekt zu Portfolio-Zwecken.
      </small>
    </footer>
  )
}
