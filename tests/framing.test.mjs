import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  imageryWeights,
  layersFor,
  areaMaps,
  overviewMaps,
  mapAt,
  terrainSpan,
  planZoom,
  localZoom,
  radius,
  tileKey,
  regionAt,
  regions,
  bayWide,
  sfAerial,
  covers,
} from '../src/framing.ts'

test('a short hike fills a local frame while long flights keep their globe view', () => {
  const span = radius / (0.459 * localZoom(2))
  assert.ok(span > 6 && span < 10)
  assert.ok(localZoom(15, 0.65) < localZoom(15))
  assert.ok(localZoom(15) < localZoom(15, 1.35))
  assert.ok(localZoom(8000) < 1.4)
  assert.ok(Number.isFinite(localZoom(0)))
})
const shots = (lengths) =>
  lengths.map((length) => ({ length, weight: 1 + 0.48 * Math.min(1, Math.sqrt(length / 8800)) }))

test('zoom has bounded speed and acceleration for mixed and regional routes', () => {
  for (const [lengths, overview] of [
    [[8000, 70, 3, 20, 2, 6000], 1],
    [[2, 1, 3], 1200],
    [Array.from({ length: 120 }, (_, i) => (i % 7 === 0 ? 8200 : 3)), 1],
    [[8, 7400, 2, 1], 1],
  ])
    for (const end of [4.5, 14.5, 30])
      for (const detail of [0.65, 1, 1.35]) {
        const zoom = planZoom(shots(lengths), overview, detail, end - Math.min(1.25, end * 0.13), end)
        assert.equal(zoom(0), overview)
        assert.equal(zoom(end + 0.2), overview)
        let velocity = 0
        for (let f = 1; f <= end * 30; f++) {
          const v = Math.log(zoom(f / 30) / zoom((f - 1) / 30))
          assert.ok(Math.abs(v) < Math.log(1.13))
          assert.ok(Math.abs(v - velocity) < 0.03)
          velocity = v
        }
        assert.ok(Math.abs(velocity) < 0.001)
      }
})
test('a run of short legs retains detail and scrubbing is reproducible', () => {
  const zoom = planZoom(shots([9000, 4, 6, 4, 5, 7, 5000]), 1, 1, 13.25, 14.5)
  const close = zoom(6.5)
  assert.ok(close > 700)
  assert.ok(zoom(1) < 3 && zoom(12) < 3)
  assert.equal(zoom(6.5), close)
  assert.equal(planZoom([], 1, 1, 4, 5)(2), 1)
})
test('brief changes in distance do not cause a single-leg punch in', () => {
  const fast = planZoom(shots([7000, 2, 6500]), 1, 1, 0.9, 2)
  assert.ok(fast(0.45) < 4)
})
test('DEM tiles cover both poles and wrap across the date line', () => {
  assert.equal(tileKey(90, -180), '0')
  assert.equal(tileKey(-90, 179.999), '71')
  assert.equal(tileKey(40, 180), tileKey(40, -180))
  assert.equal(regionAt(33.8, 135.6).key, 'kii')
  assert.equal(regionAt(23.5, 120.8).key, 'alishan')
  assert.equal(regionAt(45.9, 6.8), undefined)
})
test('all terrain grids are present at their expected sizes', () => {
  const read = (name) => readFileSync(new URL('../public/terrain/' + name, import.meta.url))
  for (const key of [
    ...Array.from({ length: 72 }, (_, i) => i),
    'world',
    ...regions.map((r) => r.key),
  ]) {
    const img = read(key + '.png')
    assert.equal(img.readUInt32BE(0), 0x89504e47)
    if (typeof key === 'number')
      assert.deepEqual([img.readUInt32BE(16), img.readUInt32BE(20)], [2280, 2280])
  }
  for (const { photo } of regions)
    if (photo.endsWith('.jpg')) assert.equal(read(photo).readUInt16BE(0), 0xffd8)
  for (const name of ['bay.webp', 'bay-wide.webp', 'sf.webp']) {
    assert.equal(read(name).toString('ascii', 8, 12), 'WEBP')
  }
  assert.ok(read('bay-wide.webp').length < 1_000_000)
  assert.equal(read('bay.png').readUInt32BE(16), 3024)
})

test('the Bay Area mosaic extends past the tilted view in portrait and landscape', () => {
  const bay = regionAt(37.76, -122.42)
  assert.equal(bay.key, 'bay')
  assert.ok(covers(sfAerial, 37.77, -122.39))
  assert.ok(!covers(sfAerial, 37.62, -122.38))
  assert.ok(covers(bay, 37.83, -122.28))
  // Including the far horizon in wide mode and the outer blend margin.
  for (const [lat, lon] of [
    [39, -122.4],
    [36.76, -122.4],
    [37.7, -123.35],
    [37.7, -121.31],
  ]) {
    assert.equal(regionAt(lat, lon, 0), bay)
    assert.ok(covers(bayWide, lat, lon, -0.08))
  }
  assert.equal(regionAt(34.05, -118.24), undefined)
})

test('satellite detail fades in continuously across the globe, area and local map', () => {
  assert.deepEqual(imageryWeights(terrainSpan), { overview: 0, area: 0, detail: 0 })
  assert.deepEqual(imageryWeights(12), { overview: 1, area: 1, detail: 1 })
  assert.ok(imageryWeights(850).area > 0.3)
  assert.equal(imageryWeights(300).detail, 0)
  let prior = imageryWeights(terrainSpan)
  for (let span = terrainSpan; span > 10; span /= 1.126) {
    const mix = imageryWeights(span)
    assert.ok(mix.overview >= mix.area && mix.area >= mix.detail)
    for (const key of Object.keys(mix)) {
      assert.ok(mix[key] >= prior[key])
      assert.ok(mix[key] - prior[key] < 0.17)
    }
    prior = mix
  }
})
test('nearby imagery is shared across legs and skipped for distant flights', () => {
  const names = (a, b, d) => layersFor([a, b], [d]).map((l) => l.file)
  assert.deepEqual(names([41.4, -81.8], [42.2, -79.5], 212), ['great-lakes.webp', 'erie.webp'])
  assert.deepEqual(names([25, 121.5], [23.5, 120.7], 210), ['east-asia.webp', 'taiwan.webp'])
  assert.deepEqual(names([34, 135], [34.5, 135.5], 70), ['east-asia.webp', 'kansai.webp'])
  assert.deepEqual(names([37.62, -122.38], [37.76, -122.42], 16), [])
  assert.deepEqual(names([34, 135], [25, 121.5], 1670), [])
  const merged = layersFor(
    [
      [34, 135],
      [34, 135.4],
      [23.4, 120.6],
      [23.5, 120.7],
    ],
    [45, 1700, 11],
  )
  assert.equal(merged.length, 3)
  for (const layer of [...overviewMaps, ...areaMaps]) {
    const asset = readFileSync(new URL('../public/terrain/' + layer.file, import.meta.url))
    assert.equal(asset.toString('ascii', 8, 12), 'WEBP')
    const result = mapAt([layer], layer.top, layer.left, 4.5)
    assert.equal(result.opacity, 1)
    assert.equal(mapAt([layer], layer.top, layer.left - 4.5, 4.5), undefined)
  }
})
