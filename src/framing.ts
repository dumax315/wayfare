// Distances and projected spans are in km. Blend the log of the zoom so
// crossing from a trek to a long flight never snaps the camera scale.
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

export function legZoom(
  legs: { length: number }[],
  i: number,
  fraction: number,
  detail: number,
  seconds = 1,
) {
  // In a rapid sequence, spread big scale changes over nearby legs instead
  // of diving to street level for a handful of frames between two flights.
  const tempo = ease((0.65 - seconds) / 0.48)
  const target = (j: number) => {
    let z = localZoom(legs[j].length, detail)
    if (!tempo) return z
    for (let d = 1; d <= 4; d++) {
      const factor = Math.exp((7 - 5.25 * tempo) * d)
      for (const leg of [legs[j - d], legs[j + d]]) {
        if (leg) z = Math.min(z, localZoom(leg.length, detail) * factor)
      }
    }
    return z
  }
  const z = target(i)
  const j = i + (fraction < 0.5 ? -1 : 1)
  if (!legs[j]) return z
  const other = target(j)
  // Favor the wider shot at the shared endpoint of mismatched legs.
  const joint = Math.min(Math.sqrt(z * other), Math.min(z, other) * (1.23 + 0.8 * tempo))
  const u = Math.abs(fraction - 0.5) * 2
  const blend = ease((u - 0.19) / 0.81) * (1 - tempo) + tempo * u * u
  return z * Math.pow(joint / z, blend)
}
export function tileKey(lat: number, lon: number) {
  const x = Math.floor(((((lon + 180) % 360) + 360) % 360) / 30)
  const y = Math.max(0, Math.min(5, Math.floor((90 - lat) / 30)))
  return String(y * 12 + x)
}
export const regions = [
  { key: 'kii', left: 135.025, top: 34.96, width: 1.125, height: 1.58 },
  { key: 'alishan', left: 120.11, top: 23.99, width: 0.94, height: 1.35 },
]
export function regionAt(lat: number, lon: number) {
  return regions.find(
    (r) =>
      lon >= r.left - 0.6 &&
      lon <= r.left + r.width + 0.6 &&
      lat <= r.top + 0.6 &&
      lat >= r.top - r.height - 0.6,
  )
}
