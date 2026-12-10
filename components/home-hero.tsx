import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowRight } from "lucide-react"

export function HomeHero() {
  return (
    <section className="overflow-hidden bg-paper px-5 pb-8 pt-8 text-ink md:px-8 md:pb-12 md:pt-12">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div className="flex flex-col justify-center py-5 lg:py-16">
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-primary">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" aria-hidden="true" />
              Le savoir-faire en pratique
            </p>
            <h1 className="max-w-2xl text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl xl:text-7xl">
              Comprendre.<br />Créer. <span className="text-primary">Usiner.</span>
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Des fondamentaux aux gestes de précision, votre guide pour apprendre et progresser en atelier.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/demarrage" className="group inline-flex min-h-12 items-center gap-6 rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5">
                Commencer ici <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link href="#explorer" className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-secondary">
                Explorer les sujets <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <figure className="relative min-h-72 overflow-hidden rounded-2xl bg-secondary sm:min-h-96 lg:min-h-[520px]">
            <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mesure1-NTzOlWysMlPU9zAL42mKYDBHo9LSGJ.jpg" alt="Plans techniques, pièces usinées et instruments de mesure" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-xl bg-paper/95 px-4 py-3 text-ink backdrop-blur-sm sm:bottom-6 sm:left-6 sm:right-6 sm:px-5 sm:py-4">
              <span className="text-sm font-bold">Du plan à la pièce</span>
              <span className="text-xs font-medium text-muted-foreground">Le manuel d’atelier</span>
            </figcaption>
          </figure>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground md:mt-12">
          <span>Apprendre les bases</span><span>Maîtriser les procédés</span><span>Progresser à son rythme</span>
        </div>
      </div>
    </section>
  )
}
