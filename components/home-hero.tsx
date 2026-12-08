import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function HomeHero() {
  return (
    <section className="bg-paper px-5 pb-16 pt-12 text-ink md:px-8 md:pb-24 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <p className="mb-8 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em]">
              <span className="h-2 w-2 bg-highlight" aria-hidden="true" />
              Le manuel d’atelier
            </p>
            <h1 className="max-w-2xl text-balance text-5xl font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl">
              L’usinage, <span className="bg-highlight px-1">expliqué</span> simplement.
            </h1>
            <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Les gestes, les outils et les calculs pour comprendre le fraisage, le tournage et la rectification.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/demarrage" className="inline-flex min-h-12 items-center gap-4 bg-ink px-5 py-3 text-sm font-bold text-paper transition-colors hover:bg-highlight hover:text-ink">
                Par où commencer ? <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/calculateur" className="inline-flex min-h-12 items-center gap-2 border-b border-ink text-sm font-bold text-ink transition-colors hover:border-transparent">
                Aller au calculateur <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <figure className="min-w-0">
            <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mesure1-NTzOlWysMlPU9zAL42mKYDBHo9LSGJ.jpg"
                alt="Plans techniques, pièces usinées et instruments de mesure"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
            <figcaption className="mt-3 flex justify-between gap-4 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <span>Comprendre la mécanique</span>
              <span>Du plan à la pièce</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
