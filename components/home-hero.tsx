import Link from "next/link"
import { ArrowDown } from "lucide-react"
import { WorkshopPlates } from "@/components/workshop-plates"

export function HomeHero() {
  return (
    <section aria-labelledby="cover-title" className="bg-background text-ink">
      <div className="manual-container cover-grid">
        <div className="flex min-w-0 flex-col items-start justify-center">
          <p className="manual-label flex items-center gap-2 text-muted-foreground"><span className="signal-dot" aria-hidden="true" /> Bibliothèque technique</p>
          <h1 id="cover-title" className="cover-title mt-6 text-balance font-medium">Manuel<br />d’usinage.</h1>
          <p className="mt-5 max-w-sm text-pretty text-lg leading-relaxed text-muted-foreground">Choisir un outil, régler une machine, contrôler une pièce.</p>
          <Link href="#explorer" className="manual-button mt-6 sm:mt-8">Explorer le manuel <ArrowDown className="size-4" aria-hidden="true" /></Link>
        </div>
        <WorkshopPlates />
      </div>
    </section>
  )
}
