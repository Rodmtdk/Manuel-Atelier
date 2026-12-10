export const CONVENTIONAL_LATHE_CAP = 1200

export const formats = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 6 })

// These are the supported input domains, not operating ratings for any machine.
const domains = {
  diameter: [0.001, 10000],
  fitDiameter: [0.001, 500],
  stockLength: [0.001, 100000],
  density: [1, 30000],
  count: [1, 100000],
  length: [0.001, 10000],
  vc: [0.001, 5000],
  rpm: [1, 200000],
  teeth: [1, 200],
  starts: [1, 32],
  feed: [0.0001, 10],
  chip: [0.0001, 5],
  pitch: [0.001, 100],
  surface: [0.001, 250],
  traverse: [0.001, 1000],
} as const
export type Quantity = keyof typeof domains
export type Reading = { value: number | null; error?: string }
export const isIntegerQuantity = (quantity: Quantity) => ["rpm", "teeth", "starts", "count"].includes(quantity)

export function readNumber(raw: string, quantity: Quantity): Reading {
  const text = raw.trim()
  if (!text) return { value: null }
  const grouped = /^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[.,]\d+)?$/.test(text)
  const decimal = (grouped ? text.replace(/[ \u00a0\u202f]/g, "") : text).replace(",", ".")
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(decimal))
    return {
      value: null,
      error: "Saisissez un nombre positif, sans unité. La virgule et le point sont acceptés.",
    }
  const n = Number(decimal)
  if (isIntegerQuantity(quantity) && !Number.isInteger(n))
    return { value: null, error: "Une valeur entière est nécessaire." }
  const [min, max] = domains[quantity]
  if (!Number.isFinite(n) || n < min || n > max)
    return { value: null, error: `Domaine de saisie : de ${formats.format(min)} à ${formats.format(max)}.` }
  return { value: n }
}

export function readSteps(text: string): { values: number[]; error?: string } {
  if (!text.trim()) return { values: [] }
  const parts = text.trim().split(/[;\n]/)
  const values = parts.map((part) => readNumber(part, "rpm").value)
  if (values.some((v) => v === null))
    return {
      values: [],
      error:
        "Recopiez des vitesses entières, séparées par un point-virgule. Exemple de format : 160 ; 315 ; 630.",
    }
  return { values: Array.from(new Set(values as number[])).sort((a, b) => a - b) }
}

export type Machine = {
  type: "conventionnel" | "cnc"
  drive: "paliers" | "continu"
  max: string
  mounting: string
  steps: string
  min: string
  chosen: string
}
export function newMachine(type: Machine["type"] = "conventionnel"): Machine {
  return {
    type,
    drive: type === "conventionnel" ? "paliers" : "continu",
    max: "",
    mounting: "",
    steps: "",
    min: "",
    chosen: "",
  }
}
export type Limit = { label: string; rpm: number | null }
export type RotationPlan = {
  status: "incomplete" | "blocked" | "complete"
  message: string
  theoretical: number | null
  target: number | null
  actual: number | null
  ceiling: number | null
  limiting: string
  capped: boolean
}

type RotationInputs = {
  theoretical: number | null
  limits: Limit[]
  steps?: number[]
  chosen?: number | null
  minimum?: number | null
  error?: string
  missing?: string
}

