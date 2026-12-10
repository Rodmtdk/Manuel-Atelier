import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

interface PageHeaderProps {
  title: string
  subtitle: string
  badge?: string
  backgroundImage?: string
}

export function PageHeader({ title, subtitle, badge, backgroundImage }: PageHeaderProps) {
  return (
    <section className="overflow-hidden bg-ink text-paper">
      <div className={`mx-auto max-w-6xl px-5 md:px-8 ${backgroundImage ? "grid items-stretch gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-16" : ""}`}>
        <div className="flex flex-col items-start py-10 md:py-16 lg:py-20">
          <Link href="/" className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-paper/65 transition-colors hover:text-paper"><span>Manuel d’atelier</span><ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" /><span>{badge || "Guide"}</span></Link>
          {badge && <p className="mt-10 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-highlight"><span className="h-px w-8 bg-highlight" aria-hidden="true" />{badge}</p>}
          <h1 className="mt-5 max-w-3xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-paper/75 sm:text-lg">{subtitle}</p>
        </div>
        {backgroundImage && <div className="relative min-h-64 overflow-hidden rounded-t-xl bg-secondary lg:mt-12 lg:min-h-96"><Image src={backgroundImage} alt="" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" priority /></div>}
      </div>
    </section>
  )
}
