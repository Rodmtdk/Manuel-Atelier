import {
  FieldGrid,
  Fold,
  Note,
  NumberField,
  SelectField,
  Step,
  type CsvRow,
} from "@/components/calculator-ui"
import {
  CONVENTIONAL_LATHE_CAP,
  formats,
  newMachine,
  readSteps,
  type Machine,
  type RotationPlan,
} from "@/lib/machining"

export function MachineChoice({
  prefix,
  value,
  onChange,
}: {
  prefix: string
  value: Machine
  onChange: (v: Machine) => void
}) {
  const lathe = prefix === "turn"
  return (
    <SelectField
      id={`${prefix}-machine`}
      label="Machine"
      value={value.type}
      onChange={(type) => onChange(newMachine(type as Machine["type"]))}
    >
      <option value="conventionnel">{lathe ? "Tour conventionnel" : "Fraiseuse conventionnelle"}</option>
      <option value="cnc">{lathe ? "Tour CNC" : "Fraiseuse CNC"}</option>
    </SelectField>
  )
}

export function MachineLimits({
  prefix,
  value,
  onChange,
  threading = false,
}: {
  prefix: "turn" | "mill"
  value: Machine
  onChange: (v: Machine) => void
  threading?: boolean
}) {
  const set = (key: keyof Machine, raw: string) => onChange({ ...value, [key]: raw })
  const steps = readSteps(value.steps),
    stepped = value.drive === "paliers"
  const isLathe = prefix === "turn"
  return (
    <Step
      n="02"
      title="Vérifier le poste"
      hint="Recopiez les limites réelles. Si une valeur est inconnue, demandez au responsable : une simulation ne suffit pas pour usiner."
    >
      {isLathe && value.type === "conventionnel" && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 rounded-md bg-secondary px-3 py-2 text-sm text-secondary-foreground">
          <span>Plafond de cet atelier</span>
          <strong className="font-mono">{formats.format(CONVENTIONAL_LATHE_CAP)} tr/min</strong>
        </div>
      )}
      <FieldGrid>
        <NumberField
          id={`${prefix}-max`}
          label="Maximum de la broche"
          kind="rpm"
          unit="tr/min"
          value={value.max}
          onChange={(v) => set("max", v)}
          hint="Sur la plaque ou la notice de cette machine."
        />
        <NumberField
          id={`${prefix}-mount`}
          label={threading ? "Maximum validé pour ce filetage" : "Maximum du montage"}
          kind="rpm"
          unit="tr/min"
          value={value.mounting}
          onChange={(v) => set("mounting", v)}
          hint={
            threading
              ? "Limite du serrage et de l’opération, compte tenu du dégagement et de l’arrêt."
              : isLathe
                ? "La plus basse limite validée pour le mandrin, les mors, la pièce et son serrage."
                : "La plus basse limite validée pour la fraise, le porte-outil et le montage."
          }
        />
      </FieldGrid>
      <SelectField
        id={`${prefix}-drive`}
        label="Comment se règle la broche ?"
        value={value.drive}
        onChange={(drive) =>
          onChange({ ...value, drive: drive as Machine["drive"], steps: "", min: "", chosen: "" })
        }
      >
        <option value="paliers">Vitesses fixes sur une plaque</option>
        <option value="continu">Vitesse réglable en continu</option>
      </SelectField>
      {stepped ? (
        <div>
          <label className="mb-1.5 block text-sm font-semibold" htmlFor={`${prefix}-steps`}>
            Vitesses disponibles (tr/min)
          </label>
          <input
            id={`${prefix}-steps`}
            type="text"
            maxLength={512}
            value={value.steps}
            onChange={(e) => set("steps", e.target.value)}
            placeholder="Ex. : 160 ; 315 ; 630"
            aria-invalid={!!steps.error}
            aria-describedby={`${prefix}-steps-help`}
            className="min-h-11 w-full rounded-md border border-border bg-card px-3 font-mono text-base text-card-foreground"
          />
          <p
            id={`${prefix}-steps-help`}
            className={`mt-1.5 text-sm leading-relaxed ${steps.error ? "text-accent" : "text-muted-foreground"}`}
          >
            {steps.error ??
              "Un seul palier suffit, ou séparez les vitesses de votre plaque par un point-virgule. Aucun palier n’est inventé."}
          </p>
        </div>
      ) : (
        <Fold title="Minimum de broche et vitesse imposée">
          <FieldGrid>
            <NumberField
              id={`${prefix}-min`}
              kind="rpm"
              label="Minimum, si indiqué"
              unit="tr/min"
              value={value.min}
              onChange={(v) => set("min", v)}
            />
            <NumberField
              id={`${prefix}-chosen`}
              kind="rpm"
              label="Rotation imposée, si connue"
              unit="tr/min"
              value={value.chosen}
              onChange={(v) => set("chosen", v)}
            />
          </FieldGrid>
          <Note>
            Une vitesse imposée incompatible est refusée, pas abaissée en silence. Vérifiez la plage
            réellement accessible au variateur.
          </Note>
        </Fold>
      )}
    </Step>
  )
}

export function machineCsv(prefix: "turn" | "mill", m: Machine, plan: RotationPlan): CsvRow[] {
  return [
    ["Machine", m.type === "cnc" ? "CNC" : "Conventionnelle", ""],
    ["Transmission", m.drive === "paliers" ? "Paliers" : "Continue", ""],
    ...(prefix === "turn" && m.type === "conventionnel"
      ? [["Règle de cet atelier", CONVENTIONAL_LATHE_CAP, "tr/min"] as CsvRow]
      : []),
    ["Maximum de la broche", m.max, "tr/min"],
    ["Maximum du montage et de l’opération", m.mounting, "tr/min"],
    ...(m.drive === "paliers"
      ? [["Paliers renseignés", m.steps, "tr/min"] as CsvRow]
      : ([
          ["Minimum déclaré", m.min, "tr/min"],
          ["Rotation imposée", m.chosen, "tr/min"],
        ] as CsvRow[])),
    ["Plafond effectif", plan.ceiling ?? "", "tr/min"],
    ["Limite déterminante", plan.limiting, ""],
    ["Rotation théorique", plan.theoretical ?? "", "tr/min"],
    ["Rotation retenue", plan.actual ?? "", "tr/min"],
  ]
}
