"use client"

import { useState } from "react"
import {
  FieldGrid,
  Fold,
  Note,
  NumberField,
  ReferenceLine,
  SelectField,
  SettingSheet,
  SourceLink,
  Step,
  Workspace,
  exportCsv,
  formatNumber as fmt,
  type CsvRow,
} from "@/components/calculator-ui"
import { MachineChoice, MachineLimits, machineCsv } from "@/components/calculator-machine"
import {
  cuttingSpeed,
  machineRotation,
  millingFeed,
  millingRemoval,
  newMachine,
  readNumber,
  spindleRpm,
} from "@/lib/machining"
import { hssExample, sources } from "@/lib/cutting-data"

const initial = {
  source: "custom",
  d: "",
  z: "",
  vc: "",
  fz: "",
  flow: false,
  ap: "",
  ae: "",
}
export function FraisageCalc() {
  const [cut, setCut] = useState(initial),
    [machine, setMachine] = useState(() => newMachine())
  const patch = (changes: Partial<typeof initial>) => setCut((c) => ({ ...c, ...changes }))
  function changeTool(changes: Partial<typeof initial>) {
    patch({ ...changes, flow: false, ap: "", ae: "" })
    setMachine((m) => ({ ...m, mounting: "", chosen: "" }))
  }
  const school = cut.source === "hss"
  const d = readNumber(school ? String(hssExample.d) : cut.d, "diameter"),
    z = readNumber(school ? String(hssExample.z) : cut.z, "teeth")
  const vc = readNumber(school ? String(hssExample.vc) : cut.vc, "vc"),
    fz = readNumber(school ? String(hssExample.fz) : cut.fz, "chip")
  const ap = readNumber(cut.flow ? cut.ap : "", "length"),
    ae = readNumber(cut.flow ? cut.ae : "", "length")
  const radialError =
    ae.value && d.value && ae.value > d.value
      ? "La largeur engagée ne peut pas dépasser le diamètre de cette fraise cylindrique."
      : undefined
  const invalid = d.error || z.error || vc.error || fz.error || ap.error || ae.error || radialError
  const missing =
    !d.value || !z.value || !vc.value || !fz.value
      ? "Complétez le diamètre, les dents, la Vc et l’avance par dent d’après la fiche de la fraise."
      : cut.flow && (!ap.value || !ae.value)
        ? "Renseignez les deux engagements, ou désactivez l’estimation du débit."
        : undefined
  const theoretical = vc.value && d.value ? spindleRpm(vc.value, d.value) : null
  const plan = machineRotation(
    "mill",
    machine,
    theoretical,
    invalid ? "Corrigez le champ signalé dans les données de fraisage." : undefined,
    missing
  )
  const vf = plan.actual && z.value && fz.value ? millingFeed(plan.actual, z.value, fz.value) : null
  const effective = plan.actual && d.value ? cuttingSpeed(plan.actual, d.value) : null
  const q = vf && ae.value && ap.value ? millingRemoval(ap.value, ae.value, vf) : null
  const origin = school ? "Exemple pédagogique HSS · cours LBCC" : "Fiche de la fraise au poste"
  const context = school ? "Exemple de cours · HSS 2 dents" : "Fraise cylindrique · fiche fabricant"
  return (
    <Workspace
      prefix="mill"
      sheet={
        <SettingSheet
          prefix="mill"
          context={context}
          plan={plan}
          primaryLabel={
            school
              ? "Rotation de l’exemple"
              : machine.drive === "paliers"
                ? "Palier retenu sur votre plaque"
                : "Rotation retenue"
          }
          metrics={[
            { label: "Vc cible", value: vc.value ? `${fmt(vc.value, 4)} m/min` : "—" },
            { label: "Avance par dent", value: fz.value ? `${fmt(fz.value, 4)} mm/dent` : "—" },
            { label: "Avance de table", value: vf === null ? "—" : `${fmt(vf, 2)} mm/min` },
            { label: "Vc effective", value: effective === null ? "—" : `${fmt(effective, 2)} m/min` },
            ...(cut.flow
              ? [{ label: "Débit estimé", value: q === null ? "—" : `${fmt(q, 3)} cm³/min` }]
              : []),
          ]}
          note={
            school
              ? "Exemple pédagogique, pas une prescription pour une autre fraise. Vérifiez la référence et l’engagement avant la coupe."
              : "L’avance de table utilise la rotation retenue, pas la rotation théorique. Ne confondez pas mm/dent et mm/min."
          }
          onReset={() => {
            setCut(initial)
            setMachine(newMachine())
          }}
          onExport={() => {
            if (
              !plan.actual ||
              !d.value ||
              !z.value ||
              !fz.value ||
              !vc.value ||
              vf === null ||
              effective === null
            )
              return
            exportCsv("fiche-fraisage.csv", [
              ["Source", origin, ""],
              ...(school ? [["Référence du cours", sources.hss, ""] as CsvRow] : []),
              ["Matière", school ? "Acier doux (exemple)" : "Selon la fiche de la fraise", ""],
              ["Diamètre", d.value, "mm"],
              ["Dents effectives", z.value, ""],
              ["Vc cible", vc.value, "m/min"],
              ["Avance par dent", fz.value, "mm/dent"],
              ...machineCsv("mill", machine, plan),
              ["Vc effective", effective, "m/min"],
              ["Avance de table", vf, "mm/min"],
              ...(q !== null && ap.value !== null && ae.value !== null
                ? ([
                    ["Engagement axial", ap.value, "mm"],
                    ["Engagement radial", ae.value, "mm"],
                    ["Débit estimé", q, "cm³/min"],
                  ] as CsvRow[])
                : []),
              ["Vérification", "Confirmer outil, matière, engagement, puissance et serrage au poste.", ""],
            ])
          }}
        />
      }
      references={
        <Fold title="Sources et méthode de fraisage">
          <p>
            <SourceLink href={sources.hss}>
              Linn-Benton Community College · Speeds, Feeds, and Tapping
            </SourceLink>
            . L’exemple HSS reprend 3/8 de pouce, 90 pieds/min et 0,002 pouce/dent, convertis en métrique.
            Le calcul emploie π plutôt que l’approximation impériale du cours.
          </p>
          <p>
            <SourceLink href={sources.milling}>Mitsubishi Materials · formules de fraisage</SourceLink>.
            L’avance de table est le produit de la rotation retenue, du nombre de dents effectives et de
            l’avance par dent. Le débit est le volume de matière retiré par minute, pour une section
            constante.
            {theoretical !== null && ` Rotation théorique de cette coupe : ${fmt(theoretical, 2)} tr/min.`}
          </p>
        </Fold>
      }
    >
      <Step n="01" title="Identifier la fraise">
        <FieldGrid>
          <MachineChoice prefix="mill" value={machine} onChange={setMachine} />
          <SelectField
            id="mill-source"
            label="Fiche de coupe"
            value={cut.source}
            onChange={(source) => changeTool({ source })}
          >
            <option value="custom">Ma fraise · fiche fabricant</option>
            <option value="hss">Exemple pédagogique · fraise HSS</option>
          </SelectField>
        </FieldGrid>
        {school ? (
          <ReferenceLine>
            <strong>Exemple du cours LBCC</strong>
            {` · Fraise HSS Ø ${fmt(hssExample.d)} mm, ${hssExample.z} dents, dans l’acier doux. Vc : ${fmt(hssExample.vc)} m/min ; avance : ${fmt(hssExample.fz, 4)} mm/dent.`}
          </ReferenceLine>
        ) : (
          <>
            <Note>
              Le <SourceLink href={sources.turningChart}>tableau d’atelier</SourceLink> concerne le tour :
              ses avances sont en mm/tr. Pour une fraise cylindrique à bout plat, relevez sur sa fiche la
              Vc et l’avance par dent (mm/dent) pour la matière et l’engagement prévus.
            </Note>
            <FieldGrid>
              <NumberField
                id="mill-d"
                kind="diameter"
                label="Diamètre de coupe"
                unit="mm"
                value={cut.d}
                onChange={(d) => patch({ d })}
              />
              <NumberField
                id="mill-z"
                kind="teeth"
                label="Nombre de dents effectives"
                unit="dents"
                value={cut.z}
                onChange={(z) => patch({ z })}
              />
              <NumberField
                id="mill-vc"
                kind="vc"
                label="Vc de la fiche outil"
                unit="m/min"
                value={cut.vc}
                onChange={(vc) => patch({ vc })}
              />
              <NumberField
                id="mill-fz"
                kind="chip"
                label="Avance par dent"
                unit="mm/dent"
                value={cut.fz}
                onChange={(fz) => patch({ fz })}
              />
            </FieldGrid>
          </>
        )}
        <label className="inline-flex min-h-11 items-center gap-2 text-sm font-medium">
          <input
            id="mill-flow"
            type="checkbox"
            className="size-4 accent-ink"
            checked={cut.flow}
            onChange={(e) => patch({ flow: e.target.checked })}
          />
          Estimer aussi le débit de copeaux
        </label>
        {cut.flow && (
          <FieldGrid>
            <NumberField
              id="mill-ap"
              kind="length"
              label="Profondeur axiale"
              unit="mm"
              value={cut.ap}
              onChange={(ap) => patch({ ap })}
            />
            <NumberField
              id="mill-ae"
              kind="length"
              label="Largeur engagée"
              unit="mm"
              value={cut.ae}
              onChange={(ae) => patch({ ae })}
              issue={radialError}
            />
          </FieldGrid>
        )}
      </Step>
      <MachineLimits prefix="mill" value={machine} onChange={setMachine} />
      <Note>
        Le plafond de 1 200 tr/min du tour conventionnel ne s’applique pas à la fraiseuse. Faites vérifier
        montage, rigidité, engagement et puissance disponible avant la première passe.
      </Note>
    </Workspace>
  )
}
