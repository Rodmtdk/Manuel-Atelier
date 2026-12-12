const fold = (text: string) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/μ/g, 'µ')
export const unitScale = { mm: 1, 'µm': .001, cm: 10, pouce: 25.4 }
export type Unit = keyof typeof unitScale
const unitNames: Record<string, Unit> = { mm: 'mm', millimetre: 'mm', cm: 'cm', centimetre: 'cm', micron: 'µm', micrometre: 'µm', um: 'µm', 'µm': 'µm', pouce: 'pouce', inch: 'pouce', in: 'pouce' }
export function readConversion(text: string) {
  const match = fold(text.trim()).match(/^(?:(?:convertis|convertir)\s+)?([+-]?(?:\d+(?:[.,]\d+)?|[.,]\d+))\s*([a-zµ]+)\s*(?:en|vers|→|=)\s*([a-zµ]+)[ ?!]*$/)
  if (!match) return null
  const unit = (s: string) => Object.hasOwn(unitNames, s.replace(/s$/, '')) ? unitNames[s.replace(/s$/, '')] : undefined
  const from = unit(match[2]), to = unit(match[3])
  if (!from || !to) return null
  const result = Number(match[1].replace(',', '.')) * unitScale[from] / unitScale[to]
  return Number.isFinite(result) ? { value: match[1], from, to, result } : null
}
const ignored = new Set('a au aux ce cette comment connais de des du en est et faire faut il je la le les ma me mon par piece pour puis que quel quelle quels quelles rechercher selon sur trouver un une veux voudrais'.split(' '))
const alias: Record<string,string> = { tarauder: 'taraudage', fileter: 'filetage', peser: 'masse', pese: 'masse', serrer: 'serrage', tourner: 'tournage', fraiser: 'fraisage', protection: 'securite', debuter: 'demarrage' }
function terms(text: string) {
  return (fold(text).match(/[a-z0-9]+/g) ?? []).filter(t => t.length > 1 && !ignored.has(t)).map(t => { const base = t.length > 3 ? t.replace(/s$/, '') : t; return Object.hasOwn(alias, base) ? alias[base] : base })
}
export function rankManual<T extends { label: string; href: string; keywords: string }>(items: T[], query: string, path: string) {
  const words = [...new Set(terms(query))]
  return items.map(item => {
    const title = terms(item.label), tags = terms(item.keywords)
    let hits = 0, score = 0
    for (const word of words) {
      const weight = title.includes(word) ? 6 : tags.includes(word) ? 4 : word.length >= 3 && [...title, ...tags].some(t => t.startsWith(word)) ? 2 : 0
      if (weight) { hits++; score += weight }
    }
    return { item, score: hits && hits * 2 >= words.length ? score + (path !== '/' && item.href.includes(path.split('/')[1]) ? 1 : 0) : 0 }
  }).filter(r => r.score > 0).sort((a,b) => b.score - a.score).slice(0, 3).map(r => r.item)
}
