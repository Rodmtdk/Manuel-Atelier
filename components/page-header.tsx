import Link from "next/link"
import Image from "next/image"
import { ChevronRight } from "lucide-react"

interface PageHeaderProps {
  title: string
  subtitle?: string
  badge?: string
  backgroundImage?: string
}

const routeLabels: Record<string, string> = {
  fraisage: "Fraisage",
  tournage: "Tournage",
  conventionnel: "Conventionnel",
  cnc: "CNC",
  rectification: "Rectification",
  calculateur: "Calculateur",
  securite: "Sécurité",
  "cao-fao": "CAO / FAO",
  rdm: "RDM",
  soudure: "Soudure",
  materiaux: "Matériaux",
  demarrage: "Démarrage",
}

export function PageHeader({ title, subtitle, badge, backgroundImage }: PageHeaderProps) {
  const segments = badge
    ? badge.split("/").map((s) => s.trim()).filter(Boolean).map((segment) => ({
        label: routeLabels[segment.toLowerCase()] || segment,
        href: `/${segment.toLowerCase()}`,
      }))
    : []

  return (
    <section className="relative mb-6 min-h-80 overflow-hidden bg-ink text-paper md:min-h-96">
      {backgroundImage ? (
        <Image src={backgroundImage} alt="" fill priority className="object-cover" sizes="100vw" />
      ) : (
        <Image src="/images/atelier-precision.png" alt="" fill priority className="object-cover" sizes="100vw" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/15" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-80 max-w-7xl flex-col justify-end px-4 pb-8 pt-24 sm:px-8 md:min-h-96 lg:px-12">
        {segments.length > 0 && (
          <nav aria-label="Fil d'Ariane" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-paper/80">
              <li><Link href="/" className="transition-colors hover:text-paper">Accueil</Link></li>
              {segments.map((segment, i) => (
                <li key={segment.href} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3 w-3" aria-hidden="true" />
                  {i < segments.length - 1 ? (
                    <Link href={segment.href} className="transition-colors hover:text-paper">{segment.label}</Link>
                  ) : (
                    <span aria-current="page">{segment.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-4xl text-balance text-4xl font-bold leading-[1.05] tracking-[-0.04em] sm:text-6xl">
          {title.split(" - ")[0]}
          {title.includes(" - ") && <span className="mt-2 block max-w-2xl text-2xl font-semibold tracking-tight text-paper/80 sm:text-3xl">{title.split(" - ").slice(1).join(" - ")}</span>}
        </h1>
        {subtitle && <p className="mt-4 line-clamp-2 max-w-xl text-base leading-relaxed text-paper/85">{subtitle}</p>}
      </div>
    </section>
  )
}
