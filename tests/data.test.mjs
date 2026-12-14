import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { loadPlaces, parse, exampleText, toText, search, km, limit, prompt } from '../src/data.ts'
const places = JSON.parse(readFileSync(new URL('../public/places.json', import.meta.url), 'utf8'))
global.fetch = async () => ({ ok: true, json: async () => places })
await loadPlaces()
test('AI instructions provide a working example and text round trip', () => {
  assert.ok(prompt.includes(exampleText))
  const stops = parse(exampleText)
  assert.deepEqual(
    stops.map((s) => s.place[1]),
    ['US', 'GB', 'IT', 'EG'],
  )
  assert.deepEqual(parse(toText(stops)), stops)
})
test('airport and city lookups, coordinate stops and blank dates', () => {
  const stops = parse('| SEA | Start\n| Tokyo, JP | Flight\n| Mt Fuji @ 35.36,138.73 | Hike')
  assert.equal(stops[0].place[5], 'SEA')
  assert.equal(stops[1].place[1], 'JP')
  assert.equal(stops[2].place[2], 35.36)
  assert.deepEqual(parse(toText(stops)), stops)
  assert.equal(search('Paris, FR')[0][1], 'FR')
  assert.equal(parse('SFO → JFK -> CDG').length, 3)
})
test('distance takes the short path over the date line', () => {
  const d = km(['A', '', 0, 179], ['B', '', 0, -179])
  assert.ok(d > 222 && d < 223)
})
test('malformed input fails explicitly', () => {
  assert.throws(() => parse('NYC → nowhere in nowhere'), /Stop 2/)
  assert.throws(() => parse('2026-02-30 | NYC | Start\nLAX'), /YYYY-MM-DD/)
  assert.throws(() => parse('London\n| Oslo | Ballooon'), /Stop 2/)
  assert.throws(() => parse('Paris → Unknown @ 91,5'), /Stop 2/)
  assert.throws(() =>
    parse(
      Array(limit + 1)
        .fill('Oslo')
        .join('\n'),
    ),
  )
})
