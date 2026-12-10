import { PageHeader } from "@/components/page-header"
import { CalculatorTabs } from "@/components/calculator-tabs"

export const metadata = {
  title: "Calculateur de coupe | Manuel d’Atelier",
  description:
    "Préparez une fiche de tournage, de fraisage ou de rectification : données de coupe documentées, paliers de broche et limites réelles du montage.",
}

export default function CalculateurPage() {
  return (
    <>
      <PageHeader
        badge="Calculateur"
        title="Calculateur de coupe"
        subtitle="Décrivez la coupe pour simuler une rotation. Ajoutez les limites de votre poste pour obtenir une fiche de réglage et son avance."
      />
      <div className="guide-container py-6 sm:py-8">
        <CalculatorTabs />
      </div>
    </>
  )
}
