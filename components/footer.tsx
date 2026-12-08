import Link from "next/link"
import { Wrench } from "lucide-react"

const sections = [
  {
    title: "Fraisage",
    links: [
      { label: "Conventionnel", href: "/fraisage/conventionnel" },
      { label: "CNC", href: "/fraisage/cnc" },
    ],
  },
  {
    title: "Tournage",
    links: [
      { label: "Conventionnel", href: "/tournage/conventionnel" },
      { label: "CNC", href: "/tournage/cnc" },
    ],
  },
  {
    title: "Outils",
    links: [
      { label: "Démarrage", href: "/demarrage" },
      { label: "Calculateur", href: "/calculateur" },
      { label: "Rectification", href: "/rectification" },
      { label: "CAO/FAO", href: "/cao-fao" },
      { label: "RDM", href: "/rdm" },
      { label: "Soudure", href: "/soudure" },
      { label: "Matériaux", href: "/materiaux" },
      { label: "Sécurité", href: "/securite" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="group inline-flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary transition-all duration-200 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-primary/20">
                <Wrench className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground transition-colors duration-200 group-hover:text-primary">
                Manuel d&apos;Atelier
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Encyclopédie complète d&apos;usinage et de rectification. Toutes les
              compétences pour maîtriser l&apos;atelier.
            </p>
          </div>

          {/* Navigation sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h3 className="mb-3 text-sm font-semibold text-foreground">
                {section.title}
              </h3>
              <ul className="flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center text-sm text-muted-foreground transition-all duration-200 hover:text-primary hover:translate-x-0.5"
                    >
                      <span className="mr-1.5 h-px w-0 bg-primary transition-all duration-200 group-hover:w-2" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Manuel d&apos;Atelier
          </p>
          <p className="text-xs text-muted-foreground/60">
            Usinage &bull; Rectification &bull; Conception
          </p>
        </div>
      </div>
    </footer>
  )
}
