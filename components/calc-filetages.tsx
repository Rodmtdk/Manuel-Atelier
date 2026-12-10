"use client"

import { useState } from "react"
import { FieldGrid, SelectField, SourceLink, formatNumber } from "@/components/calculator-ui"
import { ReferenceTool, limitReadings } from "@/components/reference-tool"
import { threadLimits, threadSizes, threadsForSize, type ThreadMeasure, type ThreadSide } from "@/lib/metric-threads"

export function FiletagesCalc() {
  const [{ diameter, pitch }, setThread] = useState({ diameter: 8, pitch: 1.25 })
  const [side, setSide] = useState<ThreadSide>("6g")
  const [measure, setMeasure] = useState<ThreadMeasure>("pitch")
  const options = threadsForSize(diameter)
  const external = side === "6g"
  const pitchLabel = `Sur flancs (${external ? "d₂" : "D₂"})`
  const crestLabel = external ? "Extérieur de la vis (d)" : "Intérieur du taraudage (D₁)"
  const limits = threadLimits(diameter, pitch, side, measure)
  function changeSize(raw: string) {
    const standard = threadsForSize(Number(raw))[0]
    if (standard) setThread({ diameter: standard.diameter, pitch: standard.pitch })
  }
  return (
    <ReferenceTool id="thread" title="Filetages métriques"
      intro="Reprenez la taille et le pas du plan. Choisissez ensuite la pièce et le diamètre à contrôler."
      legend={external ? "Filetage extérieur · vis" : "Filetage intérieur · taraudage"}
      designation={`M${formatNumber(diameter)} × ${formatNumber(pitch)} – ${side}`}
      rows={limits ? limitReadings(...limits) : []} empty="Cette combinaison n’est pas tabulée."
      note={<><p>Diamètre contrôlé : <strong>{measure === "pitch" ? pitchLabel : crestLabel}</strong>.</p>
        {!external && <p>Avant-trou indicatif : Ø {formatNumber(diameter - pitch)} mm (nominal moins pas), pour taraud coupant uniquement. Confirmer le foret avec le fabricant.</p>}
      </>}
      referenceTitle="Comprendre les diamètres et la classe du filet"
      reference={<>
        <p>Le diamètre sur flancs se situe à la hauteur où la largeur du filet égale celle du creux. Il ne se mesure pas comme le diamètre extérieur de la vis. La cote moyenne affichée est le milieu des limites du diamètre choisi.</p>
        <p>Filets métriques ISO à 60°, à un filet, sans revêtement, de longueur d’engagement normale. Seuls les couples diamètre/pas tabulés sont proposés. Ces limites dimensionnelles ne remplacent pas un contrôle fonctionnel par calibres.</p>
        <p><SourceLink href="https://roymech.org/Useful_Tables/Screws/Screw_Threads_1.html">RoyMech : dimensions limites 6g / 6H (ISO 965, BS 3643)</SourceLink></p>
      </>}>
      <FieldGrid>
        <SelectField id="thread-size" label="Taille nominale" value={String(diameter)} onChange={changeSize}>
          {threadSizes.map((size) => <option key={size} value={size}>M{formatNumber(size)}</option>)}
        </SelectField>
        <SelectField id="thread-pitch" label="Pas du filetage" value={String(pitch)} onChange={(raw) => setThread({ diameter, pitch: Number(raw) })}>
          {options.map((row, i) => <option key={row.pitch} value={row.pitch}>{formatNumber(row.pitch)} mm · {i === 0 ? "pas standard" : "pas fin"}</option>)}
        </SelectField>
        <SelectField id="thread-side" label="Pièce filetée" value={side} onChange={(raw) => setSide(raw as ThreadSide)}>
          <option value="6g">Vis · extérieur 6g</option><option value="6H">Écrou / taraudage · intérieur 6H</option>
        </SelectField>
        <SelectField id="thread-measure" label="Diamètre à contrôler" value={measure} onChange={(raw) => setMeasure(raw as ThreadMeasure)}>
          <option value="pitch">{pitchLabel}</option><option value="crest">{crestLabel}</option>
        </SelectField>
      </FieldGrid>
    </ReferenceTool>
  )
}
