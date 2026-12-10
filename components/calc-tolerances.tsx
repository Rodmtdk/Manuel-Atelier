"use client"

import { useState } from "react"
import { FieldGrid, NumberField, SelectField, SourceLink, formatNumber } from "@/components/calculator-ui"
import { ReferenceTool, limitReadings } from "@/components/reference-tool"
import { fitClasses, fitLimits } from "@/lib/iso-fits"
import { readNumber } from "@/lib/machining"

const signed = new Intl.NumberFormat("fr-FR", { signDisplay: "exceptZero", maximumFractionDigits: 1 })

export function TolerancesCalc() {
  const [raw, setRaw] = useState("11,22")
  const [designation, setDesignation] = useState("H7")
  const { value, error } = readNumber(raw, "fitDiameter")
  const limits = fitLimits(value, designation)
  const issue = value !== null && !limits ? "Cette classe ne donne pas de diamètre minimal positif. Vérifiez la cote du plan." : undefined
  return (
    <ReferenceTool id="fit" title="Tolérances dimensionnelles"
      intro="Entrez la cote nominale du plan et choisissez sa classe. Une majuscule désigne un alésage, une minuscule un arbre."
      legend={`${designation === designation.toUpperCase() ? "Alésage" : "Arbre"} · ISO 286`}
      designation={value === null ? `Cote en attente · ${designation}` : `Ø ${formatNumber(value, 9)} ${designation}`}
      rows={limits ? limitReadings(limits.minimum, limits.maximum) : []}
      empty={error || issue ? "Aucun résultat pour cette saisie." : "Saisissez une cote nominale pour afficher les trois dimensions."}
      note={limits && <><p>Écart inférieur : <strong>{signed.format(limits.lower)} µm</strong> · supérieur : <strong>{signed.format(limits.upper)} µm</strong></p><p>Intervalle de {limits.width} µm. Plage : {limits.from} mm exclus à {limits.to} mm inclus.</p></>}
      referenceTitle="Lire les écarts et consulter les tableaux"
      reference={<>
        <p>Les écarts sont donnés en micromètres : 1 µm vaut 0,001 mm. On les ajoute à la cote nominale pour obtenir les limites. La cote moyenne est le milieu de ces deux limites, pas la moyenne d’une série de mesures.</p>
        <p>Les classes proposées couvrent les dimensions jusqu’à 500 mm inclus. Les positions a et c utilisent les sous-plages détaillées, même lorsque la planche d’atelier regroupe plusieurs colonnes. Le plan et l’édition de la norme qu’il prescrit font foi.</p>
        <p><SourceLink href="/documents/tableau-tolerances-arbres.jpg">Planche d’atelier fournie : tolérances des arbres (photo)</SourceLink></p>
        <p><SourceLink href="https://fr.abrams-industries.com/acier/tableaux-d-ajustement/">ABRAMS : tableaux d’ajustement ISO 286</SourceLink>{" · "}<SourceLink href="https://roymech.org/Useful_Tables/ISO_Tolerances/ISO_286_2s.html">RoyMech : écarts des arbres</SourceLink></p>
      </>}>
      <FieldGrid>
        <NumberField id="fit-nominal" label="Cote nominale" unit="mm" kind="fitDiameter" value={raw} onChange={setRaw} placeholder="Ex. : 11,22" hint="Virgule ou point, jusqu’à 500 mm." issue={issue} />
        <SelectField id="fit-class" label="Classe de tolérance" value={designation} onChange={setDesignation}>
          {[true, false].map((hole) => <optgroup key={String(hole)} label={hole ? "Alésages · dimensions intérieures" : "Arbres · dimensions extérieures"}>
            {fitClasses.filter((item) => item.hole === hole).map((item) => <option key={item.name} value={item.name}>{item.name}</option>)}
          </optgroup>)}
        </SelectField>
      </FieldGrid>
    </ReferenceTool>
  )
}
