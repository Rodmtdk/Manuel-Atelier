import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowLeftRight, Check, ChevronRight, Ruler, Search, Settings2 } from 'lucide-react'
import styles from './bambino.module.css'
import { linksForSection, manualSections } from "@/lib/manual-sections"

const tools = [
  ["tournage", "Coupe en tournage", "tour broche vitesse rotation avance"],
  ["fraisage", "Coupe en fraisage", "fraise dents avance vitesse rotation"],
  ["rectification", "Coupe en rectification", "meule vitesse"],
  ["tolerances", "Tolérances et ajustements", "cote arbre alesage h7 ecart jeu"],
  ["filetages", "Filetages métriques", "taraud taraudage pas vis percage"],
  ["serrage", "Couple de serrage", "boulon vis couple cle dynamometrique"],
  ["barres", "Masse d’une barre", "poids profil rond plein masse"],
].map(([id, label, keywords]) => ({ id, label, keywords, href: `/calculateur?outil=${id}` }))
const entries = [...tools, ...manualSections.flatMap(section => linksForSection(section).map(link => ({ ...link, keywords: section.topics.find(topic => topic.links.some(item => item.href === link.href))?.summary ?? "" })))]
import { readConversion, rankManual, unitScale as scale, type Unit } from '@/lib/bambino-intent'
const units = Object.keys(scale) as Unit[]
const formatter = new Intl.NumberFormat("fr-FR", { maximumSignificantDigits: 10 })
const field = "w-full rounded-md border border-border bg-paper p-2 text-base text-ink"

