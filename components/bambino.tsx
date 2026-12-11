"use client"

import { useRef, useState } from "react"
import { BambinoTools } from "@/components/bambino-tools"
import { X } from "lucide-react"

const bubble = "min-w-0 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-2xl rounded-br-sm border border-border bg-paper p-4 shadow-lg"

export function Bambino() {
  const [welcoming, setWelcoming] = useState(true)
  const details = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)
  function close() {
    if (details.current) details.current.open = false
    setWelcoming(false)
    trigger.current?.focus()
  }
  const dismiss = <button type="button" aria-label="Fermer la bulle de Bambino" onClick={close} className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-secondary"><X size={16} aria-hidden="true" /></button>
  return (
    <aside aria-label="Bambino, ton guide d’atelier" className="fixed right-3 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-40 flex max-w-[calc(100vw-1.5rem)] items-end gap-2 text-ink md:right-6 md:bottom-5 print:hidden" onKeyDown={event => { if (event.key === "Escape") close() }}>
      <details ref={details} onToggle={event => { if (event.currentTarget.open) setWelcoming(false) }} className="peer relative order-last shrink-0">
        <summary ref={trigger} aria-label="Aide de Bambino" className="block size-16 cursor-pointer list-none overflow-hidden rounded-full border-2 border-paper bg-paper shadow-md hover:border-accent md:size-20 [&::-webkit-details-marker]:hidden">
          <img src="/images/bambino.webp" width="240" height="240" alt="" className="size-full object-cover" />
        </summary>
        <div id="bambino-bubble" className={`${bubble} absolute right-full bottom-0 mr-2 w-72 max-w-[calc(100vw-6rem)]`}>
          <div className="flex items-start justify-between gap-2"><strong>Les outils de Bambino</strong>{dismiss}</div>
          <BambinoTools onNavigate={close} />
        </div>
      </details>
      {welcoming && <div className={`${bubble} w-72 peer-open:hidden`}>
        <div className="flex items-start justify-between gap-2"><strong>Salut, moi c’est Bambino !</strong>{dismiss}</div>
        <p className="text-sm leading-relaxed">Ton guide d’atelier. Touche mon portrait pour convertir une cote ou trouver le bon outil.</p>
      </div>}
    </aside>
  )
}
