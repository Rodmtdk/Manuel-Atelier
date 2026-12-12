import test from 'node:test'
import assert from 'node:assert/strict'
import { readConversion, rankManual } from '../lib/bambino-intent.ts'

test('conversion française avec indication des unités effectivement reconnues', () => {
  assert.deepEqual(readConversion('Convertis 0,025 mm en microns'), { value:'0,025', from:'mm', to:'µm', result:25 })
  assert.equal(readConversion('1 pouce en mm ?').result,25.4)
  for (const q of ['- mm en cm','2 kg en mm','2 mm en constructor','1 mm en cm et autre chose']) assert.equal(readConversion(q),null)
})
test('question naturelle et absence de correspondance', () => {
  const items = [{label:'Filetages métriques',keywords:'taraud taraudage',href:'/calculateur?outil=filetages'}, {label:'Coupe en fraisage',keywords:'avance vitesse',href:'/calculateur?outil=fraisage'}]
  assert.deepEqual(rankManual(items,'Comment tarauder une pièce ?','/'),[items[0]])
  assert.deepEqual(rankManual(items,'volcan','/'),[])
})
