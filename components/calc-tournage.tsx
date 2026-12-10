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
  turningReference,
  turningRows,
  type FeedBand,
  type Operation,
  type Tool,
} from "@/lib/cutting-data"

type Cut = {
  row: number
  tool: Tool
  band: FeedBand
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
  band: "basse",
  op: "exterieur",
  d: "50",
  custom: false,
  vc: "",
  feed: null,
  pitch: "",
  starts: "1",
}

const toolNames = { hss: "Acier rapide (HSS)", carbure: "Carbure" } as const

function feedRangeLabel(range: readonly [number, number]) {
  return `${range.map((value) => fmt(value)).join(" à ")} mm/tr`
}

function columnLabel(index: number) {
  const { tool, range } = turnColumns[index]
  return `${range ? "Extérieur" : "Filetage"} · ${toolNames[tool]}${range ? ` · ${feedRangeLabel(range)}` : ""}`
}

function TurnTable({
  selected,
  onPick,
}: {
  selected: [number, number] | null
  onPick: (row: number, col: number) => void
}) {
  return (
    <Fold title="Consulter le tableau d’atelier et sa photo">
      <p>
        Choisissez une vitesse de coupe (Vc, en m/min) pour l’utiliser dans le calcul. Les plages en
        mm/tr identifient les colonnes de tournage extérieur. <SourceLink href={sources.turningChart}>Ouvrir la photo du tableau</SourceLink>.
      </p>
      <div
        tabIndex={0}
        role="region"
        aria-label="Tableau défilant des vitesses de coupe"
        className="overflow-x-auto"
      >
        <table className="w-full min-w-[44rem] border-collapse text-sm text-ink">
          <caption className="sr-only">Vitesses de coupe en m/min par matière, outil et avance</caption>
          <colgroup span={1} />
          <colgroup span={4} />
          <colgroup span={2} />
          <thead>
            <tr className="border-y border-border bg-secondary text-secondary-foreground">
              <th scope="col" rowSpan={2} className="p-2 text-left">Matière / ISO</th>
              <th scope="colgroup" colSpan={4} className="p-2">Tournage extérieur</th>
              <th scope="colgroup" colSpan={2} className="border-l border-border p-2">Filetage</th>
            </tr>
            <tr className="border-b border-border">
              {turnColumns.map(({ tool, range }, c) => (
                <th key={c} scope="col" className="p-2">
                  {tool === "hss" ? "Acier rapide" : "Carbure"}
                  <span className="block font-normal text-muted-foreground">
                    {range ? feedRangeLabel(range) : "f = pas (1 départ)"}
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
                  <span className="block font-normal text-muted-foreground">ISO {r.iso}</span>
                </th>
                {r.values.map((v, c) => (
                  <td className="text-center" key={c}>
                    <button
                      type="button"
                      aria-pressed={selected?.[0] === i && selected[1] === c}
                      aria-label={`${r.material}, ${columnLabel(c)}, ${v} m/min`}
                      onClick={() => onPick(i, c)}
                      className="min-h-11 min-w-11 rounded-md font-mono hover:bg-secondary aria-pressed:bg-ink aria-pressed:text-paper"
                    >
                      {v}
                    </button>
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
  const ref = turningReference(cut.row, cut.tool, cut.band, cut.op)
  const thread = cut.op === "filetage",
    material = turningRows[cut.row]?.material ?? "Autre nuance identifiée"
  const toolName = toolNames[cut.tool]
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
      ? `Plage choisie : ${feedRangeLabel(ref.range)}. Sélectionnez la colonne qui couvre votre avance ou utilisez votre fiche outil.`
      : undefined
  const invalid = d.error || vc.error || (thread ? pitch.error || starts.error : f.error || rangeError)
  const missing =
    !vc.value && !cut.custom
      ? "Cette combinaison n’est pas documentée dans le tableau. Choisissez « Ma fiche outil » et reportez une Vc documentée."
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
    const { tool, band } = turnColumns[column]
    changeReference({
      row,
      custom: false,
      tool,
      band: band ?? cut.band,
      op: band === null ? "filetage" : thread ? "exterieur" : cut.op,
    })
  }
  const origin = cut.custom
    ? "Fiche outil renseignée par l’utilisateur"
    : "Tableau d’atelier · tournage extérieur et filetage"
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
              ["Source Vc", origin, ""],
              ...(!cut.custom && ref.base !== null
                ? ([
                    ["Colonne du tableau", columnLabel(ref.column), ""],
                    ["Vc lue dans la case", ref.base, "m/min"],
                    ["Correction de Vc", ref.half ? "Division par 2" : "Aucune", ""],
                  ] as CsvRow[])
                : []),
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
          <Fold title="Origine des valeurs et méthode">
            <p>
              <strong>Tableau d’atelier :</strong> les quatre colonnes de tournage extérieur sont classées
              par outil et par plage d’avance. En intérieur et en tronçonnage, seule la Vc extérieure
              est divisée par deux. L’avance de ces opérations vient de la fiche outil. Les deux colonnes
              de filetage donnent des Vc distinctes, sans réduction. Une Vc saisie manuellement n’est
              jamais divisée par deux.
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
                {r.iso} · {r.material}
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
          {!thread && !cut.custom && (
            <SelectField
              id="turn-band"
              label={ref.half ? "Colonne de référence en extérieur" : "Plage d’avance du tableau"}
              value={cut.band}
              onChange={(band) => changeReference({ band: band as FeedBand })}
            >
              {turnColumns.map((c) => c.tool === cut.tool && c.range && (
                <option key={c.band} value={c.band}>{feedRangeLabel(c.range)}</option>
              ))}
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
            Tableau d’atelier · tournage et filetage
          </option>
          <option value="custom">Ma fiche outil</option>
        </SelectField>
        {!cut.custom && (
          <ReferenceLine>
            <strong>
              {vc.value === null ? "Vc non documentée" : `Vc proposée : ${fmt(vc.value)} m/min`}
            </strong>
            {ref.half && ref.base !== null
              ? ` · moitié des ${fmt(ref.base)} m/min de la colonne extérieure. Renseignez l’avance propre à cette opération.`
              : thread ? " · colonne Filetage du tableau d’atelier." : " · tableau d’atelier, tournage extérieur."}
            {ref.range && ` Avance : ${feedRangeLabel(ref.range)}. La borne basse est préremplie ; confirmez-la pour votre outil.`}
            {thread && " Pour un filet à un départ, l’avance par tour est égale au pas."}
            {!vc.value && " Passez à « Ma fiche outil » ; aucune valeur n’est supposée."}
          </ReferenceLine>
        )}
        <TurnTable selected={cut.custom ? null : [cut.row, ref.column]} onPick={pickCell} />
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
