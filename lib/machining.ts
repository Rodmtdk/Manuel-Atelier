export function positive(value: string): number | null {
  if (!value.trim()) return null
  const number = Number(value.replace(",", "."))
  return Number.isFinite(number) && number > 0 ? number : null
}

export function spindleSpeed(vc: number, diameter: number, maxRpm: number, chosenRpm?: number) {
  if (![vc, diameter, maxRpm].every((v) => Number.isFinite(v) && v > 0) || (chosenRpm !== undefined && (!Number.isFinite(chosenRpm) || chosenRpm <= 0))) return null
  const theoretical = (1000 * vc) / (Math.PI * diameter)
  const actual = Math.floor(Math.min(chosenRpm ?? theoretical, maxRpm))
  if (actual < 1) return null
  return { theoretical, actual, effectiveVc: Math.PI * diameter * actual / 1000, limited: (chosenRpm ?? theoretical) > maxRpm }
}

export function turningFeed(rpm: number, feedPerRev: number) {
  return rpm * feedPerRev
}

export function millingFeed(rpm: number, teeth: number, feedPerTooth: number) {
  return rpm * teeth * feedPerTooth
}

export function millingRemoval(axial: number, radial: number, feedPerMinute: number) {
  return axial * radial * feedPerMinute / 1000
}

export function wheelRpm(speedMs: number, diameterMm: number) {
  return 60000 * speedMs / (Math.PI * diameterMm)
}
