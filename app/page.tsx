import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { BannerImage } from "@/components/banner-image"
import { FactStrip } from "@/components/fact-card"
import {
  Wrench,
  Settings,
  Calculator,
  ShieldAlert,
  Rocket,
  Disc,
  ArrowRight,
  BookOpen,
  Target,
  Gauge,
  Layers,
  Flame,
  Thermometer,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Manuel d'Atelier - Usinage & Rectification",
  description:
    "Encyclopédie complète d'usinage et de rectification. Fraisage, tournage, rectification : guides illustrés, quiz interactifs et calculateurs.",
}

const categories = [
  {
    title: "Fraisage Conventionnel",
    description: "Techniques classiques pour le fraisage traditionnel. Maîtrisez les fraiseuses manuelles.",
    href: "/fraisage/conventionnel",
    icon: Wrench,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Fraisage CNC",
    description: "Technologies avancées d'usinage numérique. Programmation et parcours d'outils.",
    href: "/fraisage/cnc",
    icon: Settings,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Tournage Conventionnel",
    description: "Bases et techniques du tournage manuel. Du dressage au filetage.",
    href: "/tournage/conventionnel",
    icon: Wrench,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Tournage CNC",
    description: "Tournage numérique haute précision. Programmation ISO et FAO.",
    href: "/tournage/cnc",
    icon: Settings,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Rectification",
    description: "Techniques de rectification plane et cylindrique. Finitions de haute précision.",
    href: "/rectification",
    icon: Disc,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "CAO/FAO",
    description: "Conception et Fabrication Assistées par Ordinateur. Du dessin 3D à l'usinage.",
    href: "/cao-fao",
    icon: Layers,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Résistance des Matériaux",
    description: "RDM : contraintes, déformations, flexion, torsion. Du simple au complexe.",
    href: "/rdm",
    icon: Gauge,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Soudure",
    description: "Techniques de soudage : MIG, MAG, TIG, MMA. Positions, défauts et contrôles.",
    href: "/soudure",
    icon: Flame,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Matériaux & Traitements",
    description: "Aciers, alliages, traitements thermiques : trempe, revenu, cémentation.",
    href: "/materiaux",
    icon: Thermometer,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Sécurité en Atelier",
    description: "Équipements de protection, règles de sécurité et premiers secours.",
    href: "/securite",
    icon: ShieldAlert,
    color: "from-destructive/20 to-destructive/5",
  },
]

