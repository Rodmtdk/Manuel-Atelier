import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { HomeHero } from "@/components/home-hero"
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
    description: "Prise en main de la fraiseuse, réglages et opérations courantes.",
    href: "/fraisage/conventionnel",
    icon: Wrench,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Fraisage CNC",
    description: "Programmation, choix des outils et parcours d’usinage.",
    href: "/fraisage/cnc",
    icon: Settings,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Tournage Conventionnel",
    description: "Les opérations au tour, du dressage au filetage.",
    href: "/tournage/conventionnel",
    icon: Wrench,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Tournage CNC",
    description: "Les bases du tournage numérique, de la programmation à la pièce.",
    href: "/tournage/cnc",
    icon: Settings,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Rectification",
    description: "Meules, rectification plane et cylindrique, état de surface.",
    href: "/rectification",
    icon: Disc,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "CAO/FAO",
    description: "Du dessin de la pièce à la préparation de son usinage.",
    href: "/cao-fao",
    icon: Layers,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Résistance des Matériaux",
    description: "Comprendre les contraintes, la flexion et la torsion.",
    href: "/rdm",
    icon: Gauge,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Soudure",
    description: "Procédés MIG, MAG, TIG et MMA : gestes, défauts et contrôles.",
    href: "/soudure",
    icon: Flame,
    color: "from-accent/20 to-accent/5",
  },
  {
    title: "Matériaux & Traitements",
    description: "Aciers et alliages, trempe, revenu et cémentation.",
    href: "/materiaux",
    icon: Thermometer,
    color: "from-primary/20 to-primary/5",
  },
  {
    title: "Sécurité en Atelier",
    description: "Protections, bonnes pratiques et premiers secours.",
    href: "/securite",
    icon: ShieldAlert,
    color: "from-destructive/20 to-destructive/5",
  },
]

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Categories grid */}
      <section className="border-t border-border bg-card px-5 py-16 text-card-foreground md:py-24 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">À consulter</p>
              <h2 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">Dans le manuel</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Choisissez un sujet et retrouvez les bases, les méthodes et les points à retenir.
            </p>
          </div>
          <div className="grid gap-x-12 md:grid-cols-2">
            {categories.map((cat) => (
              <Link key={cat.href} href={cat.href} className="group flex items-center justify-between gap-5 border-t border-border py-5 text-card-foreground">
                <div>
                  <h3 className="text-lg font-bold transition-colors group-hover:underline group-hover:decoration-highlight group-hover:decoration-4 group-hover:underline-offset-4">{cat.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{cat.description}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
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
