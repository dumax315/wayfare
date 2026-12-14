import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { speeds, durations, loadPlaces, parse, toText, tripTiming, timeLabel } from '../src/data.ts'
import { planZoom } from '../src/framing.ts'
global.fetch = async () => ({
  ok: true,
  json: async () => JSON.parse(readFileSync(new URL('../public/places.json', import.meta.url))),
})
await loadPlaces()

test('speed choices, defaults and copying routes with non-default speeds', () => {
  assert.deepEqual([...speeds], [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.5, 4, 5])
  const stops = parse('JFK → LHR → JFK')
  assert.equal(stops[1].speed, 1)
  for (const speed of speeds) {
    stops[2].speed = speed
    assert.deepEqual(parse(toText(stops)), stops)
  }
  assert.equal(parse('JFK\n| LHR | Flight | .25×')[1].speed, 0.25)
  for (const value of ['0', '6x', '0.01', '2.8x', '5x extra'])
    assert.throws(() => parse('JFK\n| LHR | Flight | ' + value), /speed/)
})
test('time budget respects inverse speeds and keeps the total length', () => {
  const config = { seconds: 60, summary: true }
  const s = parse('London → Rome → London → Rome')
  s[1].speed = 0.5
  s[2].speed = 1
  s[3].speed = 2
  const { frames, end, duration } = tripTiming(s, config)
  assert.ok(Math.abs(frames[0] - 2 * frames[1]) <= 2)
  assert.ok(Math.abs(frames[1] - 2 * frames[2]) <= 2)
  assert.equal(end, 59.5)
  assert.equal(
    frames.reduce((a, b) => a + b),
    Math.round(duration * 30),
  )
  assert.equal(timeLabel(59.99), '0:59')
  assert.equal(timeLabel(60), '1:00')
})
test('even extreme speeds leave a frame per stop and a stable zoom path', () => {
  const s = Array.from({ length: 120 }, (_, i) => ({
    place: ['point', '', 23, i % 5],
    speed: i % 4 === 0 ? 0.25 : 5,
  }))
  for (const seconds of durations)
    for (const summary of [true, false]) {
      const { frames, duration, end } = tripTiming(s, { seconds, summary })
      assert.equal(frames.length, 119)
      assert.ok(frames.every((f) => Number.isInteger(f) && f >= 1))
      assert.equal(
        frames.reduce((a, b) => a + b),
        Math.round(30 * duration),
      )
      assert.ok(duration < end)
      assert.equal(end + (summary ? 0.5 : 0), seconds)
      const zoom = planZoom(
        frames.map((weight, i) => ({ weight, length: i % 4 === 0 ? 3 : 8000 })),
        1,
        1,
        duration,
        end,
      )
      let prev = zoom(0)
      for (let i = 1; i <= seconds * 30; i++) {
        const z = zoom(i / 30)
        assert.ok(Math.max(prev / z, z / prev) < 1.13)
        prev = z
      }
    }
})
