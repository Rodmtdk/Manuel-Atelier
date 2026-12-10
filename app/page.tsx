import type { Metadata } from "next"
import { HomeHero } from "@/components/home-hero"
import { HomeExplore } from "@/components/home-explore"

export const metadata: Metadata = {
  title: "Manuel d’Atelier | Comprendre et pratiquer l’usinage",
  description: "Découvrez l’usinage à votre rythme : fraisage, tournage, méthodes d’atelier et outils pratiques.",
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeExplore />
    </>
  )
}