export function BambinoTools({ onNavigate, onConversion }: { onNavigate: () => void; onConversion: (valid: boolean) => void }) {
  const edited = useRef(false)
  const path = usePathname()
  const suggested = tools.find(tool => path.split("/")[1] === tool.id)
  const [mode, setMode] = useState<'home' | 'find' | 'convert' | 'settings'>('home')
  const [confirmed, setConfirmed] = useState('')
  const [position, setPosition] = useState('right')
  const [positionChanged, setPositionChanged] = useState(false)
  const pane = useRef<HTMLDivElement>(null)
  const previous = useRef<typeof mode>('home')
  useEffect(() => {
    if (previous.current === mode) return
    const target = mode === 'home' ? `[data-action="${previous.current}"]` : '[data-heading]'
    pane.current?.querySelector<HTMLElement>(target)?.focus({ preventScroll: true })
    previous.current = mode
  }, [mode])
  const [query, setQuery] = useState("")
  const [value, setValue] = useState("")
  const [from, setFrom] = useState<Unit>("mm")
  const [to, setTo] = useState<Unit>("µm")
  const direct = readConversion(query)
  const matches = query.trim() ? rankManual(entries, query, path) : [suggested ?? tools[3], tools[4], { label: "Guide de démarrage", href: "/demarrage" }]
  const raw = value.trim().replace(",", ".")
  const result = /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw) ? Number(raw) * scale[from] / scale[to] : NaN
  useEffect(() => {
    if (!edited.current || mode !== 'convert' || !raw) return
    const timer = window.setTimeout(() => {
      edited.current = false
      setConfirmed(Number.isFinite(result) ? `${value}:${from}:${to}` : '')
      onConversion(Number.isFinite(result))
    }, 420)
    return () => window.clearTimeout(timer)
  }, [value, raw, result, from, to, mode, onConversion])
  const success = Number.isFinite(result) && confirmed === `${value}:${from}:${to}`
  function editConversion() { edited.current = true; setConfirmed('') }
  const positions = { left: 'Gauche', right: 'Droite', walk: 'Balade' } as const
  return <div ref={pane} className="mt-2 text-sm">
    {mode !== 'home' && <button type="button" onClick={() => { edited.current = false; setMode('home') }} className="flex min-h-11 items-center gap-2 text-muted-foreground"><ArrowLeft size={16} aria-hidden="true" /> Menu</button>}
    <div key={mode} className={styles.step}>
      {mode === 'home' ? <div className="flex flex-col gap-2">
        <p className="text-muted-foreground">Que veux-tu faire ?</p>
        {([['find', 'Trouver une fiche', Search], ['convert', 'Convertir une cote', Ruler]] as const).map(([id, label, Icon]) => <button key={id} data-action={id} type="button" onClick={() => setMode(id)} className="flex min-h-12 items-center rounded-lg border border-border px-3 text-start font-semibold hover:bg-secondary"><Icon className="mr-3" size={18} aria-hidden="true" />{label}<ChevronRight size={16} className="ml-auto" aria-hidden="true" /></button>)}
        <button data-action="settings" type="button" onClick={() => setMode('settings')} className="flex min-h-11 items-center gap-2 self-start text-muted-foreground"><Settings2 size={16} aria-hidden="true" /> Réglages</button>
      </div> : <h3 data-heading tabIndex={-1} className="mb-3 font-semibold">{mode === 'find' ? 'Trouver une fiche' : mode === 'convert' ? 'Convertir une cote' : 'Position de Bambino'}</h3>}
      {mode === 'find' && <>
        <label htmlFor="bambino-search">De quoi as-tu besoin ?</label>
        <input id="bambino-search" type="search" maxLength={160} className={field} aria-describedby="bambino-example" placeholder="Ex. Comment tarauder une pièce ?" value={query} onChange={e => setQuery(e.target.value)} />
        <p id="bambino-example" className="mt-1 text-muted-foreground">Tu peux aussi saisir « 0,025 mm en microns ».</p>
        {direct && <output aria-live="polite" className="mt-3 block rounded-md bg-secondary p-3"><strong className="block">{direct.value} {direct.from} = {formatter.format(direct.result)} {direct.to}</strong><span>Calcul : valeur × {formatter.format(scale[direct.from])} ÷ {formatter.format(scale[direct.to])} (base mm).</span></output>}
        {!direct && <p role="status" className="mt-3 text-muted-foreground">{query.trim() ? matches.length ? 'Dans le manuel, par pertinence' : 'Aucune fiche correspondante. Essaie un procédé ou un outil, par exemple « taraudage ».' : suggested ? 'En lien avec la page ouverte' : 'Pour commencer'}</p>}
        <ul hidden={!!direct}>{matches.filter((item, i) => matches.findIndex(other => other.href === item.href) === i).map(item => <li key={item.href}><Link onClick={onNavigate} className="block border-b border-border py-2 underline underline-offset-4" href={item.href}><span className="block font-mono text-sm text-muted-foreground">{item.href.startsWith('/calculateur') ? 'Calculateur' : 'Fiche du manuel'}</span>{item.label}</Link></li>)}</ul>
      </>}
      {mode === 'convert' && <div onChangeCapture={editConversion}>
        <label htmlFor="bambino-value">Cote à convertir</label>
        <input id="bambino-value" inputMode="decimal" className={field} placeholder="Ex. 0,025" maxLength={24} value={value} aria-invalid={!!raw && !Number.isFinite(result)} aria-describedby="bambino-result" onChange={e => setValue(e.target.value)} />
        <div className="my-2 flex items-end gap-2">
          <label className="flex-1">De<select className={field} value={from} onChange={e => setFrom(e.target.value as Unit)}>{units.map(unit => <option key={unit}>{unit}</option>)}</select></label>
          <button type="button" aria-label="Inverser les unités" disabled={from === to} onClick={() => { editConversion(); setFrom(to); setTo(from) }} className="grid size-11 place-items-center rounded-md hover:bg-secondary disabled:opacity-50"><ArrowLeftRight size={18} aria-hidden="true" /></button>
          <label className="flex-1">Vers<select className={field} value={to} onChange={e => setTo(e.target.value as Unit)}>{units.map(unit => <option key={unit}>{unit}</option>)}</select></label>
        </div>
        <output id="bambino-result" aria-live="polite" aria-atomic="true" className={`block rounded-md bg-secondary p-3 ${success ? styles.confirmed : ''}`}>
          {success && <span className="mb-1 flex items-center gap-1 font-medium"><Check size={16} aria-hidden="true" /> Conversion réussie</span>}
          {!raw ? 'Entre une cote pour voir le résultat.' : Number.isFinite(result) ? `${value.trim()} ${from} = ${formatter.format(result)} ${to}` : 'Saisis un nombre, par exemple 0,025.'}
        </output>
      </div>}
    </div>
    <fieldset hidden={mode !== 'settings'}><legend className="sr-only">Position de Bambino</legend>
      {Object.entries(positions).map(([id, label]) => <label key={id} className={`flex min-h-11 items-center gap-2 ${id === 'walk' ? 'motion-reduce:hidden' : ''}`}><input type="radio" name="bambino-position" value={id} checked={position === id} onChange={() => { setPosition(id); setPositionChanged(true) }} />{label}</label>)}
      <p role="status">{positionChanged ? `Position appliquée : ${positions[position as keyof typeof positions]}.` : ''}</p>
    </fieldset>
  </div>
}
