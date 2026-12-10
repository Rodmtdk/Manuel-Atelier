export const sources = {
  turning: "https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_turning_formula",
  milling: "https://www.mmc-carbide.com/en_jp/technical_information/formula/tec_milling_formula",
  chuck:
    "https://www.haascnc.com/service/online-operator-s-manuals/lathe-operator-s-manual/lathe---safety.html",
  lathe: "https://www.knuth.com/fr/basic-170-super-300815",
  yg: "https://www.yg-1.pl/images/katalogi/YE-SA26_SMAXXMILLS_SPREAD.pdf",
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
export type Pass = "finition" | "ebauche"
export const turnColumns = [
  "HSS · finition",
  "HSS · ébauche",
  "Carbure · finition",
  "Carbure · ébauche",
  "HSS · filet",
  "Carbure · filet",
]
export const turnFeedRanges = [
  [0.05, 0.1],
  [0.1, 0.2],
  [0.05, 0.2],
  [0.2, 0.3],
] as const

// Transcription du tableau d’atelier fourni ; une case illisible reste sans valeur.
export const turningRows: { material: string; values: (number | null)[] }[] = [
  { material: "Acier non allié", values: [50, 40, 250, 200, 35, 120] },
  { material: "Acier faiblement allié", values: [30, 20, 150, 130, 20, 80] },
  { material: "Acier fortement allié", values: [20, 15, 120, 100, 15, 60] },
  { material: "Acier moulé faiblement allié", values: [30, 20, 150, 120, 20, 75] },
  { material: "Acier inoxydable", values: [null, 20, 150, 130, 20, 90] },
  { material: "Fonte lamellaire (EN-GJL)", values: [null, 30, 80, 60, 20, 30] },
  { material: "Fonte malléable (EN-GJM)", values: [30, 25, 100, 80, 15, 40] },
  { material: "Fonte sphéroïdale (EN-GJS)", values: [55, 45, 90, 70, 25, 40] },
  { material: "Aluminium tendre sans silicium", values: [250, 200, 550, 400, 150, 230] },
  { material: "Aluminium dur, peu ou pas de silicium", values: [120, 80, 250, 200, 90, 110] },
  { material: "Aluminium à plus de 12 % de silicium", values: [80, 40, 120, 100, 45, 60] },
]
export function turningReference(row: number, tool: Tool, pass: Pass, op: Operation) {
  const column =
    op === "filetage" ? (tool === "hss" ? 4 : 5) : (tool === "hss" ? 0 : 2) + (pass === "ebauche" ? 1 : 0)
  const base = turningRows[row]?.values[column] ?? null
  const half = op === "interieur" || op === "tronconnage"
  const vc = base === null ? null : base / (half ? 2 : 1)
  const range = vc !== null && op === "exterieur" ? turnFeedRanges[column] : undefined
  return { column, base, vc, half, range }
}

// YG-1 YE-SA26 Europe, p. 6: GML11, 4 teeth. No interpolation between catalog diameters.
export const ygGroups = {
  p14: "Acier non allié · VDI 1 à 4",
  p5: "Acier non allié · VDI 5",
  p67: "Acier faiblement allié · VDI 6 à 7",
  p89: "Acier faiblement allié · VDI 8 à 9",
} as const
export type YgGroup = keyof typeof ygGroups
const ygCatalog = [
  { d: 4, vc: 152, reduced: 107, fz: 0.01 },
  { d: 5, vc: 152, reduced: 107, fz: 0.014 },
  { d: 6, vc: 152, reduced: 107, fz: 0.021 },
  { d: 8, vc: 152, reduced: 107, fz: 0.035 },
  { d: 10, vc: 168, reduced: 117, fz: 0.049 },
  { d: 12, vc: 168, reduced: 117, fz: 0.061 },
  { d: 16, vc: 168, reduced: 117, fz: 0.069 },
  { d: 20, vc: 168, reduced: 117, fz: 0.085 },
] as const
export const ygDiameters = ygCatalog.map((r) => r.d)
export function ygReference(diameter: number, group: YgGroup, slot: boolean) {
  const row = ygCatalog.find((r) => r.d === diameter)
  if (!row || !Object.hasOwn(ygGroups, group)) return null
  return {
    d: row.d,
    z: 4,
    vc: group === "p5" || group === "p89" ? row.reduced : row.vc,
    fz: row.fz,
    ae: row.d * (slot ? 1 : 0.5),
    ap: row.d * (slot ? 0.8 : 1),
  }
}

// LBCC's worked example: 3/8 in, 90 ft/min, 0.002 in/tooth. Use the exact metric formula, not the approximate imperial factor 4.
export const hssExample = { d: 9.525, z: 2, vc: 27.432, fz: 0.0508 } as const
