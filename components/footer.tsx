import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const sections = [
  { title: "Procédés", links: [{ label: "Fraisage conventionnel", href: "/fraisage/conventionnel" }, { label: "Fraisage CNC", href: "/fraisage/cnc" }, { label: "Tournage conventionnel", href: "/tournage/conventionnel" }, { label: "Tournage CNC", href: "/tournage/cnc" }, { label: "Rectification", href: "/rectification" }, { label: "Soudure", href: "/soudure" }] },
  { title: "Références", links: [{ label: "Matériaux", href: "/materiaux" }, { label: "RDM", href: "/rdm" }, { label: "CAO/FAO", href: "/cao-fao" }] },
  { title: "Atelier", links: [{ label: "Démarrage", href: "/demarrage" }, { label: "Calculateur", href: "/calculateur" }, { label: "Sécurité", href: "/securite" }] },
]

export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-paper sm:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div><Link href="/" className="inline-flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-md bg-paper text-sm font-bold text-ink">M<span className="text-primary">.</span></span><span className="text-lg font-bold tracking-tight">Manuel d&apos;Atelier</span></Link><p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/70">Procédés, matériaux et calculs de coupe pour l&apos;atelier.</p></div>
          {sections.map((section) => <div key={section.title}><h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper/60">{section.title}</h3><ul className="flex flex-col gap-3">{section.links.map((link) => <li key={link.href}><Link href={link.href} className="group inline-flex items-center gap-1 text-sm text-paper/85 transition-colors hover:text-paper">{link.label}<ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></Link></li>)}</ul></div>)}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-paper/20 pt-6 font-mono text-xs text-paper/60 sm:flex-row"><p>&copy; {new Date().getFullYear()} Manuel d&apos;Atelier</p><p>Usinage · Rectification · Conception</p></div>
      </div>
    </footer>
  )
}
