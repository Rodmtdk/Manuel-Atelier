import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowDownRight, ArrowRight, BookOpen, Calculator, ShieldCheck } from "lucide-react"
import { HomeHero } from "@/components/home-hero"

export const metadata: Metadata = {
  title: "Manuel d’Atelier | Comprendre et pratiquer l’usinage",
  description: "Apprenez les fondamentaux de l’usinage, explorez les procédés et retrouvez les outils utiles à l’atelier.",
}

const subjects = [
  {
    title: "Usiner une pièce",
    description: "Choisissez votre machine et découvrez les opérations, les réglages et les gestes essentiels.",
    links: [
      { label: "Fraisage conventionnel", href: "/fraisage/conventionnel" },
      { label: "Fraisage CNC", href: "/fraisage/cnc" },
      { label: "Tournage conventionnel", href: "/tournage/conventionnel" },
      { label: "Tournage CNC", href: "/tournage/cnc" },
      { label: "Rectification", href: "/rectification" },
    ],
  },
  {
    title: "Concevoir & comprendre",
    description: "Passez du dessin à la fabrication et comprenez le comportement des pièces.",
    links: [
      { label: "CAO / FAO", href: "/cao-fao" },
      { label: "Résistance des matériaux", href: "/rdm" },
      { label: "Matériaux et traitements", href: "/materiaux" },
      { label: "Soudure", href: "/soudure" },
    ],
  },
]

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section id="explorer" className="scroll-mt-20 bg-background px-5 py-20 text-foreground md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-primary">Explorer le manuel</p>
              <h2 className="text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">Le bon savoir,<br />au bon moment.</h2>
            </div>
            <p className="max-w-sm text-base leading-relaxed text-muted-foreground">Un projet en tête ou une notion à revoir ? Choisissez votre point de départ.</p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {subjects.map((subject, index) => (
              <article key={subject.title} className="flex flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8">
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div>
                    <span className={`mb-5 inline-block h-2.5 w-10 rounded-full ${index === 0 ? "bg-primary" : "bg-accent"}`} aria-hidden="true" />
                    <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{subject.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">{subject.description}</p>
                  </div>
                  <ArrowDownRight className="h-6 w-6 shrink-0 text-primary" aria-hidden="true" />
                </div>
                <div className="mt-auto border-t border-border">
                  {subject.links.map((link) => (
                    <Link key={link.href} href={link.href} className="group flex min-h-12 items-center justify-between gap-4 border-b border-border py-3 text-sm font-semibold transition-colors hover:text-primary sm:text-base">
                      {link.label}<ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-5 py-20 text-paper md:px-8 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-primary-foreground/80">Pensé pour la pratique</p>
            <h2 className="max-w-xl text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl">De la théorie<br />à la pièce finie.</h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-primary-foreground/90 sm:text-lg">Comprendre un procédé, préparer une opération, vérifier un calcul : retrouvez les repères qui vous accompagnent à chaque étape.</p>
            <Link href="/demarrage" className="group mt-8 inline-flex min-h-12 items-center gap-5 rounded-full bg-highlight px-6 py-3 text-sm font-bold text-ink transition-transform hover:-translate-y-0.5">
              Découvrir le guide de démarrage <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-secondary">
            <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/rectification%20spiroconique-I2klxPyOfPOflNSdRyK7Ua6SOBhhn1.jpg" alt="Rectification de précision d’un engrenage spiroconique" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-20 text-foreground md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">À portée de main</p>
            <h2 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">Les essentiels de l’atelier.</h2>
            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">Des ressources pratiques pour apprendre, préparer votre travail et agir en sécurité.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "Bien démarrer", text: "Découvrez les bases et construisez vos premiers repères.", href: "/demarrage", link: "Suivre le guide", icon: BookOpen },
              { title: "Calculer ses vitesses", text: "Préparez vos réglages de coupe selon votre opération.", href: "/calculateur", link: "Ouvrir le calculateur", icon: Calculator },
              { title: "Travailler en sécurité", text: "Identifiez les risques et adoptez les bons réflexes.", href: "/securite", link: "Voir les consignes", icon: ShieldCheck },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="group flex min-h-64 flex-col rounded-xl border border-border bg-card p-6 text-card-foreground shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg sm:p-8">
                <item.icon className="mb-8 h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-bold text-primary">{item.link}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
