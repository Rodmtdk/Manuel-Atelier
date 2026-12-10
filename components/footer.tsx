import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

const sections = [
  { title: "Fraisage", links: [{ label: "Conventionnel", href: "/fraisage/conventionnel" }, { label: "CNC", href: "/fraisage/cnc" }] },
  { title: "Tournage", links: [{ label: "Conventionnel", href: "/tournage/conventionnel" }, { label: "CNC", href: "/tournage/cnc" }] },
  { title: "Explorer", links: [{ label: "Démarrage", href: "/demarrage" }, { label: "Calculateur", href: "/calculateur" }, { label: "Rectification", href: "/rectification" }, { label: "CAO/FAO", href: "/cao-fao" }, { label: "RDM", href: "/rdm" }, { label: "Soudure", href: "/soudure" }, { label: "Matériaux", href: "/materiaux" }, { label: "Sécurité", href: "/securite" }] },
]

export function Footer() {
  return (
    <footer className="bg-ink pb-20 text-paper sm:pb-0">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div><Link href="/" className="inline-flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-md bg-paper text-sm font-bold text-ink">M<span className="text-primary">.</span></span><span className="text-lg font-bold tracking-tight">Manuel d&apos;Atelier</span></Link><p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/70">Les connaissances et les bons repères pour comprendre et pratiquer l&apos;usinage.</p></div>
          {sections.map((section) => <div key={section.title}><h3 className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-paper/60">{section.title}</h3><ul className="flex flex-col gap-3">{section.links.map((link) => <li key={link.href}><Link href={link.href} className="group inline-flex items-center gap-1 text-sm text-paper/85 transition-colors hover:text-paper">{link.label}<ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" /></Link></li>)}</ul></div>)}
        </div>
        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-paper/20 pt-6 font-mono text-xs text-paper/60 sm:flex-row"><p>&copy; {new Date().getFullYear()} Manuel d&apos;Atelier</p><p>Usinage · Rectification · Conception</p></div>
      </div>
    </footer>
  )
}
