import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { legZoom, localZoom, radius, tileKey, regionAt, regions } from '../src/framing.ts'

test('a short hike fills a local frame while long flights keep their globe view', () => {
  const span = radius / (0.459 * localZoom(2))
  assert.ok(span > 6 && span < 10)
  assert.ok(localZoom(15, 0.65) < localZoom(15))
  assert.ok(localZoom(15) < localZoom(15, 1.35))
  assert.ok(localZoom(8000) < 1.4)
  assert.ok(Number.isFinite(localZoom(0)))
})
test('the camera uses the same scale on either side of every stop', () => {
  const legs = [8000, 70, 3, 20, 2, 6000].map((length) => ({ length }))
  for (const seconds of [0.23, 1, 4])
    for (const detail of [0.65, 1, 1.35]) {
      for (let i = 1; i < legs.length; i++) {
        assert.ok(
          Math.abs(legZoom(legs, i - 1, 1, detail, seconds) - legZoom(legs, i, 0, detail, seconds)) <
            1e-6,
        )
      }
    }
  assert.ok(legZoom(legs, 1, 0.5, 1, 0.23) < legZoom(legs, 1, 0.5, 1, 2))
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
  for (const { key } of regions) assert.equal(read(key + '.jpg').readUInt16BE(0), 0xffd8)
})
