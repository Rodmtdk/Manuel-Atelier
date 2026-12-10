import { PageHeader } from "@/components/page-header"
import { CalculatorTabs } from "@/components/calculator-tabs"

export default function CalculateurPage() {
  return (
    <>
      <PageHeader
        badge="Calculateur"
        title="Calculateur de coupe"
        subtitle="Choisissez votre procédé, renseignez les limites de votre machine et préparez vos réglages de rotation et d’avance."
      />
      <div className="mx-auto max-w-6xl px-4 py-12 lg:px-8">
        <CalculatorTabs />
      </div>
    </>
  )
}
