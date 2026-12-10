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
import {
  readNumber,
  resolveRotation,
  spindleRpm,
  turningFeed,
  wheelRpm,
  wheelSurface,
  type Limit,
} from "@/lib/machining"
import { sources } from "@/lib/cutting-data"

const initial = {
  diameter: "",
  speed: "",
  wheel: "",
  marked: "",
  drive: "fixe",
  machine: "",
  chosen: "",
  cylindrical: false,
  workD: "",
  workV: "",
  workRpm: "",
  traverse: "",
}
export function RectificationCalc() {
  const [form, setForm] = useState(initial)
  const patch = (changes: Partial<typeof initial>) => setForm((current) => ({ ...current, ...changes }))
  const fixed = form.drive === "fixe",
    cyl = form.cylindrical
  const d = readNumber(form.diameter, "diameter"),
    vs = readNumber(form.speed, "surface"),
    wheel = readNumber(form.wheel, "rpm"),
    marked = readNumber(form.marked, "surface")
  const machine = readNumber(form.machine, "rpm"),
    chosen = readNumber(fixed ? form.machine : form.chosen, "rpm")
  const wd = readNumber(cyl ? form.workD : "", "diameter"),
    wv = readNumber(cyl ? form.workV : "", "vc"),
    wr = readNumber(cyl ? form.workRpm : "", "rpm"),
    travel = readNumber(cyl ? form.traverse : "", "traverse")
  const theory = d.value && vs.value ? wheelRpm(vs.value, d.value) : null
  const workTheory = wd.value && wv.value ? spindleRpm(wv.value, wd.value) : null
  const workIssue =
    workTheory !== null && wr.value !== null && wr.value > workTheory
      ? "La rotation pièce renseignée dépasse la cible de la pièce."
      : undefined
  const speedIssue =
    vs.value !== null && marked.value !== null && vs.value > marked.value
      ? "La vitesse souhaitée dépasse le maximum marqué en m/s."
      : undefined
  const invalid = [d, vs, wheel, marked, machine, chosen, wd, wv, wr, travel].some(
    (reading) => !!reading.error
  )
  const limits: Limit[] = [
    { label: "marquage meule", rpm: wheel.value },
    { label: fixed ? "broche fixe" : "broche", rpm: machine.value },
  ]
  if (marked.value && d.value)
    limits.push({ label: "maximum périphérique marqué", rpm: Math.floor(wheelRpm(marked.value, d.value)) })
  const missing =
    !d.value || !vs.value
      ? "Mesurez le diamètre actuel et relevez la vitesse de travail recommandée en m/s."
      : !wheel.value
        ? "Relevez le maximum en tr/min sur la meule ou sur sa fiche exacte. Ne le déduisez pas de l’usure."
        : !machine.value
          ? fixed
            ? "Relevez la vitesse fixe réelle de la broche : elle ne peut pas être abaissée par le calcul."
            : "Renseignez la limite de cette broche réglable."
          : cyl && (!wd.value || !wv.value)
            ? "Complétez diamètre et vitesse de coupe de la pièce, ou désactivez la partie cylindrique."
            : cyl && !!wr.value !== !!travel.value
              ? "Pour l’avance longitudinale, indiquez à la fois la rotation réelle de la pièce et l’avance par tour."
              : undefined
  const plan = resolveRotation({
    theoretical: theory,
    limits,
    chosen: chosen.value,
    error: invalid ? "Corrigez la valeur signalée avant de retenir une vitesse." : speedIssue || workIssue,
    missing,
  })
  const surface = plan.actual && d.value ? wheelSurface(plan.actual, d.value) : null
  const traverseRate = plan.actual && wr.value && travel.value ? turningFeed(wr.value, travel.value) : null
  return (
    <Workspace
      prefix="grind"
      sheet={
        <SettingSheet
          prefix="grind"
          context={fixed ? "Rectification · broche fixe" : "Rectification · broche réglable"}
          plan={plan}
          primaryLabel={fixed ? "Vitesse fixe contrôlée" : "Rotation retenue de la meule"}
          metrics={[
            { label: "Cible périphérique", value: vs.value ? `${fmt(vs.value)} m/s` : "—" },
            { label: "Maximum marqué", value: wheel.value ? `${fmt(wheel.value)} tr/min` : "À relever" },
            {
              label: "Vitesse périphérique obtenue",
              value: surface === null ? "—" : `${fmt(surface, 2)} m/s`,
            },
            ...(cyl
              ? [
                  {
                    label: "Pièce · rotation théorique",
                    value: workTheory === null ? "—" : `${fmt(workTheory, 2)} tr/min`,
                  },
                  {
                    label: "Avance longitudinale",
                    value: traverseRate === null ? "—" : `${fmt(traverseRate, 3)} mm/min`,
                  },
                ]
              : []),
          ]}
          note="Aucune vérification numérique ne valide l’état de la meule, ses flasques ou son carter. Faites contrôler le montage avant la mise en rotation."
          onReset={() => setForm(initial)}
          onExport={() => {
            if (!plan.actual || surface === null) return
            exportCsv("fiche-rectification.csv", [
              ["Broche", fixed ? "Fixe" : "Réglable", ""],
              ["Diamètre actuel meule", d.value!, "mm"],
              ["Vitesse de travail souhaitée", vs.value!, "m/s"],
              ["Maximum marqué sur la meule", wheel.value!, "tr/min"],
              ["Maximum périphérique marqué", marked.value ?? "Non renseigné", "m/s"],
              [fixed ? "Vitesse fixe vérifiée" : "Limite de la broche", machine.value!, "tr/min"],
              ["Vitesse imposée", chosen.value ?? "", "tr/min"],
              ["Plafond effectif", plan.ceiling!, "tr/min"],
              ["Limite déterminante", plan.limiting, ""],
              ["Rotation théorique", theory!, "tr/min"],
              ["Rotation retenue", plan.actual, "tr/min"],
              ["Vitesse périphérique obtenue", surface, "m/s"],
              ...(cyl
                ? ([
                    ["Diamètre pièce", wd.value!, "mm"],
                    ["Vitesse de coupe pièce", wv.value!, "m/min"],
                    ["Rotation théorique pièce", workTheory!, "tr/min"],
                    ["Rotation réelle pièce", wr.value ?? "", "tr/min"],
                    ["Avance par tour pièce", travel.value ?? "", "mm/tr"],
                    ["Avance longitudinale", traverseRate ?? "", "mm/min"],
                  ] as CsvRow[])
                : []),
              ["Référence de sécurité", sources.wheel, ""],
              [
                "Vérification",
                "Contrôler la vitesse réelle de broche et la compatibilité physique de la meule selon la notice.",
                "",
              ],
            ])
          }}
        />
      }
      references={
        <Fold title="Sources et méthode de rectification">
          <p>
            <SourceLink href={sources.wheel}>
              OSHA · machines à meules abrasives, § 1910.215(d)(1)
            </SourceLink>{" "}
            : avant montage, contrôler que la vitesse réelle de broche ne dépasse pas celle marquée sur la
            meule. La notice du fabricant et les règles locales restent applicables.
          </p>
          <p>
            La vitesse périphérique est la circonférence parcourue à chaque tour multipliée par la rotation,
            avec conversion des millimètres en mètres et des minutes en secondes.
            {theory !== null && ` Cible théorique pour ce diamètre : ${fmt(theory, 2)} tr/min.`} L’usure ne
            relève jamais la limite en tr/min inscrite sur la meule.
          </p>
        </Fold>
      }
    >
      <Step n="01" title="Lire la fiche de la meule">
        <ReferenceLine>
          <strong>Deux unités à distinguer.</strong> Les m/s décrivent le déplacement du bord de la meule.
          Les tr/min décrivent la rotation de la broche. Un maximum marqué n’est pas une vitesse de travail
          recommandée.
        </ReferenceLine>
        <FieldGrid>
          <NumberField
            id="grind-d"
            kind="diameter"
            label="Diamètre actuel de la meule"
            unit="mm"
            value={form.diameter}
            onChange={(diameter) => patch({ diameter })}
            hint="Diamètre réel, après dressage ou usure."
          />
          <NumberField
            id="grind-vs"
            kind="surface"
            label="Vitesse de travail souhaitée"
            unit="m/s"
            value={form.speed}
            onChange={(speed) => patch({ speed })}
            issue={speedIssue}
            hint="Sur la fiche fabricant pour cette application."
          />
          <NumberField
            id="grind-wheel-max"
            kind="rpm"
            label="Maximum marqué sur la meule"
            unit="tr/min"
            value={form.wheel}
            onChange={(wheel) => patch({ wheel })}
            hint="Si le marquage est illisible et la référence inconnue, ne montez pas la meule."
          />
          <NumberField
            id="grind-marked"
            kind="surface"
            label="Maximum en m/s, si marqué"
            unit="m/s"
            value={form.marked}
            onChange={(marked) => patch({ marked })}
            hint="Recopiez aussi cette limite lorsqu’elle est indiquée."
          />
        </FieldGrid>
      </Step>
      <Step n="02" title="Contrôler la broche">
        <SelectField
          id="grind-drive"
          label="Type de broche"
          value={form.drive}
          onChange={(drive) => patch({ drive, machine: "", chosen: "" })}
        >
          <option value="fixe">Vitesse fixe · non réglable</option>
          <option value="variable">Vitesse réglable</option>
        </SelectField>
        <FieldGrid>
          <NumberField
            id="grind-machine-max"
            kind="rpm"
            label={fixed ? "Vitesse fixe vérifiée" : "Maximum de la broche"}
            unit="tr/min"
            value={form.machine}
            onChange={(machine) => patch({ machine })}
            hint={
              fixed
                ? "Recopiez la vitesse réelle vérifiée à vide, pas une vitesse souhaitée."
                : "Maximum permis par le fabricant de la machine."
            }
          />
          {!fixed && (
            <NumberField
              id="grind-chosen"
              kind="rpm"
              label="Vitesse imposée (facultatif)"
              unit="tr/min"
              value={form.chosen}
              onChange={(chosen) => patch({ chosen })}
              hint="Si la machine a des paliers, indiquez celui réellement disponible."
            />
          )}
        </FieldGrid>
      </Step>
      <div>
        <label className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
          <input
            id="grind-cyl"
            type="checkbox"
            className="size-4 accent-ink"
            checked={cyl}
            onChange={(e) => patch({ cylindrical: e.target.checked })}
          />
          Ajouter la rotation de la pièce (cylindrique)
        </label>
        {cyl && (
          <div className="mt-3 flex flex-col gap-3">
            <Note>
              Ces valeurs concernent la pièce, pas la meule. Vérifiez séparément son serrage et ses limites.
              L’avance longitudinale n’est donnée que pour la rotation pièce réellement réglée.
            </Note>
            <FieldGrid>
              <NumberField
                id="grind-work-d"
                kind="diameter"
                label="Diamètre de la pièce"
                unit="mm"
                value={form.workD}
                onChange={(workD) => patch({ workD })}
              />
              <NumberField
                id="grind-work-v"
                kind="vc"
                label="Vitesse de coupe de la pièce"
                unit="m/min"
                value={form.workV}
                onChange={(workV) => patch({ workV })}
              />
              <NumberField
                id="grind-work-rpm"
                kind="rpm"
                label="Rotation réelle pièce (facultatif)"
                unit="tr/min"
                value={form.workRpm}
                onChange={(workRpm) => patch({ workRpm })}
                issue={workIssue}
              />
              <NumberField
                id="grind-traverse"
                kind="traverse"
                label="Avance longitudinale par tour"
                unit="mm/tr pièce"
                value={form.traverse}
                onChange={(traverse) => patch({ traverse })}
              />
            </FieldGrid>
          </div>
        )}
      </div>
    </Workspace>
  )
}
