import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"

export function HomeHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-ink text-paper">
      <Image src="/images/atelier-precision.png" alt="Pièce métallique montée sur un tour de précision" fill priority className="object-cover object-[60%_center]" sizes="100vw" />
      <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-7xl flex-col items-start px-5 pb-24 pt-16 sm:px-10 sm:pb-16 md:pb-16 lg:px-12">
        <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-paper"><span className="h-2 w-8 bg-accent" aria-hidden="true" />Le savoir prend forme ici.</p>
        <h1 className="mt-4 max-w-2xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-7xl">La matière.<br />Le geste.<br /><span className="text-highlight">Vous.</span></h1>
        <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper sm:text-base">Entrez dans le monde de l’usinage, une découverte à la fois.</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="#explorer" className="group inline-flex min-h-11 items-center gap-4 bg-primary px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-accent">Explorer l’atelier <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden="true" /></Link>
          <Link href="/demarrage" className="group inline-flex min-h-11 items-center gap-3 border border-paper/70 px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-paper transition-colors hover:bg-paper hover:text-ink">Je débute <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
      <span className="absolute bottom-8 right-8 hidden font-mono text-xs uppercase tracking-widest text-paper/80 md:block">Manuel d’Atelier / Depuis le geste</span>
    </section>
  )
}
