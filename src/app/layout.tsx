import "./globals.css"
import { UnifrakturMaguntia } from "next/font/google"

const goth = UnifrakturMaguntia({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-goth",
})

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={goth.variable}>
      <body>{children}</body>
    </html>
  )
}
