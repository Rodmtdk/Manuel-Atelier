import type { Metadata, Viewport } from "next"
import { Space_Grotesk, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { HeaderNav } from "@/components/header-nav"
import { Footer } from "@/components/footer"
import { QuickActions } from "@/components/quick-actions"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export const metadata: Metadata = {
  title: "Manuel d’Atelier | Comprendre et pratiquer l’usinage",
  description:
    "Guides d’usinage, méthodes d’atelier et calculateurs pratiques pour apprendre et progresser.",
}

export const viewport: Viewport = {
  themeColor: "#172a36",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="bg-background">
      <body className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans`}>
        <HeaderNav />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <Footer />
        <QuickActions />
      </body>
    </html>
  )
}
