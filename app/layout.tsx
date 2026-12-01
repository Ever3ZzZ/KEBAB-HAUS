import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "SULTAN KEBAP — Berlin · Frisch vom Drehspieß",
  description:
    "SULTAN KEBAP Berlin — saftiges Drehspießfleisch, ofenfrisches Fladenbrot, hausgemachte Soßen und Pizza. Hauptstraße 45 · Tel. 030 12345678",
}

export const viewport: Viewport = {
  themeColor: "#080808",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        {/* Arms the reveal/intro CSS before first paint; without JS the site stays fully visible. */}
        <script
          dangerouslySetInnerHTML={{ __html: `document.body.classList.add("js")` }}
        />
        {children}
      </body>
    </html>
  )
}
