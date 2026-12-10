"use client"

import { useState } from "react"
import { CalculatorActions, NumberField, Notice, Result, exportCsv, formatNumber } from "@/components/calculator-ui"
import { millingFeed, millingRemoval, positive, spindleSpeed } from "@/lib/machining"

export function FraisageCalc() {
  const [machine, setMachine] = useState("conventionnel")
  const [diameter, setDiameter] = useState("10"), [vc, setVc] = useState(""), [teeth, setTeeth] = useState("4"), [fz, setFz] = useState("")
  const [maxRpm, setMaxRpm] = useState(""), [chosenRpm, setChosenRpm] = useState(""), [ap, setAp] = useState(""), [ae, setAe] = useState("")
  const d = positive(diameter), v = positive(vc), z = positive(teeth), f = positive(fz), limit = positive(maxRpm), chosen = chosenRpm.trim() ? positive(chosenRpm) : undefined
  const axial = positive(ap), radial = positive(ae)
  const result = d && v && limit && (chosenRpm.trim() === "" || chosen) ? spindleSpeed(v, d, limit, chosen || undefined) : null
  const feed = result && z && Number.isInteger(z) && f ? millingFeed(result.actual, z, f) : null
  const removal = feed && axial && radial && d && radial <= d ? millingRemoval(axial, radial, feed) : null
  return <div className="flex flex-col gap-8">
    <Notice><strong>Choisissez vos données de coupe auprès du fabricant de l’outil.</strong> Le tableau de tournage fourni ne s’applique pas au fraisage. Vérifiez également les limites de la machine, de l’outil et du porte-outil ; le calculateur ne pilote pas la machine.</Notice>
    <section className="flex flex-col gap-5"><div><p className="text-xs font-bold uppercase tracking-wider text-primary">1 · Préparer le réglage</p><h2 className="mt-2 text-2xl font-bold">Paramètres de fraisage</h2></div>
      <div className="max-w-sm"><label htmlFor="mill-machine" className="mb-2 block text-sm font-semibold">Machine</label><select id="mill-machine" value={machine} onChange={(e) => setMachine(e.target.value)} className="w-full rounded-lg border border-border bg-card px-4 py-3 text-foreground"><option value="conventionnel">Conventionnelle</option><option value="cnc">CNC</option></select></div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <NumberField id="mill-d" label="Diamètre de la fraise D" unit="mm" value={diameter} onChange={setDiameter} />
        <NumberField id="mill-vc" label="Vitesse de coupe Vc" unit="m/min" value={vc} onChange={setVc} hint="Selon la matière, l’outil et l’opération." />
        <NumberField id="mill-z" label="Nombre de dents Z" unit="dents" value={teeth} onChange={setTeeth} hint="Nombre entier de dents actives." />
        <NumberField id="mill-fz" label="Avance par dent fz" unit="mm/dent" value={fz} onChange={setFz} />
        <NumberField id="mill-max" label="Limite maximale de broche" unit="tr/min" value={maxRpm} onChange={setMaxRpm} hint="La plus basse des limites machine, outil et porte-outil." />
        <NumberField id="mill-chosen" label="Vitesse choisie (facultatif)" unit="tr/min" value={chosenRpm} onChange={setChosenRpm} hint={machine === "conventionnel" ? "Saisissez un palier disponible sur votre machine." : "La vitesse retenue est plafonnée à la limite indiquée."} />
        <NumberField id="mill-ap" label="Profondeur axiale ap (facultatif)" unit="mm" value={ap} onChange={setAp} />
        <NumberField id="mill-ae" label="Engagement radial ae (facultatif)" unit="mm" value={ae} onChange={setAe} hint="Ne doit pas dépasser le diamètre de la fraise." />
      </div>
    </section>
    <section aria-live="polite"><p className="text-xs font-bold uppercase tracking-wider text-primary">2 · Résultats</p><h2 className="mt-2 text-2xl font-bold">Réglage calculé</h2>{!result ? <p className="mt-4 rounded-xl bg-secondary p-5 text-sm leading-relaxed text-secondary-foreground">Renseignez un diamètre, une Vc et une limite de broche positifs pour calculer. La vitesse choisie doit aussi être positive si elle est renseignée.</p> : <><div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Result label="Rotation théorique" value={formatNumber(result.theoretical)} unit="tr/min" /><Result label="Rotation retenue" value={formatNumber(result.actual)} unit="tr/min" /><Result label="Vc réelle" value={formatNumber(result.effectiveVc, 1)} unit="m/min" /><Result label="Avance de travail" value={feed ? formatNumber(feed, 1) : "—"} unit="mm/min" /></div><div className="mt-3 grid gap-3 sm:grid-cols-2"><Result label="Débit de copeaux estimé" value={removal ? formatNumber(removal, 2) : "—"} unit="cm³/min" /></div><div className="mt-4 flex flex-col gap-2 text-sm leading-relaxed text-muted-foreground">{result.limited && <p className="font-semibold text-accent">La vitesse demandée dépasse la limite : le calcul utilise le plafond indiqué.</p>}{chosen && chosen > result.theoretical && <p className="font-semibold text-accent">La vitesse choisie dépasse la vitesse théorique correspondant à la Vc saisie. Vérifiez votre réglage.</p>}{z && !Number.isInteger(z) && <p className="font-semibold text-accent">Le nombre de dents doit être un entier.</p>}{radial && d && radial > d && <p className="font-semibold text-accent">L’engagement radial dépasse le diamètre de la fraise : débit non calculé.</p>}{machine === "conventionnel" && !chosenRpm && <p>Sur une machine à paliers, saisissez une vitesse disponible : aucun rapport de boîte n’est sélectionné automatiquement.</p>}<p>Le débit suppose une coupe continue à section constante. La puissance n’est pas estimée sans données de coupe fiables.</p></div></>}</section>
    <details className="rounded-xl border border-border p-5"><summary className="cursor-pointer font-semibold">Comprendre les formules</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground">n = 1 000 × Vc ÷ (π × D). Vf = n retenue × Z × fz. Q = ap × ae × Vf ÷ 1 000, en cm³/min. La vitesse retenue est arrondie à l’entier inférieur et limitée au plafond saisi.</p></details>
    <CalculatorActions canExport={!!result} onReset={() => { setMachine("conventionnel"); setDiameter("10"); setVc(""); setTeeth("4"); setFz(""); setMaxRpm(""); setChosenRpm(""); setAp(""); setAe("") }} onExport={() => { if (!result) return; exportCsv("reglage-fraisage.csv", [["Machine", machine, ""], ["Diamètre de fraise", diameter, "mm"], ["Vc cible", vc, "m/min"], ["Dents", teeth, ""], ["Avance par dent", fz, "mm/dent"], ["Limite de broche", maxRpm, "tr/min"], ["Vitesse choisie", chosenRpm, "tr/min"], ["Profondeur axiale", ap, "mm"], ["Engagement radial", ae, "mm"], ["Rotation théorique", result.theoretical, "tr/min"], ["Rotation retenue", result.actual, "tr/min"], ["Vc réelle", result.effectiveVc, "m/min"], ["Avance calculée", feed ?? "", "mm/min"], ["Débit estimé", removal ?? "", "cm³/min"]]) }} />
  </div>
}
