import Link from "next/link"
import { ArrowUpRight, Calculator, Compass } from "lucide-react"

export function QuickActions() {
  return (
    <nav aria-label="Accès rapides" className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-center gap-1 rounded-full border border-paper/20 bg-ink p-1.5 text-paper shadow-xl sm:inset-x-auto sm:bottom-6 sm:right-6">
      <Link href="/#explorer" className="group flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-3 text-xs font-bold transition-colors hover:bg-paper/15 sm:flex-none sm:px-4">
        <Compass className="h-4 w-4" aria-hidden="true" /> Explorer
      </Link>
      <Link href="/demarrage" className="group flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-3 text-xs font-bold text-primary-foreground transition-colors hover:bg-accent sm:flex-none sm:px-4">
        Débuter <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </Link>
      <Link href="/calculateur" className="group flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-3 text-xs font-bold transition-colors hover:bg-paper/15 sm:flex-none sm:px-4">
        <Calculator className="h-4 w-4" aria-hidden="true" /> Calculer
      </Link>
    </nav>
  )
}
