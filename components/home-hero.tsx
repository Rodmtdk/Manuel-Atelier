import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"

export function HomeHero() {
  return (
    <section className="relative flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-ink text-paper">
      <Image src="/images/atelier-precision.png" alt="Pièce métallique montée sur un tour de précision" fill priority className="object-cover object-[60%_center]" sizes="100vw" />
      <div className="absolute inset-0 bg-ink/35" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-[1600px] flex-col items-start px-6 pb-10 pt-20 sm:px-10 md:pb-12 lg:px-16">
        <p className="flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-paper"><span className="h-2 w-8 bg-accent" aria-hidden="true" />Le savoir prend forme ici.</p>
        <h1 className="mt-5 max-w-3xl text-balance text-6xl font-bold leading-[0.95] tracking-[-0.06em] sm:text-7xl lg:text-8xl">La matière.<br />Le geste.<br /><span className="text-highlight">Vous.</span></h1>
        <p className="mt-6 max-w-sm text-base leading-relaxed text-paper sm:text-lg">Entrez dans le monde de l’usinage, une découverte à la fois.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#explorer" className="group inline-flex min-h-12 items-center gap-12 bg-primary px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-accent">Explorer l’atelier <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-y-1" aria-hidden="true" /></Link>
          <Link href="/demarrage" className="group inline-flex min-h-12 items-center gap-5 border border-paper/70 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-paper transition-colors hover:bg-paper hover:text-ink">Je débute <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </div>
      <span className="absolute bottom-8 right-8 hidden font-mono text-xs uppercase tracking-widest text-paper/80 md:block">Manuel d’Atelier / Depuis le geste</span>
    </section>
  )
}
