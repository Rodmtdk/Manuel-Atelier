import Image from "next/image"
import Link from "next/link"
import { ArrowDownRight, ArrowRight, ArrowUpRight, Plus } from "lucide-react"

const paths = [
  {
    title: "Fraisage",
    subtitle: "La pièce prend forme.",
    links: [
      { label: "Fraisage conventionnel", href: "/fraisage/conventionnel" },
      { label: "Fraisage CNC", href: "/fraisage/cnc" },
    ],
  },
  {
    title: "Tournage",
    subtitle: "Tout part d’une rotation.",
    links: [
      { label: "Tournage conventionnel", href: "/tournage/conventionnel" },
      { label: "Tournage CNC", href: "/tournage/cnc" },
    ],
  },
  {
    title: "Aller plus loin",
    subtitle: "D’autres savoir-faire à explorer.",
    links: [
      { label: "Rectification", href: "/rectification" },
      { label: "CAO / FAO", href: "/cao-fao" },
      { label: "Résistance des matériaux", href: "/rdm" },
      { label: "Matériaux et traitements", href: "/materiaux" },
      { label: "Soudure", href: "/soudure" },
    ],
  },
]

export function HomeExplore() {
  return (
    <>
      <section id="explorer" className="scroll-mt-16 bg-paper px-6 py-20 text-ink md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-6 border-b border-ink pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-accent">L’atelier est ouvert</p>
              <h2 className="mt-4 text-balance text-5xl font-bold leading-none tracking-[-0.05em] sm:text-6xl md:text-7xl">Qu’est-ce qui<br />vous intrigue ?</h2>
            </div>
            <p className="max-w-xs text-base leading-relaxed text-muted-foreground">Choisissez un sujet. On vous guide pour la suite.</p>
          </div>
          <div>
            {paths.map((path) => (
              <details key={path.title} className="group border-b border-ink/20 transition-colors hover:bg-highlight/30 open:bg-highlight/30">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-7 marker:content-none [&::-webkit-details-marker]:hidden">
                  <span className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">{path.title}</span>
                    <span className="text-sm text-muted-foreground sm:text-base">{path.subtitle}</span>
                  </span>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-primary bg-primary text-primary-foreground transition-colors group-hover:bg-accent group-open:rotate-45 group-open:border-accent group-open:bg-accent group-open:text-accent-foreground"><Plus className="h-5 w-5" aria-hidden="true" /></span>
                </summary>
                <div className="flex flex-wrap gap-3 pb-7">
                  {path.links.map((link) => <Link key={link.href} href={link.href} className="group/link inline-flex min-h-12 items-center gap-6 border border-ink/20 px-4 py-3 text-sm font-semibold transition-colors hover:border-ink hover:bg-ink hover:text-paper">{link.label}<ArrowUpRight className="h-4 w-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden="true" /></Link>)}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="grid bg-primary text-primary-foreground lg:grid-cols-2">
        <div className="relative min-h-80 overflow-hidden sm:min-h-[460px] lg:min-h-[620px]">
          <Image src="/images/fraisage-editorial.png" alt="Outil de fraisage travaillant une pièce métallique" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
        <div className="flex flex-col items-start justify-center px-6 py-16 sm:px-10 md:py-24 lg:px-16">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground/80">Pour commencer</p>
          <h2 className="mt-5 max-w-xl text-balance text-5xl font-bold leading-[1.02] tracking-[-0.05em] sm:text-6xl lg:text-7xl">Chaque expert a commencé quelque part.</h2>
          <p className="mt-6 max-w-sm text-base leading-relaxed text-primary-foreground/90">Les premiers repères pour comprendre l’atelier, à votre rythme.</p>
          <Link href="/demarrage" className="group mt-8 inline-flex min-h-12 items-center gap-12 bg-paper px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-highlight">Faire le premier pas <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="bg-accent px-6 py-20 text-accent-foreground md:px-10 md:py-28 lg:px-16">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div><p className="font-mono text-xs font-bold uppercase tracking-[0.16em]">À portée de main</p><h2 className="mt-4 max-w-3xl text-balance text-5xl font-bold leading-none tracking-[-0.05em] sm:text-6xl md:text-7xl">Moins de calculs.<br />Plus de copeaux.</h2><p className="mt-6 max-w-sm text-base leading-relaxed">Les bons réglages, quand vous en avez besoin.</p></div>
          <Link href="/calculateur" className="group inline-flex min-h-12 items-center justify-between gap-12 self-start bg-paper px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-highlight md:self-end">Ouvrir le calculateur <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:translate-y-1" aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  )
}
