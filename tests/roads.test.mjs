import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { gunzipSync } from 'node:zlib'
import { planner } from '../src/roads.ts'
import { distance, km, tripTiming } from '../src/data.ts'

const data = gunzipSync(readFileSync(new URL('../public/highways.bin', import.meta.url)))
const plan = planner(new Int32Array(data.buffer, data.byteOffset, data.byteLength / 4))
const atlanta = [33.749, -84.388],
  orlando = [28.538, -81.379]
const place = (coord) => ['', '', ...coord]

test('Atlanta to Orlando follows the I-75 corridor and turns toward Orlando near Wildwood', () => {
  const road = plan(atlanta, orlando)
  assert.ok(road.length > 690 && road.length < 725)
  assert.deepEqual(road.points[0], atlanta)
  assert.deepEqual(road.points.at(-1), orlando)
  let index = 0
  for (const near of [
    [32.81, -83.65],
    [30.82, -83.318],
    [28.857, -82.089],
  ]) {
    index = road.points.findIndex((p, i) => i > index && km(place(p), place(near)) < 12)
    assert.ok(index > 0, 'missing waypoint near ' + near)
  }
  assert.deepEqual(plan(orlando, atlanta).points, [...road.points].reverse())
})

test('progress follows cumulative road distance, including the connectors to GPS pins', () => {
  const road = plan([33.9416, -118.4085], [37.6213, -122.379])
  assert.ok(road.length > 540 && road.length < 720)
  assert.equal(road.at.length, road.points.length)
  assert.equal(road.at[0], 0)
  for (let i = 1; i < road.at.length; i++) {
    const segment = km(place(road.points[i - 1]), place(road.points[i]))
    assert.ok(Math.abs(road.at[i] - road.at[i - 1] - segment) < 1e-8)
  }
  assert.equal(road.at.at(-1), road.length)
})

test('short drives and disconnected islands fall back to direct travel', () => {
  assert.equal(plan(atlanta, [33.8, -84.38]), null)
  assert.equal(plan([37.621, -122.379], [21.319, -157.922]), null)
  const stops = [atlanta, orlando].map((p) => ({ place: place(p), mode: 'Drive' }))
  assert.equal(distance(stops), km(...stops.map((s) => s.place)))
})

test('only Drive uses road distance and relative speed preserves the video duration', () => {
  const a = { place: place(atlanta), mode: 'Drive' }
  const b = { place: place(orlando), mode: 'Drive', road: plan(atlanta, orlando) }
  assert.equal(distance([a, b]), b.road.length)
  assert.equal(distance([a, { ...b, mode: 'Flight' }]), km(a.place, b.place))
  const back = { ...a, road: plan(orlando, atlanta), speed: 2 }
  const { frames, end, duration } = tripTiming([a, b, back], { seconds: 15, summary: true })
  assert.equal(end, 14.5)
  assert.equal(frames[0] + frames[1], duration * 30)
  assert.ok(Math.abs(frames[0] - 2 * frames[1]) <= 1)
})
