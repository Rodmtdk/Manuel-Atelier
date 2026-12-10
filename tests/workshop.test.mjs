import test from "node:test"
import assert from "node:assert/strict"
import { readNumber } from "../lib/machining.ts"
import { fitClasses, fitLimits } from "../lib/iso-fits.ts"
import { metricThreads, threadLimits, threadsForSize } from "../lib/metric-threads.ts"
import { boltGrades, bolts, frictionCoefficients, torqueFor } from "../lib/bolt-torque.ts"
import { barMaterials, barMass, barSection } from "../lib/bar-mass.ts"

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-9, `${actual} ≠ ${expected}`)

test("Ø 11,22 H7 : 11,220 / 11,238 / 11,229 ; h7 reste une zone d’arbre", () => {
  for (const raw of ["11.22", "11,22"]) {
    const size = readNumber(raw, "fitDiameter").value
    for (const [name, min, max, mean] of [["H7", 11.220, 11.238, 11.229], ["h7", 11.202, 11.220, 11.211]]) {
      const r = fitLimits(size, name)
      assert.deepEqual([r.from, r.to, r.width], [10, 18, 18])
      close(r.minimum, min); close(r.maximum, max); close((r.maximum + r.minimum) / 2, mean)
    }
  }
})

test("les bornes supérieures sont incluses et les positions a/c respectent leurs sous-plages", () => {
  const ends = [3, 6, 10, 18, 30, 50, 80, 120, 180, 250, 315, 400, 500]
  const it7 = [10, 12, 15, 18, 21, 25, 30, 35, 40, 46, 52, 57, 63]
  ends.forEach((d, i) => {
    assert.equal(fitLimits(d, "H7").upper, it7[i])
    if (i + 1 < ends.length) assert.equal(fitLimits(d + 0.000001, "H7").upper, it7[i + 1])
  })
  assert.equal(fitLimits(40, "a11").upper, -310)
  assert.equal(fitLimits(40.001, "a11").upper, -320)
  assert.equal(fitLimits(140, "c11").upper, -200)
  assert.equal(fitLimits(140.001, "c11").upper, -210)
  assert.deepEqual([fitLimits(450, "a11").upper, fitLimits(500, "a11").upper], [-1500, -1650])
})

test("écarts signés, demi-microns et refus des combinaisons hors domaine", () => {
  for (const [designation, d, lo, hi] of [["js5", 5, -2.5, 2.5], ["f7", 12, -34, -16], ["F7", 12, 16, 34], ["j6", 5, -2, 6], ["p6", 30, 22, 35]]) {
    const r = fitLimits(d, designation)
    assert.deepEqual([r.lower, r.upper], [lo, hi])
  }
  for (const d of [null, 0, -1, NaN, Infinity, 500.001]) assert.equal(fitLimits(d, "H7"), null)
  assert.equal(fitLimits(20, "H99"), null)
  assert.equal(fitLimits(0.1, "a11"), null)
  for (const raw of ["", "1,2.3", "-2", "0", "501"]) assert.equal(readNumber(raw, "fitDiameter").value, null)
  for (const { name } of fitClasses) for (const d of [1, 6, 18, 30, 90, 200, 405, 500]) {
    const r = fitLimits(d, name)
    assert.ok(r.minimum > 0 && r.minimum < r.maximum, name)
    close((r.maximum - r.minimum) * 1000, r.width)
  }
})

test("filetages : pas standard / fin, pièce et diamètre contrôlé ne sont pas interchangeables", () => {
  assert.deepEqual(threadLimits(8, 1.25, "6g", "pitch"), [7.042, 7.160])
  assert.deepEqual(threadLimits(8, 1.25, "6H", "pitch"), [7.188, 7.348])
  assert.deepEqual(threadLimits(8, 1.25, "6g", "crest"), [7.760, 7.972])
  assert.deepEqual(threadLimits(8, 1.25, "6H", "crest"), [6.647, 6.912])
  assert.deepEqual(threadLimits(8, 1, "6g", "pitch"), [7.212, 7.324])
  assert.deepEqual(threadLimits(10, 1.5, "6H", "pitch"), [9.026, 9.206])
  assert.equal(threadLimits(8, 1.5, "6g", "pitch"), null)
  assert.equal(threadLimits(11.22, 1.25, "6H", "pitch"), null)
  for (const row of metricThreads) {
    assert.ok(row.pitch <= threadsForSize(row.diameter)[0].pitch)
    assert.ok(row["6g"].pitch[1] < row["6H"].pitch[0])
    for (const side of ["6g", "6H"]) for (const [min, max] of Object.values(row[side])) assert.ok(min > 0 && min < max && max < row.diameter)
  }
})

test("serrage Bossard : le pas, le frottement et la classe déterminent le maximum tabulé en N·m", () => {
  assert.equal(torqueFor("3x0.5", "8.8", "0.14"), 1.41)
  assert.equal(torqueFor("12x1.75", "8.8", "0.14"), 93)
  assert.equal(torqueFor("8x1.25", "8.8", "0.14"), 27.3)
  assert.equal(torqueFor("8x1.25", "10.9", "0.10"), 31.8)
  assert.equal(torqueFor("8x1", "10.9", "0.14"), 42.8)
  for (const [id, grade, mu] of [["8x1.25", "8.8", ""], ["8x1.25", "8.8", "0.13"], ["8x1.25", "A2-70", "0.14"], ["12x1", "8.8", "0.12"]]) assert.equal(torqueFor(id, grade, mu), null)
  for (const { id } of bolts) for (const g of boltGrades) for (const mu of frictionCoefficients) assert.ok(torqueFor(id, g, mu) > 0)
})

test("sections pleines et creuses : sur plats, diamètre intérieur et épaisseur d’une paroi", () => {
  const cases = [
    ["rond", 20, null, null, Math.PI * 100], ["carre", 20, null, null, 400],
    ["plat", 50, 10, null, 500], ["hexagone", 20, null, null, 200 * Math.sqrt(3)],
    ["tube", 20, 10, null, Math.PI * 75], ["tubeCarre", 40, null, 2, 304],
    ["tubeRectangle", 40, 20, 2, 224],
  ]
  for (const [shape, a, b, wall, expected] of cases) close(barSection(shape, a, b, wall).area, expected)
  for (const args of [["rond", null], ["plat", 12, -1], ["tube", 20, 20], ["tube", 10, 20], ["tubeCarre", 20, null, 10], ["tubeRectangle", 30, 10, 6], ["tubeRectangle", 30, 10, null]]) assert.equal(barSection(...args).area, null)
})

test("masse en kg, masse linéique et lot ; aucune masse si une entrée manque", () => {
  const steel = barMaterials.find((m) => m.id === "acier").density
  const al = barMaterials.find((m) => m.id === "aluminium").density
  close(barMass(barSection("rond", 20).area, 1000, steel, 1).totalKg, 2.466150233067988)
  const m = barMass(barSection("plat", 50, 10).area, 2000, al, 2)
  close(m.kgPerMetre, 1.35); close(m.kgPerBar, 2.7); close(m.totalKg, 5.4)
  assert.equal(readNumber("12 000", "stockLength").value, 12000)
  assert.equal(readNumber("1,5", "count").value, null)
  for (const args of [[0, 1000, steel, 1], [100, null, steel, 1], [100, 1000, 0, 1], [100, 1000, NaN, 1], [100, 1000, steel, 1.5], [100, 1000, steel, 0]]) assert.equal(barMass(...args), null)
})
