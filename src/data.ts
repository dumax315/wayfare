export const modes = ['Flight', 'Train', 'Drive', 'Hike', 'Ferry', 'Bus', 'Bike'] as const
export type Mode = (typeof modes)[number]
export type Place = [string, string, number, number, string?, string?, string?]
export const speeds = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75, 3, 3.5, 4, 5] as const
export type Speed = (typeof speeds)[number]
export type Stop = { place: Place; date: string; mode: Mode; speed?: Speed }
export const durations = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60] as const
export function timeLabel(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0')
}
export const limit = 120
export const sample: Stop[] = [
  { place: ['New York', 'US', 40.7128, -74.006, 'NY'], mode: 'Flight', date: '2026-05-03' },
  { place: ['London', 'GB', 51.5074, -0.1278], mode: 'Flight', date: '2026-05-06' },
  { place: ['Rome', 'IT', 41.9028, 12.4964], mode: 'Flight', date: '2026-05-10' },
  { place: ['Cairo', 'EG', 30.0444, 31.2357], mode: 'Flight', date: '2026-05-14' },
]
const names = new Intl.DisplayNames(['en'], { type: 'region' })
export const country = (c: string) => (c ? names.of(c) || c : 'Custom location')
export const formatDate = (date: string, year = false) =>
  date
    ? new Date(date + 'T12:00:00').toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: year ? 'numeric' : undefined,
      })
    : ''
export const label = (p: Place) => p[5] || p[0]
export function km(a: Place, b: Place) {
  const r = Math.PI / 180
  const h =
    Math.sin(((b[2] - a[2]) * r) / 2) ** 2 +
    Math.cos(a[2] * r) * Math.cos(b[2] * r) * Math.sin(((b[3] - a[3]) * r) / 2) ** 2
  return 12742.0176 * Math.asin(Math.sqrt(Math.min(1, h)))
}
export const distance = (s: Stop[]) => s.slice(1).reduce((sum, b, i) => sum + km(s[i].place, b.place), 0)
// Speeds are relative. Reserve the end card and pullback, then divide the
// remaining frames in proportion to distance-weighted travel time / speed.
export function tripTiming(stops: Stop[], { seconds, summary }: { seconds: number; summary: boolean }) {
  const end = seconds - (summary ? 0.5 : 0)
  const weights = stops.slice(1).map((stop, i) => {
    const length = km(stops[i].place, stop.place)
    const speed = speeds.includes(stop.speed ?? 1) ? (stop.speed ?? 1) : 1
    return (1 + 0.48 * Math.min(1, Math.sqrt(length / 8800))) / speed
  })
  const budget = Math.max(weights.length, Math.round(30 * (end - Math.min(1.25, end * 0.13))))
  if (budget === weights.length) return { end, duration: budget / 30, frames: weights.map(() => 1) }
  // Keep every leg visible, even with 119 legs packed into five seconds.
  // Redistribute sub-frame shares before rounding cumulative boundaries.
  let available = budget,
    total = weights.reduce((a, b) => a + b, 0)
  for (const w of [...weights].sort((a, b) => a - b)) {
    if (w * available >= total) break
    available--
    total -= w
  }
  let elapsed = 0,
    previous = 0
  const frames = weights.map((w) => {
    elapsed += Math.max(1, (w * available) / total)
    const next = Math.round(elapsed),
      frames = next - previous
    previous = next
    return frames
  })
  return { end, duration: budget / 30, frames }
}
export const fmt = (x: number) => Math.round(x).toLocaleString('en-US')