const stats = [
  { value: "7+", label: "Modules complets", icon: BookOpen },
  { value: "50+", label: "Techniques détaillées", icon: Target },
  { value: "3", label: "Calculateurs", icon: Gauge },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="home-hero bg-paper px-5 pb-28 pt-20 text-ink sm:px-8 md:pb-40 md:pt-32">
        <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
          <p className="mb-8 text-xs font-bold uppercase tracking-[0.2em]">L’encyclopédie de l’usinage</p>
          <h1 className="max-w-5xl text-balance text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-8xl">
            Le savoir-faire se transmet <span className="bg-primary px-1 text-primary-foreground">à l’atelier.</span>
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-ink/70 sm:text-lg">
            Fraisage, tournage, rectification : les connaissances et les outils pour apprendre, comprendre et pratiquer.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/demarrage" className="inline-flex min-h-12 items-center gap-3 bg-ink px-6 py-3 text-sm font-bold uppercase text-paper transition-colors hover:bg-primary hover:text-primary-foreground">
              Commencer <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/calculateur" className="inline-flex min-h-12 items-center gap-3 border border-ink px-6 py-3 text-sm font-bold uppercase text-ink transition-colors hover:bg-primary">
              Calculateur <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Cinematic banner */}
      <BannerImage
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mesure1-NTzOlWysMlPU9zAL42mKYDBHo9LSGJ.jpg"
        alt="Plans techniques avec pièces usinées, roulements et pied à coulisse"
        overlay="gradient"
        height="md"
        priority
      >
        <div className="mx-auto max-w-7xl">
          <span className="mb-2 inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent backdrop-blur-sm">
            Précision au micron
          </span>
          <h2 className="max-w-xl text-balance text-2xl font-bold text-foreground md:text-4xl">
            Où chaque centième de millimètre compte
          </h2>
        </div>
      </BannerImage>

      {/* Stats */}
      <section className="border-b border-border px-5 py-10 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-primary">{stat.value}</span>
              <span className="text-sm font-medium uppercase tracking-wide text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories grid */}
      <section className="px-4 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-primary">Le manuel</p>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                Les métiers de <span className="bg-primary px-1 text-primary-foreground">l’atelier.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Explorez chaque domaine de l’usinage avec des guides détaillés et des ressources professionnelles.
            </p>
          </div>
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <Link key={cat.href} href={cat.href} className="group flex min-h-48 flex-col justify-between gap-6 bg-background p-6 transition-colors hover:bg-secondary">
                <div className="flex items-start justify-between gap-4">
                  <cat.icon className="h-6 w-6 text-primary" />
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">{cat.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Facts + feature image */}
      <section className="border-t border-border px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 grid items-center gap-8 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rectification%20spiroconique-I2klxPyOfPOflNSdRyK7Ua6SOBhhn1.jpg"
                  alt="Rectification CNC d'un engrenage spiroconique de haute précision"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-inset-image-large bg-background/70 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm">
                  Rectification spiroconique
                </span>
              </div>
            </div>
            <div className="lg:col-span-3">
              <FactStrip
                facts={[
                  {
                    fact: "Un engrenage spiroconique de différentiel automobile tourne jusqu'à 4 000 tr/min et transmet plusieurs centaines de Nm de couple. La moindre imprécision de 0,01 mm génère un bruit perceptible.",
                    variant: "accent",
                  },
                  {
                    fact: "Les broches de tours CNC modernes atteignent 15 000 tr/min. À cette vitesse, un copeau d'acier est éjecté à plus de 200 km/h — d'où l'importance capitale des protections.",
                    variant: "default",
                  },
                  {
                    fact: "La meule de rectification contient des millions de grains abrasifs. Chacun agit comme un micro-outil de coupe, permettant des tolérances de 0,001 mm — soit 50 fois plus fin qu'un cheveu humain.",
                    variant: "highlight",
                  },
                ]}
                className="grid-cols-1"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Compact gallery */}
      <section className="border-t border-border bg-secondary/10 px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-foreground md:text-4xl">
              L{"'"}Atelier en Images
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/tournage-conv1-AeqQSvQl5OISTypBxTtimDtx2X231w.jpg",
                label: "Tournage conventionnel",
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fraisage%20conv-tubZTGEt01gknbdEw46e5E2wB02vyw.jpg",
                label: "Fraisage conventionnel",
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fraisage-cnc.jpg-4r4iswSu1DX2bbB1n0dejMY2mR79bC.webp",
                label: "Fraisage CNC",
              },
              {
                src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/mesure.jpg-d9PceTfRum5SrQA2rafUKjXyvPzUJe.png",
                label: "Métrologie",
              },
            ].map((img, i) => (
              <div
                key={i}
                className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border"
              >
                <Image
                  src={img.src}
                  alt={img.label}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-inset-image bg-background/70 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur-sm">
                  {img.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Explore guides CTA */}
      <section className="border-t border-border px-4 py-16 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <BookOpen className="mx-auto mb-4 h-10 w-10 text-primary" />
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            Commencez votre apprentissage
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
            Chaque module contient des guides illustrés, des quiz interactifs et
            des calculateurs pour maîtriser les techniques d{"'"}usinage.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/demarrage"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              <Rocket className="h-4 w-4" />
              Guide de démarrage
            </Link>
            <Link
              href="/calculateur"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/30 hover:bg-secondary"
            >
              <Calculator className="h-4 w-4" />
              Calculateur de vitesses
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
