"use client"

import { useState } from "react"
import { CalculatorActions, NumberField, Notice, Result, exportCsv, formatNumber } from "@/components/calculator-ui"
import { positive, spindleSpeed, turningFeed } from "@/lib/machining"

type Column = "hssFine" | "hssRough" | "carbFine" | "carbRough" | "hssThread" | "carbThread"
type Operation = "exterieur" | "interieur" | "tronconnage" | "filetage"
const columns: { key: Column; label: string; range: string }[] = [
  { key: "hssFine", label: "HSS", range: "0,05–0,1" }, { key: "hssRough", label: "HSS", range: "0,1–0,2" },
  { key: "carbFine", label: "Carbure", range: "0,05–0,2" }, { key: "carbRough", label: "Carbure", range: "0,2–0,3" },
  { key: "hssThread", label: "HSS · filet", range: "pas du filet" }, { key: "carbThread", label: "Carbure · filet", range: "pas du filet" },
]
const rows: { material: string; values: (number | null)[] }[] = [
  { material: "Acier non allié", values: [50, 40, 250, 200, 35, 120] },
  { material: "Acier faiblement allié", values: [30, 20, 150, 130, 20, 80] },
  { material: "Acier fortement allié", values: [20, 15, 120, 100, 15, 60] },
  { material: "Acier moulé faiblement allié", values: [30, 20, 150, 120, 20, 75] },
  { material: "Acier inoxydable", values: [null, 20, 150, 130, 20, 90] },
  { material: "Fonte lamellaire (EN-GJL)", values: [null, 30, 80, 60, 20, 30] },
  { material: "Fonte modulaire (EN-GJM)", values: [30, 25, 100, 80, 15, 40] },
  { material: "Fonte sphéroïdale (EN-GJS)", values: [55, 45, 90, 70, 25, 40] },
  { material: "Aluminium tendre sans silicium", values: [250, 200, 550, 400, 150, 230] },
  { material: "Aluminium dur, sans ou avec peu de silicium", values: [120, 80, 250, 200, 90, 110] },
  { material: "Aluminium à plus de 12 % de silicium", values: [80, 40, 120, 100, 45, 60] },
]

