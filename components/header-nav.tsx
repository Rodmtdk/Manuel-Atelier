"use client"

import { useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { SearchDialog } from "@/components/search-dialog"
import type { ManualLink } from "@/lib/manual-sections"

type MenuSection = { id: string; label: string; links: ManualLink[] }

export function HeaderNav({ sections }: { sections: MenuSection[] }) {
  const pathname = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()

  return (
    <header className="sticky top-0 z-header border-b border-border bg-paper text-ink">
      <div className="manual-container flex h-16 items-center justify-between">
        <Link href="/" aria-label="Manuel d’Atelier, accueil" className="inline-flex min-h-11 items-center"><span className="atelier-wordmark">Atelier</span></Link>
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
          <nav aria-label="Accès principaux" className="hidden items-center gap-6 md:flex">
            <Link href="/#explorer" className="header-link">Index du manuel</Link>
            <Link href="/calculateur" aria-current={pathname === "/calculateur" ? "page" : undefined} className="header-link">Calculateur</Link>
          </nav>
          <div className="flex items-center gap-1 md:border-l md:border-border md:pl-3">
            <SearchDialog />
            <button type="button" aria-label="Ouvrir le menu" aria-haspopup="dialog" aria-controls="manual-menu" onClick={() => menu.current?.showModal()} className="icon-control"><Menu aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <dialog ref={menu} id="manual-menu" className="manual-dialog menu-dialog" aria-labelledby="menu-title" onClick={(event) => { if (event.target === event.currentTarget) close() }}>
        <div className="dialog-surface">
          <div className="flex items-center justify-between border-b border-border px-4 py-2 sm:px-6">
            <h2 id="menu-title" className="manual-label">Plan du manuel</h2>
            <button type="button" aria-label="Fermer le menu" className="icon-control" onClick={close}><X aria-hidden="true" /></button>
          </div>
          <nav aria-label="Toutes les fiches" className="grid sm:grid-cols-3">
            {sections.map((section) => (
              <div className="menu-column" key={section.id}>
                <h3 className="mb-2 text-lg font-medium tracking-tight">{section.label}</h3>
                <ul>
                  {section.links.map((link) => <li key={link.href}><Link href={link.href} onClick={close} aria-current={pathname === link.href ? "page" : undefined} className="menu-link">{link.label}<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></Link></li>)}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  )
}
