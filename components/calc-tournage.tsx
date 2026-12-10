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
} from "@/components/calculator-ui"
import { MachineChoice, MachineLimits, machineCsv } from "@/components/calculator-machine"
import {
  cuttingSpeed,
  machineRotation,
  newMachine,
  readNumber,
  spindleRpm,
  threadLead,
  turningFeed,
} from "@/lib/machining"
import {
  operations,
  sources,
  turnColumns,
  turnFeedRanges,
  turningReference,
  turningRows,
  type Operation,
  type Pass,
  type Tool,
} from "@/lib/cutting-data"

type Cut = {
  row: number
  tool: Tool
  pass: Pass
  op: Operation
  d: string
  custom: boolean
  vc: string
  feed: string | null
  pitch: string
  starts: string
}
const initial: Cut = {
  row: 0,
  tool: "hss",
  pass: "finition",
  op: "exterieur",
  d: "50",
  custom: false,
  vc: "",
  feed: null,
  pitch: "",
  starts: "1",
}

function TurnTable({
  selected,
  onPick,
}: {
  selected: [number, number] | null
  onPick: (row: number, col: number) => void
}) {
  return (
    <Fold title="Consulter le tableau de tournage complet">
      <p>
        Vc en m/min. Choisissez une case pour l’utiliser dans la fiche. Un tiret indique une donnée
        illisible, jamais remplacée par une estimation.
      </p>
      <div
        tabIndex={0}
        role="region"
        aria-label="Tableau défilant des vitesses de coupe"
        className="overflow-x-auto"
      >
        <table className="w-full min-w-[44rem] border-collapse text-sm text-ink">
          <caption className="sr-only">Tableau d’atelier transmis : tournage extérieur et filetage</caption>
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="p-2 text-left">
                Matière
              </th>
              {turnColumns.map((name, c) => (
                <th key={name} scope="col" className="p-2">
                  {name}
                  <span className="block font-normal text-muted-foreground">
                    {c < 4 ? `${turnFeedRanges[c].map((n) => fmt(n)).join("–")} mm/tr` : "selon le filet"}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {turningRows.map((r, i) => (
              <tr key={r.material} className="border-b border-border">
                <th scope="row" className="p-2 text-left font-medium">
                  {r.material}
                </th>
                {r.values.map((v, c) => (
                  <td className="text-center" key={c}>
                    {v === null ? (
                      "—"
                    ) : (
                      <button
                        type="button"
                        aria-pressed={selected?.[0] === i && selected[1] === c}
                        aria-label={`${r.material}, ${turnColumns[c]}, ${v} m/min`}
                        onClick={() => onPick(i, c)}
                        className="min-h-11 min-w-11 rounded-md font-mono hover:bg-secondary aria-pressed:bg-ink aria-pressed:text-paper"
                      >
                        {v}
                      </button>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fold>
  )
}

export function TournageCalc() {
  const [cut, setCut] = useState<Cut>(initial),
    [machine, setMachine] = useState(() => newMachine())
  const ref = turningReference(cut.row, cut.tool, cut.pass, cut.op)
  const thread = cut.op === "filetage",
    material = turningRows[cut.row]?.material ?? "Autre nuance identifiée"
  const toolName = cut.tool === "hss" ? "Acier rapide (HSS)" : "Carbure"
  const d = readNumber(cut.d, "diameter"),
    vc = readNumber(cut.custom ? cut.vc : String(ref.vc ?? ""), "vc")
  const feedText = cut.feed ?? (!cut.custom && ref.range ? fmt(ref.range[0]) : "")
  const f = readNumber(feedText, "feed"),
    pitch = readNumber(cut.pitch, "pitch"),
    starts = readNumber(cut.starts, "starts")
  const perTurn = thread
    ? pitch.value && starts.value
      ? threadLead(pitch.value, starts.value)
      : null
    : f.value
  const rangeError =
    !cut.custom && ref.range && f.value !== null && (f.value < ref.range[0] || f.value > ref.range[1])
      ? `Plage de cette ligne : ${ref.range.map((v) => fmt(v)).join(" à ")} mm/tr. Pour une autre avance, utilisez votre fiche outil.`
      : undefined
  const invalid = d.error || vc.error || (thread ? pitch.error || starts.error : f.error || rangeError)
  const missing =
    !vc.value && !cut.custom
      ? "Pas de vitesse lisible pour cette combinaison. Choisissez « Ma fiche outil » et reportez une Vc documentée."
      : !d.value || !vc.value
        ? "Renseignez le diamètre et la vitesse de coupe de la fiche outil."
        : !perTurn
          ? thread
            ? "Recopiez le pas du plan et le nombre de départs du filet."
            : "Renseignez l’avance par tour de votre outil pour cette opération."
          : undefined
  const theory = d.value && vc.value ? spindleRpm(vc.value, d.value) : null
  const plan = machineRotation(
    "turn",
    machine,
    theory,
    invalid ? "Corrigez le champ signalé dans les données de coupe." : undefined,
    missing
  )
  const actualVc = plan.actual && d.value ? cuttingSpeed(plan.actual, d.value) : null
  const rate = plan.actual && perTurn ? turningFeed(plan.actual, perTurn) : null
  const unitValue = (v: number | null, unit: string) => (v === null ? "—" : `${fmt(v, 4)} ${unit}`)
  const patch = (changes: Partial<Cut>) => setCut((current) => ({ ...current, ...changes }))
  function changeReference(changes: Partial<Cut>) {
    setCut((current) => ({ ...current, vc: "", feed: null, pitch: "", starts: "1", ...changes }))
    setMachine((m) => ({ ...m, mounting: "", chosen: "" }))
  }
  function pickCell(row: number, column: number) {
    changeReference({
      row,
      custom: false,
      tool: [0, 1, 4].includes(column) ? "hss" : "carbure",
      pass: column === 1 || column === 3 ? "ebauche" : "finition",
      op: column >= 4 ? "filetage" : thread ? "exterieur" : cut.op,
    })
  }
  const origin = cut.custom
    ? "Fiche outil renseignée par l’utilisateur"
    : "Tableau de tournage fourni au manuel"
  return (
    <Workspace
      prefix="turn"
      sheet={
        <SettingSheet
          prefix="turn"
          context={`${machine.type === "conventionnel" ? "Tour conventionnel" : "Tour CNC"} · ${operations[cut.op]}`}
          plan={plan}
          primaryLabel={machine.drive === "paliers" ? "Palier retenu sur votre plaque" : "Rotation retenue"}
          metrics={[
            { label: "Vc cible", value: unitValue(vc.value, "m/min") },
            {
              label: thread ? "Avance synchronisée" : "Avance par tour",
              value: unitValue(perTurn, "mm/tr"),
            },
            { label: "Plafond connu", value: unitValue(plan.ceiling, "tr/min") },
            {
              label: "Vc à la rotation retenue",
              value: unitValue(actualVc === null ? null : Number(actualVc.toFixed(2)), "m/min"),
            },
            ...(!thread
              ? [
                  {
                    label: "Avance à cette rotation",
                    value: unitValue(rate === null ? null : Number(rate.toFixed(3)), "mm/min"),
                  },
                ]
              : []),
          ]}
          note={
            thread
              ? "Filetage : utilisez une avance synchronisée à la broche, jamais une avance en mm/min indépendante."
              : "Sur le tour, repérez d’abord l’avance en mm/tr. Les mm/min correspondent uniquement à la rotation retenue."
          }
          onReset={() => {
            setCut(initial)
            setMachine(newMachine())
          }}
          onExport={() => {
            if (plan.actual === null || perTurn === null || vc.value === null || d.value === null) return
            exportCsv("fiche-tournage.csv", [
              ["Procédé", operations[cut.op], ""],
              ["Matière", material, ""],
              ["Outil", toolName, ""],
              ["Passe", thread ? "Filetage" : cut.pass, ""],
              ["Source Vc", origin, ""],
              ["Diamètre de coupe", d.value, "mm"],
              ["Vc cible", vc.value, "m/min"],
              [
                "Source avance",
                thread
                  ? "Pas et départs du plan"
                  : !cut.custom && ref.range
                    ? "Plage du tableau d’atelier"
                    : "Fiche outil",
                "",
              ],
              ["Avance par tour", perTurn, "mm/tr"],
              ...(thread
                ? ([
                    ["Pas", pitch.value!, "mm"],
                    ["Départs", starts.value!, ""],
                  ] as [string, number, string][])
                : []),
              ...machineCsv("turn", machine, plan),
              ["Vc effective", actualVc!, "m/min"],
              [
                thread ? "Avance synchronisée : équivalent indicatif uniquement" : "Avance de travail",
                rate!,
                "mm/min",
              ],
              [
                "Vérification",
                "Confirmer nuance, outil, serrage et réglage avec le responsable avant la coupe.",
                "",
              ],
            ])
          }}
        />
      }
      references={
        <>
          <TurnTable selected={cut.custom ? null : [cut.row, ref.column]} onPick={pickCell} />
          <Fold title="Origine des valeurs et méthode">
            <p>
              <strong>Tableau du manuel :</strong> les Vc et les plages d’avance proviennent du document
              d’atelier transmis, pas d’une homologation fabricant. Pour l’intérieur et le tronçonnage,
              seule la Vc du tableau est divisée par deux, selon sa note. Cette réduction ne s’applique
              jamais à une fiche outil saisie.
            </p>
            <p>
              <SourceLink href={sources.turning}>Mitsubishi Materials · formules de tournage</SourceLink> :
              la rotation théorique dépend de Vc et du diamètre. L’avance linéaire est le produit de la
              rotation retenue et de l’avance par tour.
              {theory !== null && ` Ici : ${fmt(theory, 2)} tr/min théoriques avant plafonds et paliers.`}
            </p>
            <p>
              <SourceLink href={sources.lathe}>KNUTH · Basic 170 Super</SourceLink> : ce modèle
              conventionnel est donné pour 70 à 2 000 tr/min. Les 1 200 tr/min sont le plafond choisi pour
              cet atelier, pas une caractéristique de tous les tours.
            </p>
            <p>
              <SourceLink href={sources.chuck}>Haas · sécurité du mandrin</SourceLink> : respecter sa
              vitesse nominale ; l’effort de serrage diminue avec la rotation. Le calcul ne vérifie ni le
              serrage réel ni l’équilibrage.
            </p>
          </Fold>
        </>
      }
    >
      <Step n="01" title="Décrire la coupe">
        <FieldGrid>
          <MachineChoice prefix="turn" value={machine} onChange={setMachine} />
          <SelectField
            id="turn-operation"
            label="Opération"
            value={cut.op}
            onChange={(op) => changeReference({ op: op as Operation })}
          >
            {Object.entries(operations).map(([v, label]) => (
              <option key={v} value={v}>
                {label}
              </option>
            ))}
          </SelectField>
          <SelectField
            id="turn-material"
            label="Matière de la pièce"
            value={String(cut.row)}
            onChange={(v) => changeReference({ row: Number(v), custom: v === "-1" || cut.custom })}
          >
            {turningRows.map((r, i) => (
              <option key={r.material} value={i}>
                {r.material}
              </option>
            ))}
            <option value="-1">Autre nuance identifiée · fiche outil</option>
          </SelectField>
          <SelectField
            id="turn-tool"
            label="Matière de l’outil"
            value={cut.tool}
            onChange={(tool) => changeReference({ tool: tool as Tool })}
          >
            <option value="hss">Acier rapide (HSS)</option>
            <option value="carbure">Carbure</option>
          </SelectField>
          <NumberField
            id="turn-d"
            kind="diameter"
            label="Diamètre usiné"
            unit="mm"
            value={cut.d}
            onChange={(d) => patch({ d })}
            hint="À rotation fixe, prenez le plus grand diamètre coupé pendant la passe, pas le rayon."
          />
          {!thread && (
            <SelectField
              id="turn-pass"
              label="Type de passe"
              value={cut.pass}
              onChange={(pass) => changeReference({ pass: pass as Pass })}
            >
              <option value="finition">Finition · dernière passe</option>
              <option value="ebauche">Ébauche · enlèvement de matière</option>
            </SelectField>
          )}
        </FieldGrid>
        <SelectField
          id="turn-source"
          label="D’où viennent les données de coupe ?"
          value={cut.custom ? "custom" : "atelier"}
          onChange={(v) => changeReference({ custom: v === "custom" })}
        >
          <option value="atelier" disabled={cut.row < 0}>
            Tableau du manuel
          </option>
          <option value="custom">Ma fiche outil</option>
        </SelectField>
        {!cut.custom && (
          <ReferenceLine>
            <strong>
              {vc.value === null ? "Vc non documentée" : `Vc proposée : ${fmt(vc.value)} m/min`}
            </strong>
            {ref.half && ref.base !== null
              ? ` · moitié des ${fmt(ref.base)} m/min du tableau extérieur.`
              : " · tableau de l’atelier."}
            {ref.range &&
              ` Avance : ${ref.range.map((v) => fmt(v)).join(" à ")} mm/tr. La borne basse est préremplie ; confirmez-la pour votre outil.`}
            {!vc.value && " Passez à « Ma fiche outil » ; aucune valeur n’est supposée."}
          </ReferenceLine>
        )}
        <FieldGrid>
          {cut.custom && (
            <NumberField
              id="turn-vc"
              kind="vc"
              label="Vc de la fiche outil"
              unit="m/min"
              value={cut.vc}
              onChange={(vc) => patch({ vc })}
              hint="Valeur pour cette nuance et cette opération."
            />
          )}
          {thread ? (
            <>
              <NumberField
                id="turn-pitch"
                kind="pitch"
                label="Pas du filet"
                unit="mm"
                value={cut.pitch}
                onChange={(pitch) => patch({ pitch })}
                hint="Distance entre deux sommets voisins, lue sur le plan."
              />
              <NumberField
                id="turn-starts"
                kind="starts"
                label="Nombre de départs"
                unit="départs"
                value={cut.starts}
                onChange={(starts) => patch({ starts })}
                hint="Un filet simple a un départ. L’avance par tour est le pas multiplié par le nombre de départs."
              />
            </>
          ) : (
            <NumberField
              id="turn-feed"
              kind="feed"
              label="Avance par tour"
              unit="mm/tr"
              value={feedText}
              onChange={(feed) => patch({ feed })}
              issue={rangeError}
              hint={
                cut.custom || !ref.range
                  ? "À lire sur la fiche de l’outil pour cette opération."
                  : "Distance parcourue par l’outil en un tour de pièce."
              }
            />
          )}
        </FieldGrid>
      </Step>
      <MachineLimits prefix="turn" value={machine} onChange={setMachine} threading={thread} />
      <Note>
        {machine.type === "cnc"
          ? "Ce calcul porte sur un diamètre donné. En vitesse de coupe constante, programmez aussi le plafond sur la commande selon sa notice. "
          : ""}
        Avant un premier usinage, faites contrôler le montage et les réglages par une personne qualifiée. Le
        calculateur ne bride pas la machine.
      </Note>
    </Workspace>
  )
}
