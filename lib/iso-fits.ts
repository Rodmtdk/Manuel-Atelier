// ISO 286-2: upper bounds in mm are inclusive; tabulated widths and deviations are in µm.
const mainBounds = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500] as const
const widths = {
  5: [4, 5, 6, 8, 9, 11, 13, 15, 18, 20, 23, 25, 27],
  6: [6, 8, 9, 11, 13, 16, 19, 22, 25, 29, 32, 36, 40],
  7: [10, 12, 15, 18, 21, 25, 30, 35, 40, 46, 52, 57, 63],
  8: [14, 18, 22, 27, 33, 39, 46, 54, 63, 72, 81, 89, 97],
  9: [25, 30, 36, 43, 52, 62, 74, 87, 100, 115, 130, 140, 155],
  10: [40, 48, 58, 70, 84, 100, 120, 140, 160, 185, 210, 230, 250],
  11: [60, 75, 90, 110, 130, 160, 190, 220, 250, 290, 320, 360, 400],
  12: [100, 120, 150, 180, 210, 250, 300, 350, 400, 460, 520, 570, 630],
  13: [140, 180, 220, 270, 330, 390, 460, 540, 630, 720, 810, 890, 970],
} as const

type Grade = keyof typeof widths
const hGrades = [5, 6, 7, 8, 9, 10, 11, 12, 13] as const
const symmetricGrades = [5, 6, 7, 9, 11] as const
const positions = {
  H: hGrades, JS: symmetricGrades, D: [8, 9], E: [7, 8, 9], F: [7, 8], G: [6, 7],
  h: hGrades, a: [11], c: [11], d: [9, 10, 11], e: [7, 8, 9], f: [6, 7, 8],
  g: [5, 6, 7], j: [6], js: symmetricGrades, k: [5, 6], m: [5, 6], n: [6], p: [6],
} as const satisfies Record<string, readonly Grade[]>

type Position = keyof typeof positions
export const fitClasses = (Object.keys(positions) as Position[]).flatMap((position) =>
  positions[position].map((grade) => ({ name: `${position}${grade}`, position, grade, hole: position === position.toUpperCase() })),
)
const fitsByName = new Map(fitClasses.map((fit) => [fit.name, fit]))

const shaftUpper = {
  d: [-20, -30, -40, -50, -65, -80, -100, -120, -145, -170, -190, -210, -230],
  e: [-14, -20, -25, -32, -40, -50, -60, -72, -85, -100, -110, -125, -135],
  f: [-6, -10, -13, -16, -20, -25, -30, -36, -43, -50, -56, -62, -68],
  g: [-2, -4, -5, -6, -7, -9, -10, -12, -14, -15, -17, -18, -20],
} as const
const shaftLower = {
  j: [-2, -2, -2, -3, -4, -5, -7, -9, -11, -13, -16, -18, -20],
  k: [0, 1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 4, 5],
  m: [2, 4, 6, 7, 8, 9, 11, 13, 15, 17, 20, 21, 23],
  n: [4, 8, 10, 12, 15, 17, 20, 23, 27, 31, 34, 37, 40],
  p: [6, 12, 15, 18, 22, 26, 32, 37, 43, 50, 56, 62, 68],
} as const

// a and c change fundamental deviation within several main IT bands.
const fineBounds = [3, 6, 10, 18, 30, 40, 50, 65, 80, 100, 120, 140, 160, 180, 200, 225, 250, 280, 315, 355, 400, 450, 500] as const
const fineUpper = {
  a: [-270, -270, -280, -290, -300, -310, -320, -340, -360, -380, -410, -460, -520, -580, -660, -740, -820, -920, -1050, -1200, -1350, -1500, -1650],
  c: [-60, -70, -80, -95, -110, -120, -130, -140, -150, -170, -180, -200, -210, -230, -240, -260, -280, -300, -330, -360, -400, -440, -480],
} as const

export function fitLimits(nominal: number | null, designation: string) {
  const fit = fitsByName.get(designation)
  if (!fit || nominal === null || !Number.isFinite(nominal) || nominal <= 0 || nominal > 500) return null
  const band = mainBounds.findIndex((end) => nominal <= end)
  const { position, grade } = fit
  const width = widths[grade][band]
  let from: number = mainBounds[band - 1] ?? 0
  let to: number = mainBounds[band]
  let lower: number
  switch (position) {
    case "H": lower = 0; break
    case "h": lower = -width; break
    case "JS": case "js": lower = -width / 2; break
    case "a": case "c": {
      const i = fineBounds.findIndex((end) => nominal <= end)
      from = fineBounds[i - 1] ?? 0
      to = fineBounds[i]
      lower = fineUpper[position][i] - width
      break
    }
    case "D": case "E": case "F": case "G":
      lower = -shaftUpper[position.toLowerCase() as keyof typeof shaftUpper][band]; break
    case "d": case "e": case "f": case "g": lower = shaftUpper[position][band] - width; break
    case "j": case "k": case "m": case "n": case "p": lower = shaftLower[position][band]; break
  }
  const upper = lower + width
  const minimum = (nominal * 1000 + lower) / 1000
  if (minimum <= 0) return null
  return { minimum, maximum: (nominal * 1000 + upper) / 1000, lower, upper, width, from, to, hole: fit.hole }
}
