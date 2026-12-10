export const barMaterials = [
  { id: "acier", label: "Acier", density: 7850 },
  { id: "inox", label: "Inox 304", density: 7900 },
  { id: "aluminium", label: "Aluminium 6061", density: 2700 },
  { id: "laiton", label: "Laiton 60/40", density: 8520 },
  { id: "cuivre", label: "Cuivre", density: 8940 },
  { id: "bronze", label: "Bronze phosphoreux", density: 8900 },
  { id: "fonte", label: "Fonte grise", density: 7200 },
  { id: "titane", label: "Titane non allié", density: 4500 },
] as const

export const barShapes = {
  rond: { label: "Rond plein", first: "Diamètre", second: null, wall: false },
  carre: { label: "Carré plein", first: "Côté", second: null, wall: false },
  plat: { label: "Plat / rectangle plein", first: "Largeur", second: "Épaisseur du plat", wall: false },
  hexagone: { label: "Hexagone plein", first: "Largeur sur plats", second: null, wall: false },
  tube: { label: "Tube rond", first: "Diamètre extérieur", second: "Diamètre intérieur", wall: false },
  tubeCarre: { label: "Tube carré", first: "Côté extérieur", second: null, wall: true },
  tubeRectangle: { label: "Tube rectangulaire", first: "Largeur extérieure", second: "Hauteur extérieure", wall: true },
} as const
export type BarShape = keyof typeof barShapes

type Dimension = number | null
type SectionResult = { area: number | null; issue?: { field: "second" | "wall"; message: string } }
function positive(n: Dimension): n is number { return n !== null && Number.isFinite(n) && n > 0 }

export function barSection(shape: BarShape, a: Dimension, b: Dimension = null, wall: Dimension = null): SectionResult {
  if (!positive(a)) return { area: null }
  switch (shape) {
    case "rond": return { area: Math.PI * a ** 2 / 4 }
    case "carre": return { area: a ** 2 }
    case "plat": return { area: positive(b) ? a * b : null }
    case "hexagone": return { area: Math.sqrt(3) * a ** 2 / 2 }
    case "tube":
      if (!positive(b)) return { area: null }
      return b < a ? { area: Math.PI * (a - b) * (a + b) / 4 } : {
        area: null, issue: { field: "second", message: "Le diamètre intérieur doit être inférieur au diamètre extérieur." },
      }
    case "tubeCarre": case "tubeRectangle": {
      const h = shape === "tubeCarre" ? a : b
      if (!positive(h) || !positive(wall)) return { area: null }
      return 2 * wall < Math.min(a, h) ? { area: 2 * wall * (a + h - 2 * wall) } : {
        area: null, issue: { field: "wall", message: "Deux parois doivent tenir dans la plus petite dimension, en laissant un vide." },
      }
    }
    default: return { area: null }
  }
}

export function barMass(areaMm2: Dimension, lengthMm: Dimension, densityKgM3: Dimension, count: Dimension) {
  if (!positive(areaMm2) || !positive(lengthMm) || !positive(densityKgM3) || !positive(count) || !Number.isSafeInteger(count)) return null
  const kgPerMetre = areaMm2 * densityKgM3 / 1e6
  const kgPerBar = kgPerMetre * lengthMm / 1000
  const totalKg = kgPerBar * count
  if (!Number.isFinite(totalKg)) return null
  return { kgPerMetre, kgPerBar, totalKg }
}
