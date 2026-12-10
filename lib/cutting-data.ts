export const sources = {
  turning: "https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula",
  milling: "https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_milling_formula",
  chuck:
    "https://www.haascnc.com/service/online-operator-s-manuals/lathe-operator-s-manual/lathe---safety.html",
  lathe: "https://www.knuth.com/fr/basic-170-super-300815",
  turningChart: "/documents/tableau-tournage-atelier.jpg",
  hss: "https://openoregon.pressbooks.pub/manufacturingprocesses45/chapter/unit-two-cutting-speed/",
  wheel: "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.215#1910.215(d)(1)",
} as const

export const operations = {
  exterieur: "Tournage extérieur",
  interieur: "Tournage intérieur",
  tronconnage: "Tronçonnage",
  filetage: "Filetage métrique",
} as const
export type Operation = keyof typeof operations
export type Tool = "hss" | "carbure"
export const turnColumns = [
  { tool: "hss", band: "basse", range: [0.05, 0.1] },
  { tool: "hss", band: "haute", range: [0.1, 0.2] },
  { tool: "carbure", band: "basse", range: [0.05, 0.2] },
  { tool: "carbure", band: "haute", range: [0.2, 0.3] },
  { tool: "hss", band: null, range: null },
  { tool: "carbure", band: null, range: null },
] as const
export type FeedBand = Exclude<(typeof turnColumns)[number]["band"], null>

type TurningRow = {
  iso: "P" | "M" | "K" | "K-N"
  material: string
  values: readonly [number, number, number, number, number, number]
}

// Les quatre premières colonnes sont des plages d’avance, pas des types de passe.
export const turningRows: readonly TurningRow[] = [
  { iso: "P", material: "Acier non allié", values: [50, 40, 250, 200, 35, 120] },
  { iso: "P", material: "Acier faiblement allié", values: [30, 20, 150, 130, 20, 80] },
  { iso: "P", material: "Acier fortement allié", values: [20, 15, 120, 100, 15, 60] },
  { iso: "P", material: "Acier moulé faiblement allié", values: [30, 20, 150, 120, 20, 75] },
  { iso: "M", material: "Acier inoxydable", values: [25, 20, 150, 130, 20, 90] },
  { iso: "K", material: "Fonte lamellaire (EN-GJL)", values: [40, 30, 80, 60, 20, 30] },
  { iso: "K", material: "Fonte EN-GJM", values: [30, 25, 100, 80, 15, 40] },
  { iso: "K", material: "Fonte sphéroïdale (EN-GJS)", values: [55, 45, 90, 70, 25, 40] },
  { iso: "K-N", material: "Aluminium tendre sans silicium (AW 2030)", values: [250, 200, 550, 400, 150, 230] },
  { iso: "K-N", material: "Aluminium dur, sans silicium ou à teneur moyenne (AW 2017, AW 6060)", values: [120, 80, 250, 200, 90, 110] },
  { iso: "K-N", material: "Aluminium à plus de 12 % de silicium", values: [80, 40, 120, 100, 45, 60] },
]

export function turningReference(row: number, tool: Tool, band: FeedBand, op: Operation) {
  const column = turnColumns.findIndex((c) => c.tool === tool && c.band === (op === "filetage" ? null : band))
  const base = turningRows[row]?.values[column] ?? null
  const half = op === "interieur" || op === "tronconnage"
  const vc = base === null ? null : half ? base / 2 : base
  const range = base !== null && op === "exterieur" ? turnColumns[column]?.range ?? undefined : undefined
  return { column, base, vc, half, range }
}

// LBCC's worked example: 3/8 in, 90 ft/min, 0.002 in/tooth. Use the exact metric formula, not the approximate imperial factor 4.
export const hssExample = { d: 9.525, z: 2, vc: 27.432, fz: 0.0508 } as const
