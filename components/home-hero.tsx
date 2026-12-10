import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowRight } from "lucide-react"

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-5 pt-10 md:px-8 md:pt-14">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
          <div className="flex flex-col items-start py-5 lg:py-16">
            <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-paper/70"><span className="h-px w-8 bg-paper/60" aria-hidden="true" /> Le savoir-faire en pratique</p>
            <h1 className="mt-8 max-w-2xl text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">Comprendre.<br />Créer.<br /><span className="text-highlight">Usiner.</span></h1>
            <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-paper/75 sm:text-lg">Des fondamentaux aux gestes de précision, votre guide pour apprendre et progresser en atelier.</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link href="/demarrage" className="group inline-flex min-h-12 items-center gap-8 rounded-md bg-paper px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-highlight">Commencer ici <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
              <Link href="#explorer" className="inline-flex min-h-12 items-center gap-3 rounded-md border border-paper/30 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:bg-paper/10">Explorer les sujets <ArrowDownRight className="h-4 w-4" aria-hidden="true" /></Link>
            </div>
          </div>
          <figure className="relative min-h-80 overflow-hidden rounded-t-xl bg-secondary sm:min-h-96 lg:min-h-[500px]">
            <Image src="/images/atelier-precision.png" alt="Mandrin et pièce métallique sur un tour de précision" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 55vw" />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-5 bg-paper px-5 py-4 text-ink sm:px-6"><span className="h-8 w-1 bg-primary" aria-hidden="true" /><span><span className="block text-sm font-bold">Du plan à la pièce</span><span className="mt-1 block text-xs text-muted-foreground">Les repères pour passer à la pratique</span></span></figcaption>
          </figure>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-paper/20 py-5 font-mono text-[11px] font-medium uppercase tracking-[0.13em] text-paper/70"><span>Apprendre les bases</span><span>Maîtriser les procédés</span><span>Progresser à son rythme</span></div>
      </div>
    </section>
  )
}