const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f'’.-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
let rows: { p: Place; n: string; detail: string }[] = []
// The population-based index omits small villages, stations and trail landmarks.
// Use representative points for areas and long trail sections.
const regionalPlaces: Place[] = [
  ['Alishan', 'TW', 23.51, 120.8044],
  ['Aridagawa', 'JP', 34.057, 135.216],
  ['Chautauqua', 'US', 42.2095, -79.4668, 'NY'],
  ['Chiayi HSR', 'TW', 23.4595, 120.3233],
  ['Chikatsuyu', 'JP', 33.8144, 135.6057],
  ['Doyukawabashi', 'JP', 33.832, 135.66],
  ['Fanlu', 'TW', 23.4638, 120.5679],
  ['Hosshinmon-ōji', 'JP', 33.8618, 135.7206],
  ['Kii-Katsuura', 'JP', 33.628, 135.9414],
  ['Kii-Tanabe', 'JP', 33.7336, 135.3837],
  ['Koguchi', 'JP', 33.7666, 135.8586],
  ['Kumano Hongū Taisha', 'JP', 33.84, 135.774],
  ['Kurisugawa', 'JP', 33.7833, 135.5167],
  ['Nachi', 'JP', 33.6689, 135.8908],
  ['Ogumotori-goe Pass', 'JP', 33.722, 135.842],
  ['Shimizu-Ura', 'JP', 34.142, 135.1935],
  ['Shin-Osaka', 'JP', 34.7334, 135.5002],
  ['Takahara', 'JP', 33.791, 135.514],
  ['Takijiri', 'JP', 33.7755, 135.5037],
  ['Tennōji', 'JP', 34.6473, 135.5153],
  ['Yuasa', 'JP', 34.0322, 135.1802],
  ['Yunomine Onsen', 'JP', 33.8288, 135.7578],
]
const aliases: Record<string, string> = {
  nyc: 'new york',
  'new york city': 'new york',
  'washington dc': 'washington',
  'ho chi minh': 'ho chi minh city',
  méxico: 'mexico city',
  munich: 'munchen',
  vienna: 'wien',
  florence: 'firenze',
  venice: 'venezia',
  milan: 'milano',
  roma: 'rome',
  lisbon: 'lisboa',
  athens: 'athina',
  prague: 'praha',
  brussels: 'bruxelles',
  copenhagen: 'kobenhavn',
  kyoto: 'kyoto',
  beijing: 'beijing',
  chiayi: 'chiayi city',
  ogumotorigoe: 'ogumotorigoe pass',
}
export async function loadPlaces() {
  const response = await fetch('./places.json')
  if (!response.ok) throw Error('Place list unavailable')
  const places: Place[] = await response.json()
  rows = [...sample.map((s) => s.place), ...places, ...regionalPlaces].map((p) => {
    return { p, n: norm(p[0]), detail: norm(p[6] || '') }
  })
}
export function search(raw: string, exact = false): Place[] {
  const coords = raw.match(/^(.{1,60}?)\s*@\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/)
  if (coords)
    return Math.abs(+coords[2]) <= 90 && Math.abs(+coords[3]) <= 180
      ? [[coords[1].trim(), '', +coords[2], +coords[3]]]
      : []
  const [q, ...filters] = norm(raw)
    .split(',')
    .map((x) => x.trim())
  if (!q) return []
  const code = q.toUpperCase()
  const hits: [number, Place][] = []
  for (const { p, n, detail } of rows) {
    const match = n === q || n === aliases[q]
    const air = p[5]
    const airportMatch = air === code
    const prefix = air?.startsWith(code)
    if (
      !airportMatch &&
      !match &&
      (exact ||
        (!n.startsWith(q) && !prefix && !(q.length > 2 && (detail.includes(q) || n.includes(q)))))
    )
      continue
    if (
      !filters.every(
        (c) =>
          !c ||
          p[1].toLowerCase() === c ||
          p[4]?.toLowerCase() === c ||
          norm(country(p[1])) === c ||
          ({ uk: 'GB', usa: 'US', uae: 'AE' } as Record<string, string>)[c] === p[1],
      )
    )
      continue
    let score = 6
    if (airportMatch) score = -1
    else if (match) score = air ? 2 : n === q ? 0 : 1
    else if (prefix) score = 3
    else if (n.startsWith(q)) score = air ? 5 : 4
    hits.push([score, p])
  }
  hits.sort((a, b) => a[0] - b[0])
  const result: Place[] = []
  for (const [, p] of hits) {
    if (
      !result.some((v) =>
        p[5] ? p[5] === v[5] : !v[5] && v[0] === p[0] && v[1] === p[1] && km(v, p) < 12,
      )
    )
      result.push(p)
    if (result.length === 9) break
  }
  return result
}
export const exampleText =
  '2026-05-03 | New York, US | Start\n2026-05-06 | London, GB | Flight\n2026-05-10 | Rome, IT | Flight\n2026-05-14 | Cairo, EG | Flight'
