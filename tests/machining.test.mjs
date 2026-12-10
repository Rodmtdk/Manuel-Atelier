import test from "node:test"
import assert from "node:assert/strict"
import {
  cuttingSpeed,
  machineRotation,
  millingFeed,
  millingRemoval,
  newMachine,
  readNumber,
  readSteps,
  resolveRotation,
  spindleRpm,
  threadLead,
  turningFeed,
  wheelRpm,
  wheelSurface,
} from "../lib/machining.ts"
import { hssExample, turningReference, ygReference } from "../lib/cutting-data.ts"

const continuous = { ...newMachine(), drive: "continu", max: "2000", mounting: "1600" }
const theory = spindleRpm(200, 20)

test("saisie française, valeurs absentes, valeurs non numériques et domaines", () => {
  assert.equal(readNumber("0,049", "chip").value, 0.049)
  assert.equal(readNumber("1 200", "rpm").value, 1200)
  assert.equal(readNumber("  ", "vc").error, undefined)
  for (const s of ["-5", "0", "1e3", "0x10", "NaN", "Infinity", "12,3.4", "12 34", "10000 mm"])
    assert.ok(readNumber(s, "diameter").error, s)
  assert.ok(readNumber("2,5", "teeth").error)
  assert.ok(readNumber("0,2", "starts").error)
  assert.ok(readNumber("5001", "vc").error)
})

test("paliers entiers dédoublonnés, sans inventer de palier ni confondre virgule et séparateur", () => {
  assert.deepEqual(readSteps("630 ; 315 ; 630 ; 1 200").values, [315, 630, 1200])
  assert.deepEqual(readSteps(""), { values: [] })
  assert.ok(readSteps("315 ; inconnu").error)
  assert.ok(readSteps("500,5").error)
  assert.ok(readSteps("600;;900").error)
})

test("1200 est le plafond du tour conventionnel uniquement, même si les plaques autorisent plus", () => {
  const t = machineRotation("turn", continuous, theory)
  assert.equal(t.actual, 1200)
  assert.equal(t.limiting, "règle d’atelier")
  assert.equal(t.capped, true)
  assert.equal(machineRotation("mill", continuous, theory).actual, 1600)
  assert.equal(machineRotation("turn", { ...continuous, type: "cnc" }, theory).actual, 1600)
  assert.equal(machineRotation("turn", { ...continuous, max: "750" }, theory).actual, 750)
  assert.equal(machineRotation("turn", { ...continuous, mounting: "610" }, theory).actual, 610)
})

test("la Vc et l’avance effectives utilisent le palier inférieur aux trois limites", () => {
  const m = { ...continuous, mounting: "900", drive: "paliers", steps: "1250 ; 1000 ; 800 ; 630" }
  const p = machineRotation("turn", m, theory)
  assert.equal(p.status, "complete")
  assert.equal(p.target, 900)
  assert.equal(p.actual, 800)
  assert.equal(turningFeed(p.actual, 0.1), 80)
  assert.ok(Math.abs(cuttingSpeed(p.actual, 20) - 50.26548246) < 1e-7)
  assert.equal(machineRotation("turn", { ...m, steps: "901 ; 1000" }, theory).status, "blocked")
  assert.equal(machineRotation("turn", { ...m, steps: "900 ; 901" }, 899.999).actual, null)
})

test("une simulation, des champs vides ou une saisie invalide ne produisent pas de réglage", () => {
  const demo = machineRotation("turn", newMachine(), theory)
  assert.equal(demo.status, "incomplete")
  assert.equal(demo.target, 1200)
  assert.equal(demo.actual, null)
  for (const p of [
    machineRotation("turn", { ...continuous, max: "" }, theory),
    machineRotation("turn", { ...continuous, mounting: "" }, theory),
    machineRotation("turn", { ...continuous, drive: "paliers", steps: "" }, theory),
    machineRotation("turn", continuous, null),
    machineRotation("turn", continuous, theory, undefined, "Pas manquant"),
  ])
    assert.equal(p.status, "incomplete")
  for (const p of [
    machineRotation("turn", { ...continuous, mounting: "-5" }, theory),
    machineRotation("turn", { ...continuous, drive: "paliers", steps: "600;??" }, theory),
    machineRotation("turn", continuous, 0.5),
    machineRotation("mill", continuous, Infinity),
  ]) {
    assert.equal(p.status, "blocked")
    assert.equal(p.actual, null)
    assert.equal(p.target, null)
  }
})

