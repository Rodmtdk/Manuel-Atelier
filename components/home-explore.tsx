import Image from "next/image"
import Link from "next/link"

const topics = [
  { title: "Fraisage", text: "Surfaçage, contours et poches.", href: "/fraisage/conventionnel", secondary: { label: "CNC", href: "/fraisage/cnc" }, image: "/images/topic-fraisage.png", className: "md:col-span-2 min-h-80" },
  { title: "Tournage", text: "Chariotage, dressage, filetage.", href: "/tournage/conventionnel", secondary: { label: "CNC", href: "/tournage/cnc" }, image: "/images/topic-tournage.png", className: "min-h-64" },
  { title: "Rectification", text: "Cotes au micron, états de surface.", href: "/rectification", image: "/images/topic-rectification.png", className: "min-h-64" },
  { title: "Soudure", text: "MIG, TIG et électrode enrobée.", href: "/soudure", image: "/images/topic-soudure.png", className: "min-h-64" },
  { title: "Matériaux", text: "Nuances, traitements, usinabilité.", href: "/materiaux", image: "/images/topic-materiaux.png", className: "min-h-64" },
  { title: "Conception", text: "Du modèle à la gamme.", href: "/cao-fao", image: "/images/topic-conception.png", className: "min-h-64" },
]

export function HomeExplore() {
  return (
    <>
      <section id="explorer" className="scroll-mt-16 bg-background px-4 py-12 text-ink sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h2 className="text-3xl font-bold tracking-tight">Procédés</h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Ouvrez un procédé. Les réglages et les précautions sont dans la page.</p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {topics.map((topic) => (
              <article key={topic.title} className={`relative overflow-hidden rounded-2xl bg-ink text-paper ${topic.className}`}>
                <Image src={topic.image} alt="" fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden="true" />
                <div className="relative flex h-full min-h-64 flex-col justify-end p-6">
                  <h3 className="text-2xl font-bold tracking-tight">{topic.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/80">{topic.text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link href={topic.href} className="inline-flex min-h-12 items-center bg-paper px-4 font-mono text-xs font-bold uppercase tracking-wider text-ink">Ouvrir</Link>
                    {topic.secondary && <Link href={topic.secondary.href} className="inline-flex min-h-12 items-center border border-paper/70 px-4 font-mono text-xs font-bold uppercase tracking-wider text-paper">{topic.secondary.label}</Link>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-paper px-4 py-12 text-ink sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-3 md:grid-cols-2">
          <Link href="/demarrage" className="flex min-h-32 flex-col justify-between rounded-2xl bg-ink p-6 text-paper">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-paper/70">Prise en main</span>
            <span className="mt-8 text-2xl font-bold tracking-tight">Premiers réglages</span>
          </Link>
          <Link href="/calculateur" className="flex min-h-32 flex-col justify-between rounded-2xl bg-primary p-6 text-primary-foreground">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground/80">Avant de lancer la broche</span>
            <span className="mt-8 text-2xl font-bold tracking-tight">Calculs de coupe</span>
          </Link>
        </div>
      </section>
    </>
  )
}
