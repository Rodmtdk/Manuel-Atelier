"use client"

import { useCallback, useRef, useState } from "react"
import dynamic from "next/dynamic"
import { X } from "lucide-react"
import styles from "./bambino.module.css"

const BambinoTools = dynamic(() => import('./bambino-tools').then(module => module.BambinoTools), {
  loading: () => <p role="status" className="py-2 text-sm">Chargement des outils…</p>,
})
const parts = ['tail', 'leg-b', 'leg-a', 'arm', 'body', 'head'] as const
const bubble = "min-w-0 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-2xl rounded-br-sm border border-border bg-paper p-4 shadow-lg"

export function Bambino() {
  const [welcoming, setWelcoming] = useState(true)
  const [toolsRequested, setToolsRequested] = useState(false)
  const reaction = useRef<Animation | null>(null)
  const details = useRef<HTMLDetailsElement>(null)
  const trigger = useRef<HTMLElement>(null)
  const reactToConversion = useCallback((valid: boolean) => {
    if (!details.current?.open || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const part = trigger.current?.querySelector(valid ? '[data-part="arm"]' : '[data-part="head"]')
    if (!part) return
    reaction.current?.cancel()
    const rest = getComputedStyle(part).transform
    reaction.current = part.animate([{ transform: rest }, { transform: `rotate(${valid ? 32 : 9}deg)` }, { transform: rest }], {
      duration: valid ? 450 : 650, easing: 'ease-in-out', iterations: valid ? 2 : 1,
    })
  }, [])
  function close() {
    if (details.current) details.current.open = false
    setWelcoming(false)
    trigger.current?.focus()
  }
  const dismiss = <button type="button" aria-label="Fermer la bulle de Bambino" onClick={close} className="grid size-8 shrink-0 place-items-center rounded-full hover:bg-secondary"><X size={16} aria-hidden="true" /></button>
  return (
    <aside aria-label="Bambino, ton guide d’atelier" className={`${styles.guide} z-40 text-ink print:hidden`} onKeyDown={event => { if (event.key === "Escape") close() }}>
      <details ref={details} onToggle={event => {
        if (event.currentTarget.open) {
          setWelcoming(false)
          setToolsRequested(true)
        } else {
          reaction.current?.cancel()
        }
      }} className="peer relative order-last shrink-0">
        <summary ref={trigger} aria-label="Aide de Bambino" className={`${styles.actor} block cursor-pointer list-none rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden`}>
          <span aria-hidden="true" className={styles.figure}>
            {parts.map((part, index) => <span key={part} data-part={part} style={{ backgroundPositionX: `${index * 20}%` }} />)}
          </span>
        </summary>
        <div id="bambino-bubble" className={`${bubble} ${styles.panel}`}>
          <div className="flex items-start justify-between gap-2"><strong>Les outils de Bambino</strong>{dismiss}</div>
          {toolsRequested && <BambinoTools onNavigate={close} onConversion={reactToConversion} />}
          <fieldset className="mt-4 border-t border-border pt-2 text-sm">
            <legend className="font-medium">Position de Bambino</legend>
            <div className="flex flex-wrap gap-1">{([['left', 'Gauche'], ['right', 'Droite'], ['walk', 'Balade']] as const).map(([value, label]) => <label key={value} className={`flex min-h-11 cursor-pointer items-center gap-1 rounded-md px-2 has-checked:bg-secondary ${value === 'walk' ? 'motion-reduce:hidden' : ''}`}><input type="radio" name="bambino-position" value={value} defaultChecked={value === 'right'} />{label}</label>)}</div>
          </fieldset>
        </div>
      </details>
      {welcoming && <div className={`${bubble} ${styles.welcome} peer-open:hidden`}>
        <div className="flex items-start justify-between gap-2"><strong>Salut, moi c’est Bambino !</strong>{dismiss}</div>
        <p className="text-sm leading-relaxed">Touche-moi pour trouver un outil ou convertir une cote. Choisis « Balade » pour me voir marcher.</p>
      </div>}
    </aside>
  )
}
