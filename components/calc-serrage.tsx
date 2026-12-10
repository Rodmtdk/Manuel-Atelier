"use client"

import { useState } from "react"
import { FieldGrid, SelectField, SourceLink, formatNumber } from "@/components/calculator-ui"
import { ReferenceTool } from "@/components/reference-tool"
import { boltGrades, bolts, frictionCoefficients, torqueFor, torqueSource } from "@/lib/bolt-torque"

export function SerrageCalc() {
  const [id, setId] = useState("8x1.25")
  const [grade, setGrade] = useState("8.8")
  const [friction, setFriction] = useState("")
  const bolt = bolts.find((row) => row.id === id)
  const torque = torqueFor(id, grade, friction)
  return (
    <ReferenceTool id="torque" title="Couples de serrage"
      intro="Choisissez une vis en acier et la classe marquée sur sa tête. Le couple dépend aussi du frottement du montage."
      legend="Table de serrage · acier"
      designation={bolt ? `M${bolt.diameter} × ${formatNumber(bolt.pitch)} · ${grade}` : "Vis non tabulée"}
      rows={torque === null ? [] : [{ label: "Couple maximal indicatif", value: formatNumber(torque), unit: "N·m" }]}
      empty="Aucun couple indiqué sans coefficient de frottement connu."
      note={<>{torque !== null && <p>Frottement sous tête et dans le filet : <strong>µ = {friction.replace(".", ",")}</strong>. Ce maximum de table n’est pas une consigne de serrage.</p>}<p>La prescription du constructeur de l’assemblage prévaut.</p></>}
      referenceTitle="Conditions du tableau Bossard"
      reference={<>
        <p>Valeurs maximales de montage calculées à 90 % de la limite d’élasticité, sans facteur de sécurité supplémentaire, pour vis acier à tête hexagonale ISO 4014 / 4017 ou cylindrique à six pans creux ISO 4762, à tige pleine et trou de passage série moyenne. Les tableaux distinguent pas gros et pas fin.</p>
        <p>Vérifiez le revêtement, le lubrifiant, la résistance du taraudage, la portée et la précision de la clé. Un frottement plus faible augmente la précharge à couple égal. Ne transposez pas ces valeurs aux vis inox, à tête basse ou fraisée, ni aux montages critiques sans validation du constructeur.</p>
        <p><SourceLink href={torqueSource}>Bossard : précontraintes et couples (PDF, F.052 à F.055)</SourceLink></p>
      </>}>
      <FieldGrid>
        <SelectField id="torque-size" label="Désignation de la vis" value={id} onChange={setId}>
          {[false, true].map((fine) => <optgroup key={String(fine)} label={fine ? "Pas fin" : "Pas standard (gros)"}>
            {bolts.filter((row) => row.fine === fine).map((row) => <option key={row.id} value={row.id}>M{row.diameter} × {formatNumber(row.pitch)}</option>)}
          </optgroup>)}
        </SelectField>
        <SelectField id="torque-grade" label="Classe de résistance" value={grade} onChange={setGrade}>
          {boltGrades.map((entry) => <option key={entry}>{entry}</option>)}
        </SelectField>
      </FieldGrid>
      <SelectField id="torque-friction" label="Coefficient de frottement (µ)" value={friction} onChange={setFriction}
        hint="Utilisez la valeur documentée pour le filet et la portée sous tête. « Sec » ou « huilé » ne suffit pas à la déterminer.">
        <option value="">Inconnu ou non tabulé</option>
        {frictionCoefficients.map((value) => <option key={value} value={value}>{value.replace(".", ",")} · filet et portée</option>)}
      </SelectField>
    </ReferenceTool>
  )
}