export function TournageCalc() {
  const [operation, setOperation] = useState<Operation>("exterieur")
  const [machine, setMachine] = useState("conventionnel")
  const [diameter, setDiameter] = useState("50")
  const [vc, setVc] = useState("")
  const [feed, setFeed] = useState("")
  const [maxRpm, setMaxRpm] = useState("")
  const [chosenRpm, setChosenRpm] = useState("")
  const [selection, setSelection] = useState<{ row: number; col: number } | null>(null)
  const [sourceVc, setSourceVc] = useState<number | null>(null)
  const halfSpeed = operation === "interieur" || operation === "tronconnage"
  const d = positive(diameter), v = positive(vc), f = positive(feed), limit = positive(maxRpm), chosen = chosenRpm.trim() ? positive(chosenRpm) : undefined
  const result = d && v && limit && (chosenRpm.trim() === "" || chosen) ? spindleSpeed(v, d, limit, chosen || undefined) : null
  const selectedColumn = selection ? columns[selection.col] : null
  const feedRanges = [[0.05, 0.1], [0.1, 0.2], [0.05, 0.2], [0.2, 0.3]]
  const feedOutsideRange = f && selection && selection.col < 4 && (f < feedRanges[selection.col][0] || f > feedRanges[selection.col][1])

  function choose(row: number, col: number) {
    const value = rows[row].values[col]
    if (value === null) return
    const threadColumn = col >= 4
    const nextOperation = threadColumn ? "filetage" : operation === "filetage" ? "exterieur" : operation
    setOperation(nextOperation)
    setSelection({ row, col })
    setSourceVc(value)
    setVc(String(value / (nextOperation === "interieur" || nextOperation === "tronconnage" ? 2 : 1)))
  }

  function changeOperation(next: Operation) {
    setOperation(next)
    if (selection && ((next === "filetage") !== (selection.col >= 4))) {
      setSelection(null); setSourceVc(null); setVc("")
    } else if (sourceVc !== null) {
      setVc(String(sourceVc / (next === "interieur" || next === "tronconnage" ? 2 : 1)))
    }
  }

  return <div className="flex flex-col gap-8">
    <Notice><strong>Valeurs indicatives, pas une consigne machine.</strong> Vérifiez la nuance, l’outil, le bridage et les limites du mandrin, de la pièce et de la machine avant toute coupe. Le tableau fourni concerne le tournage ; une vitesse adaptée dépend aussi des conditions réelles.</Notice>
    <section>
      <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-wider text-primary">1 · Choisir une référence</p><h2 className="mt-2 text-2xl font-bold">Tableau des vitesses de coupe</h2></div><p className="max-w-sm text-sm leading-relaxed text-muted-foreground">Sélectionnez une case : sa valeur Vc est reportée dans le calcul. Faites défiler le tableau horizontalement si nécessaire.</p></div>
      <div className="overflow-x-auto rounded-xl border border-border"><table className="w-full min-w-[900px] text-sm"><caption className="sr-only">Vitesses de coupe en m/min selon le matériau, l’outil et l’avance</caption><thead className="bg-secondary text-secondary-foreground"><tr><th rowSpan={2} scope="col" className="px-4 py-3 text-left">Matière</th><th colSpan={4} scope="colgroup" className="px-3 py-3 text-center">Tournage extérieur · Vc (m/min)</th><th colSpan={2} scope="colgroup" className="px-3 py-3 text-center">Filetage · Vc (m/min)</th></tr><tr>{columns.map((c) => <th scope="col" key={c.key} className="px-2 py-3 text-center"><span className="block">{c.label}</span><span className="text-xs font-normal text-muted-foreground">{c.range} {c.key.includes("Thread") ? "" : "mm/tr"}</span></th>)}</tr></thead><tbody>{rows.map((row, ri) => <tr key={row.material} className="border-t border-border"><th scope="row" className="px-4 py-3 text-left font-medium">{row.material}</th>{row.values.map((value, ci) => <td key={columns[ci].key} className="p-1 text-center">{value === null ? <span className="text-muted-foreground" aria-label="Valeur illisible sur le document">—</span> : <button type="button" aria-label={`${row.material}, ${columns[ci].label}, ${columns[ci].range}, ${value} mètres par minute`} aria-pressed={selection?.row === ri && selection.col === ci} onClick={() => choose(ri, ci)} className={`min-h-10 min-w-14 rounded-lg px-2 font-semibold transition-colors ${selection?.row === ri && selection.col === ci ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-secondary"}`}>{value}</button>}</td>)}</tr>)}</tbody></table></div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">D’après le tableau transmis. Les cases illisibles ne sont pas estimées. Pour le tournage intérieur et le tronçonnage, la Vc sélectionnée est divisée par deux conformément à la note du document. Les plages indiquent l’avance, pas une valeur automatiquement imposée.</p>
    </section>
    <section className="flex flex-col gap-5"><div><p className="text-xs font-bold uppercase tracking-wider text-primary">2 · Préparer le réglage</p><h2 className="mt-2 text-2xl font-bold">Paramètres de tournage</h2></div>
      <div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor="turn-operation" className="mb-2 block text-sm font-semibold">Opération</label><select id="turn-operation" value={operation} onChange={(e) => changeOperation(e.target.value as Operation)} className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground"><option value="exterieur">Tournage extérieur</option><option value="interieur">Tournage intérieur</option><option value="tronconnage">Tronçonnage</option><option value="filetage">Filetage</option></select></div><div><label htmlFor="turn-machine" className="mb-2 block text-sm font-semibold">Machine</label><select id="turn-machine" value={machine} onChange={(e) => setMachine(e.target.value)} className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground"><option value="conventionnel">Conventionnelle</option><option value="cnc">CNC</option></select></div></div>
      {selection && <p className="text-sm text-muted-foreground">Référence : <strong className="text-foreground">{rows[selection.row].material} · {selectedColumn?.label}</strong>{halfSpeed ? ` · ${sourceVc} ÷ 2 = ${vc} m/min` : ""}. {selectedColumn && selection.col < 4 ? `Plage d’avance du tableau : ${selectedColumn.range} mm/tr.` : "Indiquez le pas du filet ci-dessous."}</p>}
      {feedOutsideRange && <p className="text-sm font-semibold text-accent">L’avance saisie est hors de la plage associée à la case sélectionnée. Vérifiez votre choix et les recommandations de l’outil.</p>}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <NumberField id="turn-d" label="Diamètre de coupe D" unit="mm" value={diameter} onChange={setDiameter} hint="Diamètre au point de coupe ; il peut varier pendant l’opération." />
        <NumberField id="turn-vc" label="Vitesse de coupe Vc" unit="m/min" value={vc} onChange={(value) => { setVc(value); setSelection(null); setSourceVc(null) }} hint="Sélectionnez une case ou saisissez votre propre valeur." />
        <NumberField id="turn-feed" label={operation === "filetage" ? "Pas / avance par tour" : "Avance par tour f"} unit="mm/tr" value={feed} onChange={setFeed} hint={operation === "filetage" ? "Pour un filet à un départ, renseignez le pas. Un filet à plusieurs départs nécessite son avance par tour (lead)." : "À définir selon l’outil et les conditions de coupe."} />
        <NumberField id="turn-max" label="Limite maximale de broche" unit="tr/min" value={maxRpm} onChange={setMaxRpm} hint="Saisissez la plus basse des limites applicables (machine, mandrin, pièce et fixation)." />
        <NumberField id="turn-chosen" label="Vitesse choisie (facultatif)" unit="tr/min" value={chosenRpm} onChange={setChosenRpm} hint={machine === "conventionnel" ? "Indiquez un palier disponible sur votre machine." : "Indiquez la vitesse de broche souhaitée ; elle reste limitée au plafond saisi."} />
      </div>
    </section>
    <section aria-live="polite"><p className="text-xs font-bold uppercase tracking-wider text-primary">3 · Résultats</p><h2 className="mt-2 text-2xl font-bold">Réglage calculé</h2>{!result ? <p className="mt-4 rounded-xl bg-secondary p-5 text-sm leading-relaxed text-secondary-foreground">Renseignez un diamètre, une Vc et une limite de broche positifs pour calculer. La vitesse choisie doit aussi être positive si elle est renseignée.</p> : <><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Result label="Rotation théorique" value={formatNumber(result.theoretical)} unit="tr/min" /><Result label="Rotation retenue" value={formatNumber(result.actual)} unit="tr/min" /><Result label="Vc réelle au diamètre saisi" value={formatNumber(result.effectiveVc, 1)} unit="m/min" /><Result label={operation === "filetage" ? "Avance synchronisée théorique" : "Avance de travail"} value={f ? formatNumber(turningFeed(result.actual, f), 1) : "—"} unit="mm/min" /></div><div className="mt-4 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">{result.limited && <p className="font-semibold text-accent">La vitesse demandée dépasse la limite : le calcul utilise le plafond indiqué.</p>}{chosen && chosen > result.theoretical && <p className="font-semibold text-accent">La vitesse choisie dépasse la vitesse théorique correspondant à la Vc saisie. Vérifiez votre réglage.</p>}{machine === "conventionnel" && !chosenRpm && <p>Sur une machine à paliers, saisissez une vitesse disponible : le résultat ne sélectionne pas automatiquement un rapport de boîte.</p>}{operation === "filetage" && <p>Le filetage exige une avance synchronisée à la broche et une vérification du pas, du sens et du dégagement. La valeur en mm/min est informative, pas une consigne de filetage.</p>}<p>Pour une Vc constante en CNC, configurez une limite de broche sur la commande selon son manuel ; ce calculateur ne pilote ni ne bride la machine.</p></div></>}</section>
    <details className="rounded-xl border border-border p-5"><summary className="cursor-pointer font-semibold">Comprendre les formules</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">n théorique = 1 000 × Vc ÷ (π × D). Vc réelle = π × D × n retenue ÷ 1 000. Avance en mm/min = n retenue × avance en mm/tr. La vitesse retenue est arrondie à l’entier inférieur et limitée au plafond saisi.</p></details>
    <CalculatorActions canExport={!!result} onReset={() => { setOperation("exterieur"); setMachine("conventionnel"); setDiameter("50"); setVc(""); setFeed(""); setMaxRpm(""); setChosenRpm(""); setSelection(null); setSourceVc(null) }} onExport={() => { if (!result) return; exportCsv("reglage-tournage.csv", [["Opération", operation, ""], ["Machine", machine, ""], ["Matière", selection ? rows[selection.row].material : "Saisie manuelle", ""], ["Diamètre", diameter, "mm"], ["Vc cible", vc, "m/min"], ["Avance par tour", feed, "mm/tr"], ["Limite de broche", maxRpm, "tr/min"], ["Vitesse choisie", chosenRpm, "tr/min"], ["Rotation théorique", result.theoretical, "tr/min"], ["Rotation retenue", result.actual, "tr/min"], ["Vc réelle", result.effectiveVc, "m/min"], ["Avance calculée", f ? turningFeed(result.actual, f) : "", "mm/min"]]) }} />
  </div>
}
