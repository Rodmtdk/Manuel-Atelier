import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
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
const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
const scale = { mm: 1, µm: 0.001, cm: 10, pouce: 25.4 }
type Unit = keyof typeof scale
const units = Object.keys(scale) as Unit[]
const formatter = new Intl.NumberFormat("fr-FR", { maximumSignificantDigits: 10 })
const field = "w-full rounded-md border border-border bg-paper p-2 text-base text-ink"

export function BambinoTools({ onNavigate, onConversion }: { onNavigate: () => void; onConversion: (valid: boolean) => void }) {
  const edited = useRef(false)
  const path = usePathname()
  const suggested = tools.find(tool => path.split("/")[1] === tool.id)
  const [mode, setMode] = useState<"find" | "convert">("find")
  const [query, setQuery] = useState("")
  const [value, setValue] = useState("")
  const [from, setFrom] = useState<Unit>("mm")
  const [to, setTo] = useState<Unit>("µm")
  const words = normalize(query.trim()).split(/\s+/)
  const matches = query.trim() ? entries.filter(item => words.every(word => normalize(item.label + " " + item.keywords).includes(word))).slice(0, 5) : [suggested ?? tools[3], tools[4], { label: "Guide de démarrage", href: "/demarrage" }]
  const raw = value.trim().replace(",", ".")
  const result = /^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(raw) ? Number(raw) * scale[from] / scale[to] : NaN
  useEffect(() => {
    if (!edited.current || mode !== 'convert' || !raw) return
    const timer = window.setTimeout(() => {
      edited.current = false
      onConversion(Number.isFinite(result))
    }, 420)
    return () => window.clearTimeout(timer)
  }, [value, raw, result, from, to, mode, onConversion])
  return <div className="mt-2 text-sm" onChangeCapture={() => { edited.current = mode === 'convert' }}>
    <div className="mb-3 flex gap-1 rounded-lg bg-secondary p-1">{([['find', 'Trouver'], ['convert', 'Convertir']] as const).map(([id, label]) => <button type="button" key={id} aria-pressed={mode === id} onClick={() => { edited.current = false; setMode(id) }} className="min-h-10 flex-1 rounded-md font-semibold aria-pressed:bg-ink aria-pressed:text-paper">{label}</button>)}</div>
    {mode === 'find' ? <><label htmlFor="bambino-search" className="font-medium">Quel outil ou quelle fiche ?</label><input id="bambino-search" type="search" className={field} placeholder="Ex. taraudage, fraisage…" value={query} onChange={e => setQuery(e.target.value)} /><p className="mt-3 text-muted-foreground">{query.trim() ? 'Résultats dans le manuel' : suggested ? 'Pour cette fiche' : 'Pour commencer'}</p><ul>{matches.map(item => <li key={item.href}><Link onClick={onNavigate} className="block border-b border-border py-2 underline underline-offset-4" href={item.href}>{item.label}</Link></li>)}</ul>{!matches.length && <p role="status">Aucun résultat. Essaie un mot comme « meule » ou « vis ».</p>}</> : <><label htmlFor="bambino-value" className="font-medium">Cote à convertir</label><input id="bambino-value" inputMode="decimal" className={field} placeholder="Ex. 0,025" maxLength={24} value={value} onChange={e => setValue(e.target.value)} /><div className="my-2 flex gap-2">{(['De', 'Vers'] as const).map(label => <label key={label} className="flex-1">{label}<select className={field} value={label === 'De' ? from : to} onChange={e => (label === 'De' ? setFrom : setTo)(e.target.value as Unit)}>{units.map(unit => <option key={unit}>{unit}</option>)}</select></label>)}</div><output aria-live="polite" className="block rounded-md bg-secondary p-3 font-semibold">{!raw ? 'Entre une cote pour voir le résultat.' : Number.isFinite(result) ? `Voilà : ${value.trim()} ${from} = ${formatter.format(result)} ${to}.` : 'Saisis un nombre, par exemple 0,025.'}</output></>}
  </div>
}