export function resolveRotation({
  theoretical,
  limits,
  steps,
  chosen,
  minimum,
  error,
  missing,
}: RotationInputs): RotationPlan {
  const known = limits.flatMap((l) => (l.rpm === null ? [] : [l.rpm]))
  const ceiling = known.length ? Math.min(...known) : null
  const limiting = limits
    .filter((l) => l.rpm !== null && l.rpm === ceiling)
    .map((l) => l.label)
    .join(" et ")
  const validTheory =
    theoretical !== null && Number.isFinite(theoretical) && theoretical > 0 ? theoretical : null
  const target = validTheory !== null ? Math.floor(Math.min(validTheory, ceiling ?? Infinity)) : null
  const base = {
    theoretical: validTheory,
    ceiling,
    limiting,
    target,
    actual: null,
    capped: validTheory !== null && ceiling !== null && validTheory > ceiling,
  }
  const blocked = (message: string): RotationPlan => ({ ...base, target: null, status: "blocked", message })
  const incomplete = (message: string): RotationPlan => ({ ...base, status: "incomplete", message })
  if (error) return blocked(error)
  if (
    known.some((n) => !Number.isSafeInteger(n) || n < 1) ||
    (theoretical !== null && validTheory === null)
  )
    return blocked("Les valeurs ne permettent pas de calculer une rotation exploitable.")
  if (minimum != null && (!Number.isSafeInteger(minimum) || minimum < 1))
    return blocked("Vérifiez le minimum de broche.")
  if (chosen != null && (!Number.isSafeInteger(chosen) || chosen < 1))
    return blocked("La vitesse réglée doit être un nombre entier positif.")
  if (chosen != null && ceiling !== null && chosen > ceiling)
    return blocked(
      `La vitesse indiquée dépasse le plafond de ${formats.format(ceiling)} tr/min (${limiting}). Ne retenez pas ce réglage.`
    )
  if (chosen != null && validTheory !== null && chosen > validTheory)
    return blocked("La vitesse indiquée dépasse la cible de coupe. Ce réglage n’est pas retenu.")
  if (minimum != null && ceiling !== null && minimum > ceiling)
    return blocked("Le minimum de broche dépasse le plafond du montage. Aucun réglage compatible.")
  if (target !== null && target < (minimum ?? 1))
    return blocked("La cible est inférieure au minimum de broche. Aucun réglage compatible.")
  if (missing) return incomplete(missing)
  if (target === null)
    return incomplete("Renseignez le diamètre et la vitesse de coupe pour obtenir une première estimation.")
  if (limits.some((l) => l.rpm === null) || ceiling === null)
    return incomplete("Relevez les limites du poste. Sans elles, cette valeur reste une simulation.")
  if (steps && !steps.length)
    return incomplete(
      "Recopiez au moins un palier de la plaque des vitesses pour obtenir un réglage disponible."
    )
  if (steps?.some((n) => !Number.isSafeInteger(n) || n < 1)) return blocked("Un palier n’est pas valide.")
  const compatible = steps?.filter((n) => n <= target && n >= (minimum ?? 1))
  if (compatible && !compatible.length)
    return blocked("Aucun des paliers saisis ne convient. Ne prenez pas le palier supérieur.")
  const actual = compatible ? Math.max(...compatible) : (chosen ?? target)
  if (actual < (minimum ?? 1) || actual > target)
    return blocked("La rotation indiquée est hors de la plage utilisable.")
  const message = compatible
    ? "Plus grand palier saisi qui ne dépasse ni la cible ni les limites."
    : chosen != null
      ? "La vitesse indiquée respecte les limites numériques renseignées."
      : "Cible arrondie à l’entier inférieur, dans les limites renseignées."
  return { ...base, actual, status: "complete", message }
}

export function machineRotation(
  process: "turn" | "mill",
  machine: Machine,
  theoretical: number | null,
  error?: string,
  missing?: string
) {
  const max = readNumber(machine.max, "rpm"),
    mounting = readNumber(machine.mounting, "rpm")
  const stepped = machine.drive === "paliers"
  const steps = readSteps(stepped ? machine.steps : "")
  const chosen = readNumber(stepped ? "" : machine.chosen, "rpm"),
    min = readNumber(stepped ? "" : machine.min, "rpm")
  const limits: Limit[] = [
    { label: "broche", rpm: max.value },
    { label: "montage", rpm: mounting.value },
  ]
  if (process === "turn" && machine.type === "conventionnel")
    limits.push({ label: "règle d’atelier", rpm: CONVENTIONAL_LATHE_CAP })
  return resolveRotation({
    theoretical,
    limits,
    steps: stepped ? steps.values : undefined,
    chosen: chosen.value,
    minimum: min.value,
    error:
      error ||
      (max.error || mounting.error || min.error || chosen.error
        ? "Corrigez la valeur signalée dans les limites du poste."
        : steps.error),
    missing,
  })
}

export function spindleRpm(vc: number, diameter: number) {
  return (1000 * vc) / (Math.PI * diameter)
}
export function cuttingSpeed(rpm: number, diameter: number) {
  return (Math.PI * diameter * rpm) / 1000
}
export function turningFeed(rpm: number, perRevolution: number) {
  return rpm * perRevolution
}
export function threadLead(pitch: number, starts: number) {
  return pitch * starts
}
export function millingFeed(rpm: number, teeth: number, perTooth: number) {
  return rpm * teeth * perTooth
}
export function millingRemoval(axial: number, radial: number, feedPerMinute: number) {
  return (axial * radial * feedPerMinute) / 1000
}
export function wheelRpm(speedMs: number, diameterMm: number) {
  return (60000 * speedMs) / (Math.PI * diameterMm)
}
export function wheelSurface(rpm: number, diameterMm: number) {
  return (Math.PI * diameterMm * rpm) / 60000
}