export const prompt = `Turn my travel notes below into an itinerary for Wayfare. Return only plain text, one stop per line in chronological order. No markdown, headings, bullets, or commentary. Ask me to clarify missing destinations or transport before formatting. Do not invent dates.

Use this format on every line:
YYYY-MM-DD | City, two-letter country code | Travel mode

Use Start for the first line. Each subsequent mode is how I arrived from the previous stop. Choose Flight, Train, Drive, Hike, Ferry, Bus or Bike. If I give a specific airport, use its three-letter IATA code, optionally followed by the country code (for example JFK, US). If a date is unknown, leave that field empty and keep both pipes. Include the return home if specified. Omit accommodation names, street addresses, booking numbers and personal details. For a place outside the city index, use Name @ latitude,longitude with decimal coordinates I provide.

If I request a speed for a leg, append a fourth field to the destination line, for example | 2x. Otherwise omit it. Supported speeds are ${speeds.map((s) => s + 'x').join(', ')}.

Example output:
${exampleText}

My travel notes:
[Paste your notes here]`
export const toText = (s: Stop[]) =>
  s
    .map(({ place: p, date, mode, speed }, i) =>
      [
        date,
        p[5] ||
          (p[1] ? [p[0], p[4], p[1]].filter(Boolean).join(', ') : p[0] + ' @ ' + p[2] + ',' + p[3]),
        i ? mode : 'Start',
        ...(i && speed && speed !== 1 ? [speed + 'x'] : []),
      ].join(' | '),
    )
    .join('\n')
export function parse(text: string): Stop[] {
  if (text.length > 24000) throw Error('Use fewer than 24,000 characters.')
  const parts = text
    .replace(/^(?:```[^\n]*)$/gm, '')
    // Pasted Markdown may escape pipes and use backslashes for hard line breaks.
    .replace(/\\+(?=\|)/g, '')
    .replace(/\\+[ \t]*(?=\r?$)/gm, '')
    .split(/\r\n?|\n|→|->/)
    .map((x) => x.trim())
    .filter(Boolean)
  if (parts.length < 2 || parts.length > limit)
    throw Error('Enter 2–' + limit + ' stops, one per line or separated by arrows.')
  return parts.map((part, i) => {
    const fields = part.split('|').map((f) => f.trim())
    const [date, place, method] = fields.length === 1 ? ['', part, 'Flight'] : fields
    const fail = (m: string) => {
      throw Error('Stop ' + (i + 1) + ' — ' + m)
    }
    if (![1, 3, 4].includes(fields.length)) fail('Use date | place | mode with an optional speed.')
    const speedText = (fields[3] || '1').replace(/\s*[x×]$/i, '')
    const speed = speeds.find((value) => value === Number(speedText))
    if (!speed || !/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(speedText))
      fail('Choose a supported speed from 0.25x to 5x.')
    if (!i && speed !== 1) fail('Set speed on the destination, after the start.')
    if (
      date &&
      (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
        isNaN(Date.parse(date)) ||
        new Date(date).toISOString().slice(0, 10) !== date)
    )
      fail('Use YYYY-MM-DD or leave the date blank.')
    const mode = modes.find((m) => m.toLowerCase() === method?.toLowerCase())
    if (!mode && !(i === 0 && method?.toLowerCase() === 'start')) fail('Use ' + modes.join(', ') + '.')
    const p = search(place, true)[0]
    if (!p) fail('Cannot find “' + place + '”. Try a city, IATA code or Name @ lat,lon.')
    return { place: p, date, mode: mode || 'Flight', speed: speed ?? 1 }
  })
}
