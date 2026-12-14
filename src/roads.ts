// Intercity route estimates on a simplified, undirected highway graph.
// See scripts/build-roads.py for the packed format and data source.
export type Coord = [number, number]
export type DrivePath = { points: Coord[]; at: number[]; length: number }
export const minDriveKm = 25
const cost = [1, 1.16, 1.39, 1.66]
const rad = Math.PI / 180
function distance(a: number, b: number, c: number, d: number) {
  const h =
    Math.sin(((a - c) * rad) / 2) ** 2 +
    Math.cos(a * rad) * Math.cos(c * rad) * Math.sin(((b - d) * rad) / 2) ** 2
  return 12742.0176 * Math.asin(Math.sqrt(Math.min(1, h)))
}
type Visit = { node: number; score: number; estimate: number }
class Frontier {
  items: Visit[] = []
  push(v: Visit) {
    const q = this.items
    let i = q.length
    while (i > 0) {
      const parent = (i - 1) >> 1
      if (q[parent].estimate <= v.estimate) break
      q[i] = q[parent]
      i = parent
    }
    q[i] = v
  }
  pop() {
    const q = this.items,
      best = q[0],
      last = q.pop()!
    if (q.length) {
      let i = 0
      while (2 * i + 1 < q.length) {
        let child = 2 * i + 1
        if (child + 1 < q.length && q[child + 1].estimate < q[child].estimate) child++
        if (q[child].estimate >= last.estimate) break
        q[i] = q[child]
        i = child
      }
      q[i] = last
    }
    return best
  }
}
export function drivePath(points: Coord[]): DrivePath {
  const at = [0]
  let length = 0
  for (let i = 1; i < points.length; i++) {
    length += distance(...points[i - 1], ...points[i])
    at.push(length)
  }
  return { points, at, length }
}
export function planner(data: Int32Array) {
  const n = data[0]
  const lat = data.subarray(1, n + 1),
    lon = data.subarray(n + 1, 2 * n + 1)
  const offsets = data.subarray(2 * n + 1, 3 * n + 2),
    edges = data.subarray(3 * n + 2)
  if (n <= 0 || offsets[n] !== edges.length) throw Error('Invalid road graph')
  const score = new Float64Array(n),
    parent = new Int32Array(n)
  function near(p: Coord, km: number) {
    const south = 1000 * (p[0] - km / 111),
      north = 1000 * (p[0] + km / 111)
    let i = 0,
      j = n
    while (i < j) {
      const mid = (i + j) >> 1
      if (lat[mid] < south) i = mid + 1
      else j = mid
    }
    const nodes: { id: number; d: number }[] = []
    for (; i < n && lat[i] <= north; i++) {
      const d = distance(...p, lat[i] / 1000, lon[i] / 1000)
      if (d <= km) nodes.push({ id: i, d })
    }
    nodes.sort((a, b) => a.d - b.d)
    return nodes.slice(0, 12)
  }
  // Multi-source A*. Penalize gaps between the pins and the highways more
  // heavily than travel on any road, and prefer freeways over minor roads.
  function find(start: Coord, end: Coord): DrivePath | null {
    const direct = distance(...start, ...end)
    if (direct < minDriveKm) return null
    const gap = Math.min(24, direct * 0.18)
    const origins = near(start, gap),
      destinations = new Map(near(end, gap).map(({ id, d }) => [id, d]))
    if (!origins.length || !destinations.size) return null
    const todo = new Frontier()
    score.fill(Infinity)
    function visit(node: number, via: number, value: number) {
      if (value >= score[node]) return
      score[node] = value
      parent[node] = via
      const estimate = value + distance(lat[node] / 1000, lon[node] / 1000, ...end)
      todo.push({ node, score: value, estimate })
    }
    for (const { id, d } of origins) visit(id, -1, 2.6 * d)
    let finish = -1,
      best = direct * 2.25
    while (todo.items.length) {
      const v = todo.pop(),
        i = v.node
      if (v.estimate >= best) break
      if (v.score > score[i]) continue
      const remaining = destinations.get(i)
      if (remaining !== undefined && v.score + 2.6 * remaining < best) {
        finish = i
        best = v.score + 2.6 * remaining
      }
      for (let k = offsets[i]; k < offsets[i + 1]; k++) {
        const arc = edges[k],
          j = arc >>> 2
        if (score[j] <= v.score) continue
        const length = distance(lat[i] / 1000, lon[i] / 1000, lat[j] / 1000, lon[j] / 1000)
        visit(j, i, v.score + length * cost[arc & 3])
      }
    }
    if (finish < 0) return null
    const points: Coord[] = [end]
    for (let i = finish; i !== -1; i = parent[i]) points.push([lat[i] / 1000, lon[i] / 1000])
    points.push(start)
    const path = drivePath(points.reverse())
    return path.length <= direct * 1.8 ? path : null
  }
  // Solve both directions in a consistent order, even on equal-cost paths.
  const cache = new Map<string, DrivePath | null>()
  return (a: Coord, b: Coord) => {
    const reverse = a[0] > b[0] || (a[0] === b[0] && a[1] > b[1])
    const [start, end] = reverse ? [b, a] : [a, b]
    const key = start.join(',') + ';' + end.join(',')
    if (!cache.has(key)) {
      if (cache.size >= 240) cache.delete(cache.keys().next().value!)
      cache.set(key, find(start, end))
    }
    const line = cache.get(key)!
    return reverse && line ? drivePath([...line.points].reverse()) : line
  }
}
