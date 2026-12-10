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
import { hssExample, sources, ygDiameters, ygGroups, ygReference, type YgGroup } from "@/lib/cutting-data"

const initial = {
  source: "yg",
  group: "p14" as YgGroup,
  size: "10",
  op: "flanc",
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
  const catalog = cut.source === "yg",
    school = cut.source === "hss",
    manual = !school && !catalog
  const yg = catalog ? ygReference(Number(cut.size), cut.group, cut.op === "rainure") : null
  const preset = school ? hssExample : yg
  const d = readNumber(manual ? cut.d : String(preset?.d ?? ""), "diameter"),
    z = readNumber(manual ? cut.z : String(preset?.z ?? ""), "teeth")
  const vc = readNumber(manual ? cut.vc : String(preset?.vc ?? ""), "vc"),
    fz = readNumber(manual ? cut.fz : String(preset?.fz ?? ""), "chip")
  const ap = readNumber(cut.flow ? String(yg?.ap ?? cut.ap) : "", "length"),
    ae = readNumber(cut.flow ? String(yg?.ae ?? cut.ae) : "", "length")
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
  const origin = catalog
    ? "YG-1 GML11 · YE-SA26, page 6"
    : school
      ? "Exemple pédagogique HSS · cours LBCC"
      : "Fiche du fabricant renseignée par l’utilisateur"
  const context = catalog
    ? `YG-1 GML11 · Ø ${cut.size} mm · ${cut.op === "flanc" ? "flanc" : "rainure"}`
    : school
      ? "Exemple de cours · HSS 2 dents"
      : "Fraise cylindrique · fiche personnelle"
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
              ["Référence", catalog ? sources.yg : school ? sources.hss : "Fiche de l’outil au poste", ""],
              [
                "Matière",
                catalog ? ygGroups[cut.group] : school ? "Acier doux" : "Selon la fiche de l’outil",
                "",
              ],
              ["Opération", catalog ? cut.op : "Selon la fiche", ""],
              ["Diamètre", d.value, "mm"],
              ["Dents effectives", z.value, ""],
              ["Vc cible", vc.value, "m/min"],
              ["Avance par dent", fz.value, "mm/dent"],
              ...machineCsv("mill", machine, plan),
              ["Vc effective", effective, "m/min"],
              ["Avance de table", vf, "mm/min"],
              ...(yg || q !== null
                ? ([
                    ["Engagement axial", yg?.ap ?? ap.value!, "mm"],
                    ["Engagement radial", yg?.ae ?? ae.value!, "mm"],
                  ] as CsvRow[])
                : []),
              ...(q !== null ? [["Débit estimé", q, "cm³/min"] as CsvRow] : []),
              ["Vérification", "Confirmer outil, matière, engagement, puissance et serrage au poste.", ""],
            ])
          }}
        />
      }
      references={
        <Fold title="Sources et méthode de fraisage">
          <p>
            <SourceLink href={sources.yg}>YG-1 · S-MAXX Mills, catalogue YE-SA26, p. 6 (PDF)</SourceLink>.
            Les Vc et avances par dent sont celles de la GML11 à quatre dents, pour les diamètres, groupes
            de matière et engagements proposés. Pas d’interpolation ni de transposition à d’autres fraises.
          </p>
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
            <option value="yg">YG-1 GML11 · carbure 4 dents</option>
            <option value="hss">Exemple HSS · acier doux</option>
            <option value="custom">Ma fraise · fiche fabricant</option>
          </SelectField>
        </FieldGrid>
        {catalog && (
          <>
            <FieldGrid>
              <SelectField
                id="mill-material"
                label="Matière et groupe YG-1"
                value={cut.group}
                onChange={(group) => changeTool({ group: group as YgGroup })}
              >
                {Object.entries(ygGroups).map(([v, label]) => (
                  <option key={v} value={v}>
                    {label}
                  </option>
                ))}
              </SelectField>
              <SelectField
                id="mill-size"
                label="Diamètre de la fraise"
                value={cut.size}
                onChange={(size) => changeTool({ size })}
              >
                {ygDiameters.map((size) => (
                  <option key={size} value={size}>
                    {size} mm
                  </option>
                ))}
              </SelectField>
            </FieldGrid>
            <SelectField
              id="mill-operation"
              label="Opération du catalogue"
              value={cut.op}
              onChange={(op) => changeTool({ op })}
            >
              <option value="flanc">Usinage de flanc · côté de la fraise</option>
              <option value="rainure">Rainurage · pleine largeur</option>
            </SelectField>
            <Note>
              Ce profil correspond à la GML11 et au groupe de matière indiqué dans le{" "}
              <SourceLink href={sources.yg}>guide YG-1, p. 2 et 6</SourceLink>. Si la fraise, la nuance ou
              l’engagement diffère, choisissez « Ma fraise · fiche fabricant ».
            </Note>
          </>
        )}
        {preset && (
          <ReferenceLine>
            <strong>{catalog ? "Données YG-1" : "Exemple du cours LBCC"}</strong>
            {` · Ø ${fmt(preset.d)} mm · ${preset.z} dents. Vc : ${fmt(preset.vc)} m/min ; avance : ${fmt(preset.fz, 4)} mm/dent.`}
            {yg &&
              ` Conditions du catalogue : profondeur ${fmt(yg.ap)} mm et largeur ${fmt(yg.ae)} mm. Ce ne sont pas des passes à imposer à votre machine.`}
            {school &&
              " Fraise en acier rapide de 3/8 de pouce dans l’acier doux ; ne pas extrapoler à un autre diamètre."}
          </ReferenceLine>
        )}
        {manual && (
          <>
            <Note>
              Pour une fraise cylindrique à bout plat : utilisez les valeurs du fabricant pour la matière,
              le diamètre et l’engagement réels. Ce mode ne calcule pas le diamètre effectif d’une fraise
              boule.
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
        {cut.flow &&
          (yg ? (
            <Note>
              Le débit emploie les deux engagements du catalogue et l’avance de table recalculée. Il ne
              vérifie pas la puissance de la machine.
            </Note>
          ) : (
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
          ))}
      </Step>
      <MachineLimits prefix="mill" value={machine} onChange={setMachine} />
      <Note>
        Le plafond de 1 200 tr/min du tour conventionnel ne s’applique pas à la fraiseuse. Faites vérifier
        montage, rigidité, engagement et puissance disponible avant la première passe.
      </Note>
    </Workspace>
  )
}