test("la vitesse imposée n’est jamais corrigée silencieusement et le minimum est respecté", () => {
  for (const m of [
    { ...continuous, chosen: "1201" },
    { ...continuous, chosen: "900" },
    { ...continuous, min: "1000" },
    { ...continuous, chosen: "400", min: "500" },
  ])
    assert.equal(machineRotation("turn", m, 810.5).status, "blocked")
  assert.equal(machineRotation("turn", { ...continuous, chosen: "750" }, 810.5).actual, 750)
  assert.equal(machineRotation("turn", continuous, 810.999).actual, 810)
  assert.equal(newMachine("cnc").max, "")
  assert.equal(newMachine("cnc").mounting, "")
})

test("le document de tournage garde ses cases inconnues et ses opérations distinctes", () => {
  assert.equal(turningReference(4, "hss", "finition", "exterieur").vc, null)
  assert.equal(turningReference(-1, "carbure", "finition", "exterieur").vc, null)
  assert.deepEqual(turningReference(0, "hss", "finition", "exterieur").range, [0.05, 0.1])
  for (const op of ["interieur", "tronconnage"]) {
    const r = turningReference(0, "hss", "finition", op)
    assert.equal(r.vc, 25)
    assert.equal(r.range, undefined)
  }
  assert.equal(turningReference(0, "hss", "finition", "filetage").vc, 35)
  assert.equal(threadLead(1.5, 2), 3)
  assert.equal(turningFeed(315, threadLead(1.5, 2)), 945)
})

test("données de fraisage propres à l’outil, au matériau, au diamètre et à l’engagement", () => {
  assert.deepEqual(ygReference(10, "p14", true), { d: 10, z: 4, vc: 168, fz: 0.049, ae: 10, ap: 8 })
  assert.equal(ygReference(10, "p5", false).vc, 117)
  assert.equal(ygReference(6, "p67", false).fz, 0.021)
  assert.equal(ygReference(6, "p89", true).vc, 107)
  assert.equal(ygReference(9, "p14", true), null)
  assert.equal(ygReference(10, "inox inconnu", true), null)
  assert.equal(hssExample.d, 9.525)
  assert.equal(hssExample.fz, 0.0508)
  const hss = machineRotation("mill", continuous, spindleRpm(hssExample.vc, hssExample.d))
  assert.equal(hss.actual, 916)
  const p = machineRotation(
    "mill",
    { ...continuous, drive: "paliers", steps: "1000 ; 1800" },
    spindleRpm(168, 10)
  )
  assert.equal(millingFeed(p.actual, 4, 0.049), 196)
  assert.equal(millingRemoval(8, 10, 196), 15.68)
})

test("meule fixe en survitesse : blocage, jamais une rotation fictive inférieure", () => {
  const theoretical = wheelRpm(35, 200)
  assert.ok(Math.abs(theoretical - 3342.2538) < 0.001)
  const limits = [
    { label: "meule", rpm: 3000 },
    { label: "broche fixe", rpm: 3200 },
  ]
  const p = resolveRotation({ theoretical, limits, chosen: 3200 })
  assert.equal(p.status, "blocked")
  assert.equal(p.actual, null)
  assert.equal(resolveRotation({ theoretical, limits, chosen: 2800 }).actual, 2800)
  assert.equal(resolveRotation({ theoretical: wheelRpm(20, 200), limits, chosen: 2800 }).status, "blocked")
  assert.equal(
    resolveRotation({ theoretical, limits: [{ label: "meule", rpm: null }, limits[1]] }).actual,
    null
  )
})

test("l’usure de la meule ne relève pas son maximum marqué", () => {
  const limits = [
    { label: "meule", rpm: 3000 },
    { label: "broche", rpm: 4000 },
  ]
  for (const d of [200, 150, 100]) {
    const p = resolveRotation({ theoretical: wheelRpm(35, d), limits })
    assert.equal(p.actual, 3000)
    assert.ok(wheelSurface(p.actual, d) <= 35)
  }
})

test("invariant : aucun réglage complet ne dépasse la théorie, le poste ou le plafond atelier", () => {
  for (const d of [0.1, 8, 20, 50, 400])
    for (const vc of [10, 30, 150, 430])
      for (const mounting of [120, 610, 1500])
        for (const drive of ["continu", "paliers"]) {
          const m = { ...continuous, mounting: String(mounting), drive, steps: "80;315;630;800;1200;1600" }
          const n = spindleRpm(vc, d),
            p = machineRotation("turn", m, n)
          if (p.status === "complete") {
            assert.ok(p.actual > 0 && p.actual <= Math.min(1200, mounting, n))
            if (drive === "paliers") assert.ok(readSteps(m.steps).values.includes(p.actual))
          } else assert.equal(p.actual, null)
        }
})
