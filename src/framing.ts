// Distances and projected spans are in km.
export const radius = 6371.0088
export function ease(x: number) {
  x = Math.min(1, Math.max(0, x))
  return x * x * (3 - 2 * x)
}

export function localZoom(km: number, detail = 1) {
  const globe = 0.98 + 2050 / (km + 300)
  const local = Math.min(2300, (14200 * detail) / (2.15 * km + 4))
  return Math.exp(Math.log(globe) + (Math.log(local) - Math.log(globe)) * ease((2400 - km) / 1750))
}

// Plan once in wall-clock time. The viewer perceives a doubling at any
// altitude as the same motion, so all filtering operates on log(scale).
type Shot = { length: number; weight: number }
const hz = 120
const maxRate = 3.55

// A compact, symmetric filter looks both ahead and behind. A causal spring
// would lag the plane and produce different views after a timeline scrub.
function soften(source: Float64Array, seconds: number) {
  const n = Math.ceil(hz * seconds)
  const weights = Array.from({ length: 2 * n + 1 }, (_, j) => (1 - ((j - n) / n) ** 2) ** 3)
  const sum = weights.reduce((a, b) => a + b)
  const last = source.length - 1
  return source.map((_, i) => {
    let value = 0
    for (let j = 0; j < weights.length; j++)
      value += weights[j] * source[Math.max(0, Math.min(last, i + j - n))]
    return value / sum
  })
}

export const introDuration = (duration: number) => Math.min(1, duration * 0.22)

export function planZoom(legs: Shot[], overview: number, detail: number, duration: number, end: number) {
  if (!legs.length) return () => overview
  const n = Math.ceil(end * hz)
  const base = Math.log(overview)
  const raw = new Float64Array(n + 1)
  const ceiling = new Float64Array(n + 1).fill(Infinity)
  const unit = duration / legs.reduce((sum, l) => sum + l.weight, 0)
  let stop = 0
  for (const leg of legs) {
    const start = stop
    stop += leg.weight * unit
    const level = Math.log(localZoom(leg.length, detail))
    for (let i = Math.round(start * hz); i < Math.round(stop * hz); i++) {
      raw[i] = level
      // Give long crossings room at their midpoint. Near the endpoints
      // the camera can start tracking the adjacent local journey.
      const phase = (i / hz - start) / (stop - start)
      ceiling[i] = level + 0.45 + 1.1 * (2 * phase - 1) ** 2
    }
  }
  raw.fill(raw[Math.round(duration * hz) - 1], Math.round(duration * hz))
  // Suppress brief changes of scale before limiting the approach to the
  // next wider shot. A second pass rounds the resulting changes of speed.
  const path = soften(raw, 0.49)
  const lead = introDuration(duration)
  for (let i = 0; i <= n; i++) {
    const t = i / hz
    const intro = ease(t / lead)
    const outro = ease((end - t) / (end - duration))
    // Leave headroom for the traveler on a long leg flanked by close-ups.
    path[i] = Math.min(path[i], ceiling[i])
    path[i] = base + (path[i] - base) * intro * outro
  }
  const smoothing = 0.34
  const pad = Math.ceil(smoothing * hz)
  path.fill(base, 0, pad + 1)
  path.fill(base, n - pad)
  const step = maxRate / hz
  // Keep both endpoints at rest, even when Wide requests a lower zoom
  // than the initial regional overview.
  for (let i = pad; i <= n - pad; i++) {
    const reach = step * Math.min(i - pad, n - pad - i)
    path[i] = Math.max(path[i], base - reach)
  }
  for (let i = 1; i <= n; i++) path[i] = Math.min(path[i], path[i - 1] + step)
  for (let i = n - 1; i >= 0; i--) path[i] = Math.min(path[i], path[i + 1] + step)
  const scale = soften(path, smoothing)
  return (time: number) => {
    if (time <= 0 || time >= end) return overview
    const x = time * hz,
      i = Math.floor(x)
    return Math.exp(scale[i] + (x - i) * (scale[i + 1] - scale[i]))
  }
}
export function tileKey(lat: number, lon: number) {
  const x = Math.floor(((((lon + 180) % 360) + 360) % 360) / 30)
  const y = Math.max(0, Math.min(5, Math.floor((90 - lat) / 30)))
  return String(y * 12 + x)
}
export const bayWide = { left: -123.48, top: 39.16, width: 2.32, height: 2.56 }
export const sfAerial = { left: -122.5, top: 37.84, width: 0.16, height: 0.16 }
export const regions = [
  {
    key: 'bay',
    outer: bayWide,
    photo: 'bay.webp',
    left: -122.86,
    top: 38.12,
    width: 0.84,
    height: 0.84,
  },
  { key: 'kii', photo: 'kii.jpg', left: 135.025, top: 34.96, width: 1.125, height: 1.58 },
  { key: 'alishan', photo: 'alishan.jpg', left: 120.11, top: 23.99, width: 0.94, height: 1.35 },
]
export function covers(r: typeof bayWide, lat: number, lon: number, margin = 0) {
  return (
    lon >= r.left - margin &&
    lon <= r.left + r.width + margin &&
    lat <= r.top + margin &&
    lat >= r.top - r.height - margin
  )
}
export function regionAt(lat: number, lon: number, margin = 0.6) {
  return regions.find((r) => covers(r.outer ?? r, lat, lon, margin))
}

// Ground span is the width of the short side of the frame in km. Fade the
// larger footprint in first, so a local texture never appears as a sharp box.
export const terrainSpan = 2450
export const overviewMaps = [
  { file: 'great-lakes.webp', left: -90, top: 52, width: 19, height: 27 },
  { file: 'east-asia.webp', left: 111, top: 42, width: 34, height: 28 },
]
export const areaMaps = [
  { file: 'erie.webp', left: -83, top: 43, width: 4, height: 3 },
  { file: 'taiwan.webp', left: 119, top: 26, width: 4, height: 4 },
  { file: 'kansai.webp', left: 133, top: 36, width: 4, height: 3 },
]
export type MapLayer = (typeof areaMaps)[number]
export function imageryWeights(span: number) {
  const fade = (start: number, finish: number) => ease(Math.log(start / span) / Math.log(start / finish))
  return {
    overview: fade(terrainSpan, 820),
    area: fade(1750, 290),
    detail: fade(270, 42),
  }
}
export function layersFor(points: [number, number][], lengths: number[]) {
  const needs = (layer: MapLayer, maxLength: number, margin: number) =>
    lengths.some(
      (length, i) =>
        length <= maxLength &&
        (covers(layer, points[i][0], points[i][1], margin) ||
          covers(layer, points[i + 1][0], points[i + 1][1], margin)),
    )
  return [...overviewMaps.filter((l) => needs(l, 900, 1)), ...areaMaps.filter((l) => needs(l, 520, 0.6))]
}

// Select by camera position, independently of stop order. Each area fades
// to zero before it can be replaced by another (e.g. Taiwan to Japan).
export function mapAt(layers: MapLayer[], lat: number, lon: number, padding: number) {
  for (const layer of layers) {
    const x = Math.abs(((lon - layer.left - layer.width / 2 + 540) % 360) - 180) - layer.width / 2
    const y = Math.abs(lat - layer.top + layer.height / 2) - layer.height / 2
    const distance = Math.max(0, x, y)
    if (distance < padding) return { layer, opacity: ease(1 - distance / padding) }
  }
}

export const worldCoverCredit =
  '© ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium'
