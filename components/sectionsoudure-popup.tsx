"use client"

import { useRef } from "react"
import { ArrowRight, ArrowUpRight, X } from "lucide-react"

export function SectionsoudurePopup() {
  const dialog = useRef<HTMLDialogElement>(null)
  const close = () => dialog.current?.close()

  return (
    <>
      <aside className="my-8 border-y border-border bg-paper px-4 py-6 text-ink sm:px-6">
        <p className="manual-label text-muted-foreground">Ressource complémentaire</p>
        <h3 className="mt-3 text-2xl font-medium tracking-tight">Sectionsoudure</h3>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">Un espace dédié aux procédés de soudage et à leurs réglages.</p>
        <button type="button" className="directory-link mt-2" aria-haspopup="dialog" aria-controls="sectionsoudure-dialog" onClick={() => dialog.current?.showModal()}>Découvrir Sectionsoudure <ArrowRight className="size-4" aria-hidden="true" /></button>
      </aside>
      <dialog id="sectionsoudure-dialog" ref={dialog} aria-labelledby="sectionsoudure-dialog-title" className="manual-dialog" onClick={(event) => { if (event.target === event.currentTarget) close() }}>
        <div className="dialog-surface p-4 sm:p-6">
          <div className="flex items-center justify-between"><p className="manual-label text-muted-foreground">Sectionsoudure</p><button type="button" aria-label="Fermer la fenêtre Sectionsoudure" className="icon-control" onClick={close}><X aria-hidden="true" /></button></div>
          <h2 id="sectionsoudure-dialog-title" className="mt-3 text-2xl font-medium tracking-tight">Un espace dédié au soudage</h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">Retrouvez les réglages, les défauts et les bonnes pratiques pour chaque procédé de soudage.</p>
          <a href="https://sectionsoudure.vercel.app" target="_blank" rel="noopener noreferrer" className="manual-button mt-6">Ouvrir Sectionsoudure <span className="sr-only">dans un nouvel onglet</span><ArrowUpRight className="size-4" aria-hidden="true" /></a>
        </div>
      </dialog>
    </>
  )
}
