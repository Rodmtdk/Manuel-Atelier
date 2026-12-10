"use client"

import { useState } from "react"
import { FieldGrid, NumberField, SelectField, SourceLink, formatNumber } from "@/components/calculator-ui"
import { ReferenceTool } from "@/components/reference-tool"
import { barMass, barMaterials, barSection, barShapes, type BarShape } from "@/lib/bar-mass"
import { readNumber } from "@/lib/machining"

const formatEstimate = (value: number) => value < 0.001 ? "< 0,001" : formatNumber(value)

export function BarresCalc() {
  const [materialId, setMaterialId] = useState<string>("acier")
  const [customDensity, setCustomDensity] = useState("")
  const [shape, setShape] = useState<BarShape>("rond")
  const [first, setFirst] = useState("20")
  const [second, setSecond] = useState("10")
  const [wall, setWall] = useState("2")
  const [length, setLength] = useState("1000")
  const [quantity, setQuantity] = useState("1")
  const material = barMaterials.find((m) => m.id === materialId)
  const density = materialId === "autre" ? readNumber(customDensity, "density").value : material?.density ?? null
  const profile = barShapes[shape]
  const { area, issue } = barSection(shape, readNumber(first, "length").value, readNumber(second, "length").value, readNumber(wall, "length").value)
  const count = readNumber(quantity, "count").value
  const mass = barMass(area, readNumber(length, "stockLength").value, density, count)
  return (
    <ReferenceTool id="bar" title="Poids des barres"
      intro="Choisissez le matériau et la section. Entrez les dimensions d’une barre en millimètres pour obtenir sa masse en kilogrammes."
      legend="Masse théorique" designation={`${profile.label} · ${material?.label ?? "Sur mesure"}`}
      rows={mass && count !== null ? [
        { label: count > 1 ? `Masse du lot (${formatNumber(count)} barres)` : "Masse de la barre", value: formatEstimate(mass.totalKg), unit: "kg" },
        ...(count > 1 ? [{ label: "Par barre", value: formatEstimate(mass.kgPerBar), unit: "kg" }] : []),
        { label: "Masse linéique", value: formatEstimate(mass.kgPerMetre), unit: "kg/m" },
      ] : []}
      empty={issue?.message ?? "Complétez les dimensions, la quantité et la masse volumique avec des valeurs positives."}
      note={mass && area !== null && density !== null ? <p>Section nette : <strong>{formatEstimate(area)} mm²</strong> · masse volumique : <strong>{formatNumber(density)} kg/m³</strong>.</p> : null}
      referenceTitle="Hypothèses de calcul et masses volumiques"
      reference={<>
        <p>La masse est le produit de la section de matière, de la longueur et de la masse volumique, après conversion en mètres. Pour un tube, on retire la section vide. Pour un hexagone régulier, mesurez entre deux faces parallèles, pas entre deux pointes.</p>
        <p>Calcul sur section constante et dimensions nominales, sans congés, soudures, revêtement ni tolérances de laminage. Les masses volumiques sont indicatives : pour une nuance précise, sélectionnez « Autre matériau » et utilisez sa fiche matière. Pour un levage, vérifiez la masse réelle.</p>
        <p><SourceLink href="https://www.engineeringtoolbox.com/metal-alloys-densities-d_50.html">Engineering ToolBox : masses volumiques des métaux et alliages</SourceLink></p>
      </>}>
      <FieldGrid>
        <SelectField id="bar-material" label="Matériau" value={materialId} onChange={setMaterialId}>
          {barMaterials.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          <option value="autre">Autre matériau (fiche matière)</option>
        </SelectField>
        <SelectField id="bar-shape" label="Forme de la section" value={shape} onChange={(v) => setShape(v as BarShape)}>
          {Object.entries(barShapes).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
        </SelectField>
      </FieldGrid>
      {materialId === "autre" && <NumberField id="bar-density" label="Masse volumique de la nuance" kind="density" unit="kg/m³" value={customDensity} onChange={setCustomDensity} placeholder="Valeur de la fiche matière" />}
      <FieldGrid>
        <NumberField id="bar-first" label={profile.first} kind="length" unit="mm" value={first} onChange={setFirst} />
        {profile.second && <NumberField id="bar-second" label={profile.second} kind="length" unit="mm" value={second} onChange={setSecond} issue={issue?.field === "second" ? issue.message : undefined} />}
        {profile.wall && <NumberField id="bar-wall" label="Épaisseur d’une paroi" kind="length" unit="mm" value={wall} onChange={setWall} issue={issue?.field === "wall" ? issue.message : undefined} />}
        <NumberField id="bar-length" label="Longueur d’une barre" kind="stockLength" unit="mm" value={length} onChange={setLength} />
        <NumberField id="bar-count" label="Nombre de barres" kind="count" unit="pièces" value={quantity} onChange={setQuantity} />
      </FieldGrid>
    </ReferenceTool>
  )
}
