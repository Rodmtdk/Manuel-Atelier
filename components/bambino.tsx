"use client"

import { useRef, useState } from "react"
import { BambinoTools } from "@/components/bambino-tools"
import { X } from "lucide-react"

export function Bambino() {
  const [view, setView] = useState<"welcome" | "help" | "closed">("welcome")
  const trigger = useRef<HTMLButtonElement>(null)
  function close() {
    setView("closed")
    trigger.current?.focus()
  }
  return (
    <aside aria-label="Bambino, ton guide d’atelier" className="fixed right-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-40 flex max-w-[calc(100vw-1.5rem)] items-end gap-2 text-ink md:right-6 md:bottom-5 print:hidden" onKeyDown={(event) => { if (event.key === "Escape") close() }}>
      <button ref={trigger} type="button" aria-label={view === "help" ? "Réduire l’aide de Bambino" : "Demander de l’aide à Bambino"} aria-controls="bambino-bubble" aria-expanded={view === "help"} onClick={() => setView(view === "help" ? "closed" : "help")} className="order-last size-16 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-paper bg-paper shadow-md hover:border-accent md:size-20">
        <img src="/images/bambino.webp" width="240" height="240" alt="" className="size-full object-cover" />
      </button>
      <div id="bambino-bubble" hidden={view === "closed"} className="w-72 min-w-0 max-h-[calc(100dvh-7rem)] max-w-full overflow-y-auto overscroll-contain rounded-2xl rounded-br-sm border border-border bg-paper p-4 shadow-lg">
        <div className="flex items-start justify-between gap-2">
          <strong>{view === "help" ? "Les outils de Bambino" : "Salut, moi c’est Bambino !"}</strong>
          <button type="button" aria-label="Fermer la bulle de Bambino" onClick={close} className="grid size-7 shrink-0 place-items-center rounded-full hover:bg-secondary"><X size={16} aria-hidden="true" /></button>
        </div>
        {view === "help" ? <BambinoTools onNavigate={close} /> : <p className="text-sm leading-relaxed">Ton guide d’atelier. Clique sur moi pour convertir une cote ou trouver le bon outil.</p>}
      </div>
    </aside>
  )
}
