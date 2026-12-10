export const boltGrades = ["8.8", "10.9", "12.9"] as const
export const frictionCoefficients = ["0.10", "0.12", "0.14"] as const
export const torqueSource = "https://assets.eu.ctfassets.net/0vp0u5uh75zd/3S40LEUM235Qk3rJk2phR1/1869233aa6198116ce14d94e7624be2f/F052_F066_Fastening_FR_12_2024.pdf"
type ByGrade = readonly [number, number, number]

// Bossard F.053–F.055: MA,max (N·m), columns 8.8 / 10.9 / 12.9. M3 is converted from N·cm.
function bolt(diameter: number, pitch: number, mu10: ByGrade, mu12: ByGrade, mu14: ByGrade, fine = false) {
  return { id: `${diameter}x${pitch}`, diameter, pitch, fine, values: { "0.10": mu10, "0.12": mu12, "0.14": mu14 } }
}
export const bolts = [
  bolt(3, 0.5, [1.12, 1.58, 1.90], [1.27, 1.79, 2.14], [1.41, 1.98, 2.37]),
  bolt(4, 0.7, [2.6, 3.9, 4.5], [3.0, 4.6, 5.1], [3.3, 4.8, 5.6]),
  bolt(5, 0.8, [5.2, 7.6, 8.9], [5.9, 8.6, 10.0], [6.5, 9.5, 11.2]),
  bolt(6, 1, [9.0, 13.2, 15.4], [10.1, 14.9, 17.4], [11.3, 16.5, 19.3]),
  bolt(8, 1.25, [21.6, 31.8, 37.2], [24.6, 36.1, 42.2], [27.3, 40.1, 46.9]),
  bolt(10, 1.5, [43, 63, 73], [48, 71, 83], [54, 79, 93]),
  bolt(12, 1.75, [73, 108, 126], [84, 123, 144], [93, 137, 160]),
  bolt(14, 2, [117, 172, 201], [133, 195, 229], [148, 218, 255]),
  bolt(16, 2, [180, 264, 309], [206, 302, 354], [230, 338, 395]),
  bolt(18, 2.5, [259, 369, 432], [295, 421, 492], [329, 469, 549]),
  bolt(20, 2.5, [363, 517, 605], [415, 592, 692], [464, 661, 773]),
  bolt(22, 2.5, [495, 704, 824], [567, 807, 945], [634, 904, 1057]),
  bolt(24, 3, [625, 890, 1041], [714, 1017, 1190], [798, 1136, 1329]),
  bolt(27, 3, [915, 1304, 1526], [1050, 1496, 1750], [1176, 1674, 1959]),
  bolt(30, 3.5, [1246, 1775, 2077], [1428, 2033, 2380], [1597, 2274, 2662]),
  bolt(8, 1, [22.8, 33.5, 39.2], [26.1, 38.3, 44.9], [29.2, 42.8, 50.1], true),
  bolt(10, 1.25, [44, 65, 76], [51, 75, 87], [57, 83, 98], true),
  bolt(12, 1.25, [79, 116, 135], [90, 133, 155], [101, 149, 174], true),
  bolt(14, 1.5, [124, 182, 213], [142, 209, 244], [159, 234, 274], true),
  bolt(16, 1.5, [189, 278, 325], [218, 320, 374], [244, 359, 420], true),
  bolt(18, 1.5, [283, 403, 472], [327, 465, 544], [368, 523, 613], true),
  bolt(20, 1.5, [392, 558, 653], [454, 646, 756], [511, 728, 852], true),
  bolt(22, 1.5, [529, 754, 882], [613, 873, 1022], [692, 985, 1153], true),
  bolt(24, 2, [666, 949, 1110], [769, 1095, 1282], [865, 1232, 1442], true),
]

export function torqueFor(id: string, grade: string, coefficient: string): number | null {
  const row = bolts.find((entry) => entry.id === id)
  const column = boltGrades.findIndex((entry) => entry === grade)
  const friction = frictionCoefficients.find((entry) => entry === coefficient)
  if (!row || column < 0 || !friction) return null
  return row.values[friction][column]
}
