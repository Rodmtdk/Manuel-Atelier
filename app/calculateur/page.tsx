import { PageHeader } from "@/components/page-header"
import { CalculatorTabs } from "@/components/calculator-tabs"

export const metadata = {
  title: "Calculateurs d’atelier : coupe, tolérances et assemblage | Manuel d’Atelier",
  description:
    "Réglages de coupe, cotes mini et maxi ISO, filetages métriques, couples de serrage et masses de barres selon le matériau et la section.",
}

export default function CalculateurPage() {
  return (
    <>
      <PageHeader
        badge="Calculateur"
        title="Calculateurs d’atelier"
        subtitle="Réglages de coupe, cotes de contrôle, serrage et masse des bruts."
      />
      <div className="guide-container py-4 sm:py-5">
        <CalculatorTabs />
      </div>
    </>
  )
}
