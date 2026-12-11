import type { Metadata, Viewport } from "next"
import { Space_Grotesk, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { linksForSection, manualSections } from "@/lib/manual-sections"
import { HeaderNav } from "@/components/header-nav"
import { Footer } from "@/components/footer"
import { Bambino } from "@/components/bambino"
import { QuickActions } from "@/components/quick-actions"

const sans = Space_Grotesk({ subsets: ["latin"], variable: "--atelier-sans", display: "swap" })
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--atelier-mono", display: "swap" })

export const metadata: Metadata = {
  title: "Manuel d’Atelier | Manuel d’usinage",
  description: "Le manuel d’usinage : procédés, matériaux, sécurité et calculateurs d’atelier pour la coupe, les tolérances, les filetages, le serrage et la masse des barres.",
}

export const viewport: Viewport = {
  themeColor: "#fafaf9",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" id="haut" className={`${sans.variable} ${mono.variable} bg-background`}>
      <body className="font-sans">
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <HeaderNav sections={manualSections.map((section) => ({
          id: section.id,
          label: section.label,
          links: linksForSection(section),
        }))} />
        <main id="contenu" tabIndex={-1} className="min-h-[60vh]">{children}</main>
        <Footer />
        <Bambino />
        <QuickActions />
      </body>
    </html>
  )
}
