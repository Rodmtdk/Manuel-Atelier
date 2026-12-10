import type { Metadata } from "next"
import { HomeHero } from "@/components/home-hero"
import { HomeExplore } from "@/components/home-explore"

export const metadata: Metadata = {
  title: "Manuel d’usinage — Manuel d’Atelier",
  description: "Choisir un outil, régler une machine, contrôler une pièce : retrouvez les procédés d’usinage, les références techniques et les calculateurs de coupe.",
}

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeExplore />
    </>
  )
}
