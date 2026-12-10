import Link from "next/link"
import { ArrowUp } from "lucide-react"
import { linksForSection, manualSections } from "@/lib/manual-sections"

export function Footer() {
  return (
    <footer className="manual-footer bg-ink text-paper">
      <div className="manual-container py-12 sm:py-16">
        <div className="grid gap-8 sm:grid-cols-3 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="sm:col-span-3 lg:col-span-1">
            <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Manuel d’Atelier, accueil"><span className="atelier-wordmark">Atelier</span></Link>
            <p className="mt-2 text-sm leading-relaxed text-paper/75">Manuel d’usinage</p>
          </div>
          {manualSections.map((section) => (
            <nav key={section.id} aria-label={`${section.label} — pied de page`}>
              <h2 className="manual-label mb-3 text-paper/65">{section.label}</h2>
              <ul>{linksForSection(section).map((link) => <li key={link.href}><Link href={link.href} className="inline-block py-1.5 text-sm text-paper/90 underline-offset-4 hover:underline">{link.label}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-paper/25 pt-4 text-sm text-paper/70">
          <p>© {new Date().getFullYear()} Manuel d’Atelier</p>
          <a href="#haut" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">Haut de page <ArrowUp className="size-4" aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
