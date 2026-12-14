import * as T from 'three'
import { makeTerrain } from './terrain'
import { introDuration, planZoom, radius, terrainSpan } from './framing'
import { distance, fmt, formatDate, legDistance, label, tripTiming, type Place, type Stop } from './data'
export type Config = {
  ratio: '16:9' | '9:16' | '1:1'
  seconds: number
  color: string
  labels: boolean
  summary: boolean
  caption: boolean
  terrain: boolean
  detail: number
  title: string
}
export const defaults: Config = {
  ratio: '9:16',
  seconds: 15,
  color: '#ffb438',
  labels: true,
  summary: true,
  caption: true,
  terrain: true,
  detail: 1,
  title: 'My journey',
}
export const aspect = (c: Config) => (c.ratio === '16:9' ? 16 / 9 : c.ratio === '1:1' ? 1 : 9 / 16)
export type View = { lon: number; lat: number; zoom: number }
export const initial: View = { lon: 0, lat: 0, zoom: 1 }
const rad = Math.PI / 180
const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n))
function smooth(x: number) {
  x = clamp(x)
  return x * x * (3 - 2 * x)
}
function point(lat: number, lon: number) {
  const c = Math.cos(lat * rad)
  return new T.Vector3(c * Math.sin(lon * rad), Math.sin(lat * rad), c * Math.cos(lon * rad))
}
const location = (p: Place) => point(p[2], p[3])
function travel(a: T.Vector3, b: T.Vector3, t: number) {
  const axis = new T.Vector3().crossVectors(a, b)
  if (axis.lengthSq() < 1e-15)
    axis.crossVectors(a, Math.abs(a.y) > 0.99 ? new T.Vector3(1, 0, 0) : new T.Vector3(0, 1, 0))
  return a.clone().applyAxisAngle(axis.normalize(), a.angleTo(b) * clamp(t))
}
// Keep the car, camera, and trailing line on the same polyline. Progress is
// measured in kilometers so dense junctions do not slow the car down.
function segmentAt(fractions: number[], t: number) {
  let lo = 0,
    hi = fractions.length
  while (lo + 1 < hi) {
    const mid = (lo + hi) >> 1
    if (fractions[mid] <= t) lo = mid
    else hi = mid
  }
  return lo
}
export function itinerary(stops: Stop[], config: Pick<Config, 'seconds' | 'summary'>) {
  const timing = tripTiming(stops, config)
  const points = stops.map((s) => location(s.place))
  let center = points.reduce((v, p) => v.add(p), new T.Vector3()).normalize()
  if (center.length() < 0.5) center = points[0] || point(24, -22)
  if (points.length > 1 && center.dot(points[0]) < 0.18) center = travel(points[0], points[1], 0.5)
  let spread = Math.max(0, ...points.map((p) => center.angleTo(p)))
  for (const stop of stops)
    if (stop.mode === 'Drive' && stop.road) {
      for (const [lat, lon] of stop.road.points)
        spread = Math.max(spread, center.angleTo(point(lat, lon)))
    }
  const regional = points.length > 1 && spread < 0.22 && spread > 0
  const overviewZoom = regional ? Math.min(1450, 0.51 / spread) : 1
  // Frame the first crossing and leave space for the route over the horizon.
  if (points.length > 1 && !regional) {
    const mid = travel(points[0], points[1], 0.5)
    const focus = travel(center, mid, 0.51)
    const look = point(
      (Math.asin(clamp(focus.y, -1, 1)) / rad) * 0.61,
      Math.atan2(focus.x, focus.z) / rad,
    )
    if (look.dot(points[0]) > 0.2 && look.dot(points[1]) > 0.2) center = look
  }
  const legs = stops.slice(1).map((dest, i) => {
    const a = points[i],
      b = points[i + 1],
      length = legDistance(stops[i], dest)
    const height = dest.mode === 'Flight' ? Math.min(0.2, length / 36000) : 0
    const road = dest.mode === 'Drive' ? dest.road : undefined
    const fractions = road
      ? road.at.map((d) => d / length)
      : Array.from({ length: 97 }, (_, k) => k / 96)
    const arc = (t: number) => travel(a, b, t).multiplyScalar(1 + height * Math.sin(Math.PI * t))
    const samples = road ? road.points.map(([lat, lon]) => point(lat, lon)) : fractions.map(arc)
    const path = road
      ? (t: number) => {
          if (t <= 0) return a.clone()
          if (t >= 1) return b.clone()
          const j = segmentAt(fractions, t)
          return travel(
            samples[j],
            samples[j + 1],
            (t - fractions[j]) / (fractions[j + 1] - fractions[j]),
          )
        }
      : arc
    const ground = road ? path : (t: number) => travel(a, b, t)
    return {
      a,
      b,
      length,
      path,
      samples,
      ground,
      fractions,
      dest,
      weight: timing.frames[i],
    }
  })
  return {
    legs,
    points,
    center,
    overviewZoom,
    stops,
    total: distance(stops),
    timing,
  }
}
type Route = ReturnType<typeof itinerary>
// Use the same route clock for the vehicle, camera and export. A small
// symmetric window rounds camera turns at stops without delaying the marker.
function positionAt(route: Route, time: number, duration: number) {
  let remaining = clamp(time, 0, duration) * 30 + 1e-8,
    index = 0
  while (index < route.legs.length - 1 && remaining >= route.legs[index].weight)
    remaining -= route.legs[index++].weight
  const leg = route.legs[index]
  const frac = leg ? clamp(remaining / leg.weight) : 0
  return { index, leg, t: smooth(frac) * 0.7 + frac * 0.3 }
}

function planCamera(route: Route, detail: number, duration: number, end: number) {
  const { center, legs, overviewZoom } = route
  const zoomAt = planZoom(legs, overviewZoom, detail, duration, end)
  const lead = introDuration(duration)
  return (time: number) => {
    if (!legs.length || time <= 0 || time >= end) return { aim: center, zoom: overviewZoom }
    const zoom = zoomAt(time)
    const focus = new T.Vector3()
    for (let k = -8; k <= 8; k++) {
      const at = clamp(time + k * 0.034, 0, duration)
      const { leg, t } = positionAt(route, at, duration)
      const weight = (1 - (k / 9) ** 2) ** 3
      focus.addScaledVector(leg.ground(t), weight)
    }
    focus.normalize()
    const { leg, t } = positionAt(route, time, duration)
    const traveler = leg.ground(t)
    // Limit the lead in screen space while looking around a bend.
    const offset = (traveler.angleTo(focus) * zoom) / 0.52
    const follow = travel(traveler, focus, offset < 1e-6 ? 1 : Math.tanh(offset) / offset)
    const mix = smooth(time / lead) * smooth((end - time) / (end - duration))
    const away = (1 - mix) * Math.min(1, overviewZoom / zoom)
    return { aim: travel(follow, center, away), zoom }
  }
}

type C = CanvasRenderingContext2D
const shaders = {
  vertexShader: `varying vec2 v;void main(){v=position.xy;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader: `
    varying vec2 v;
    uniform sampler2D earth,cloud;
    uniform vec3 east,north,front;
    uniform vec2 extent;
    void main(){
      vec2 p=v*extent;
      float r=length(p);
      vec3 light=normalize(vec3(-.46,.68,.88));
      float sun=clamp(dot(normalize(vec3(p,.01)),light)+.5,.0,1.);
      float d=max(0.,r-1.);
      vec3 sky=vec3(.018,.033,.074)+vec3(.012,.035,.091)*exp(-1.8*d);
      sky+=(.4+sun*.6)*(vec3(.028,.16,.34)*exp(-11.*d)+vec3(.09,.40,.78)*exp(-74.*d)+vec3(.38,.7,.98)*exp(-290.*d));
      if(r>1.0){gl_FragColor=vec4(sky,1.);return;}
      vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
      vec3 w=normalize(east*n.x+north*n.y+front*n.z);
      vec2 uv=vec2(.5+atan(w.x,w.z)/6.2831853,.5+asin(clamp(w.y,-1.,1.))/3.14159265);
      // The longitude jumps by 1 at the date line. Wrap derivatives too.
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      dx.x-=floor(dx.x+.5);dy.x-=floor(dy.x+.5);
      vec3 tex=textureGrad(earth,uv,dx,dy).rgb;
      float water=smoothstep(.015,.13,tex.b-tex.r);
      vec3 col=pow(tex,vec3(.88))*vec3(1.16,1.19,1.08);
      col=mix(col,col*vec3(.38,.9,1.06)+vec3(.005,.060,.115),water);
      // Fade atmospheric lighting to the terrain shader's starting color
      // before handing the view from the sphere to the displaced mesh.
      vec3 ground=col;
      float clouds=textureGrad(cloud,uv,dx,dy).r;
      col=mix(col,vec3(.94,.98,1.),clouds*.48);
      float diffuse=smoothstep(-.47,.95,dot(n,light));
      col*=.29+.8*diffuse;
      col+=vec3(.018,.056,.13)*(1.-diffuse);
      float rim=pow(1.-n.z,2.9);
      col+=vec3(.095,.42,.82)*rim*(.48+.68*sun)+vec3(.64,.83,1.)*pow(1.-n.z,15.);
      float span=min(extent.x,extent.y)*12742.;
      gl_FragColor=vec4(mix(ground,col,smoothstep(${terrainSpan.toFixed(1)},4650.,span)),1.);
    }`,
}
function plane(c: C, x: number, y: number, angle: number, size: number) {
  c.save()
  c.translate(x, y)
  c.rotate(angle)
  c.scale(size / 60, size / 60)
  c.shadowColor = '#06102c'
  c.shadowBlur = 6
  c.shadowOffsetY = 2
  const body = new Path2D(
    'M31 0 Q30 -4 20 -4 L8 -4 -6 -26 -10 -27 -4 -4 -19 -3 -26 -11 -29 -11 -26 0 -29 11 -26 11 -19 3 -4 4 -10 27 -6 26 8 4 20 4 Q30 4 31 0Z',
  )
  c.fillStyle = 'white'
  c.fill(body)
  c.shadowColor = 'transparent'
  c.fillStyle = '#bccbe3'
  for (const i of [-1, 1]) {
    c.beginPath()
    c.roundRect(-2, i * 13 - 1.8, 9, 3.6, 1.5)
    c.fill()
  }
  const grad = c.createLinearGradient(0, -4, 0, 4)
  grad.addColorStop(0, '#edf5ff')
  grad.addColorStop(0.43, '#fff')
  grad.addColorStop(1, '#b6c8df')
  c.fillStyle = grad
  c.beginPath()
  c.ellipse(2, 0, 29, 4, 0, 0, 7)
  c.fill()
  c.fillStyle = '#142b4f'
  c.beginPath()
  c.ellipse(24, 0, 1.1, 2.3, 0, 0, 7)
  c.fill()
  c.restore()
}
function text(c: C, msg: string, x: number, y: number, font: number, max: number) {
  c.save()
  c.fillStyle = '#fff'
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = '700 ' + font + 'px Inter, sans-serif'
  c.shadowColor = '#000'
  c.shadowBlur = font * 0.36
  c.shadowOffsetY = font * 0.08
  c.fillText(msg, x, y, max)
  c.restore()
}
function starField() {
  let seed = 75213
  function rand() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: 1600 }, () => [rand(), rand(), rand() ** 4, rand()])
}
const stars = starField()
export async function createRenderer() {
  const gl = new T.WebGLRenderer({ antialias: false, alpha: false, preserveDrawingBuffer: true })
  const load = (file: string) => new T.TextureLoader().loadAsync('./' + file)
  const [earth, cloud] = await Promise.all([
    load(gl.capabilities.maxTextureSize >= 8192 ? 'earth.jpg' : 'earth-small.jpg'),
    load('clouds.png'),
  ])
  earth.wrapS = cloud.wrapS = T.RepeatWrapping
  earth.anisotropy = Math.min(4, gl.capabilities.getMaxAnisotropy())
  const terrain = makeTerrain(earth, gl)
  const u = {
    earth: { value: earth },
    cloud: { value: cloud },
    east: { value: new T.Vector3() },
    north: { value: new T.Vector3() },
    front: { value: new T.Vector3() },
    extent: { value: new T.Vector2() },
  }
  const scene = new T.Scene(),
    camera = new T.Camera()
  const geometry = new T.PlaneGeometry(2, 2)
  const material = new T.ShaderMaterial({ ...shaders, uniforms: u })
  const screen = new T.Mesh(geometry, material)
  screen.frustumCulled = false
  scene.add(screen)
  let plan:
    { route: Route; detail: number; end: number; sample: ReturnType<typeof planCamera> } | undefined
  function draw(
    canvas: HTMLCanvasElement,
    route: Route,
    config: Config,
    time: number,
    cover = false,
    view = initial,
  ) {
    const c = canvas.getContext('2d', { alpha: false })!
    const W = canvas.width,
      H = canvas.height,
      w = W / 2,
      h = H / 2
    const { stops, legs, points } = route
    const { end, duration } = route.timing
    const position = positionAt(route, time, duration)
    const { index, leg } = position
    const t = cover ? 0.46 : position.t
    if (!plan || plan.route !== route || plan.detail !== config.detail || plan.end !== end) {
      plan = {
        route,
        detail: config.detail,
        end,
        sample: planCamera(route, config.detail, duration, end),
      }
    }
    const { aim, zoom } = plan.sample(cover ? 0 : time)
    const lon = Math.atan2(aim.x, aim.z) / rad + view.lon,
      lat = clamp(Math.asin(clamp(aim.y, -1, 1)) / rad + view.lat, -89.98, 89.98)
    const front = u.front.value.copy(point(lat, lon)),
      east = u.east.value.copy(point(0, lon + 90)),
      north = u.north.value.crossVectors(front, east).normalize()
    const poster = cover && config.ratio === '16:9'
    const size = poster ? Math.min(W * 0.89, H * 0.835) : Math.min(W, H)
    const scale = size / 600
    const R = size * (W < H ? 0.434 : 0.459) * zoom * view.zoom
    u.extent.value.set(w / R, h / R)
    if (gl.domElement.width !== W || gl.domElement.height !== H) gl.setSize(W, H, false)
    if (gl.getContext().isContextLost()) throw Error('Graphics memory unavailable. Reload and try 720p.')
    canvas.dataset.zoom = String(zoom)
    const projectTerrain = terrain.render(front, east, north, u.extent.value, lat, lon, config.terrain)
    if (!projectTerrain) gl.render(scene, camera)
    const project = (v: T.Vector3, flightHeight?: number) => {
      const x = v.dot(east),
        y = v.dot(north),
        z = v.dot(front)
      if (
        projectTerrain &&
        z > 0 &&
        Math.abs(x) < 4 * u.extent.value.x &&
        Math.abs(y) < 4 * u.extent.value.y
      ) {
        const p = projectTerrain.project(v, x, y, flightHeight)
        return { x: w + R * p.x, y: h - R * p.y, z }
      }
      return { x: w + R * x, y: h - R * y, z }
    }
    c.drawImage(gl.domElement, 0, 0, W, H)
    c.save()
    if (zoom < 3)
      for (const [sx, sy, ss, sa] of stars) {
        const x = sx * W,
          y = sy * H
        if ((x - w) ** 2 + (y - h) ** 2 < R * R * 1.01) continue
        c.fillStyle = sa > 0.6 ? '#d4ecff' : '#a0c9ff'
        c.globalAlpha = 0.16 + sa * 0.62
        const r = scale * (0.35 + ss * 1.2)
        c.fillRect(x, y, r, r)
      }
    c.restore()
    const summary = time >= end && config.summary && !cover
    const overview = cover || time >= duration
    const color = config.color
    // Aircraft follow a smooth arc between airport elevations. Only surface
    // modes should follow each ridge and valley along the way.
    const endpoints = projectTerrain ? points.map(projectTerrain.height) : []
    const onLeg = (v: T.Vector3, j: number, f: number) =>
      project(
        v,
        projectTerrain && legs[j].dest.mode === 'Flight'
          ? endpoints[j] * (1 - f) + endpoints[j + 1] * f
          : undefined,
      )
    const active = leg ? onLeg(leg.path(t), index, t) : null
    c.lineJoin = 'round'
    c.lineCap = 'round'
    for (let j = 0; j < legs.length; j++) {
      const l = legs[j]
      if (!overview && j > index) break
      c.save()
      c.globalAlpha = overview || j === index ? 1 : 0.74
      c.beginPath()
      let visible = false
      const last = !overview && j === index ? segmentAt(l.fractions, t) : l.samples.length - 1
      // Cull distant paths before canvas tessellates their strokes.
      if (
        zoom > 10 &&
        Math.min(front.angleTo(l.a), front.angleTo(l.b)) >
          l.length / radius + 5 * Math.max(u.extent.value.x, u.extent.value.y)
      ) {
        c.restore()
        continue
      }
      for (let i = 0; i <= last; i++) {
        const p = onLeg(l.samples[i], j, l.fractions[i])
        if (p.z < 0) {
          visible = false
          continue
        }
        if (visible) c.lineTo(p.x, p.y)
        else c.moveTo(p.x, p.y)
        visible = true
      }
      if (last < l.samples.length - 1 && active && visible && active.z > 0) c.lineTo(active.x, active.y)
      if (l.dest.mode === 'Hike') c.setLineDash([3 * scale, 5 * scale])
      c.strokeStyle = 'rgba(6,10,25,.6)'
      c.lineWidth = 4.8 * scale
      c.stroke()
      c.strokeStyle = color
      c.shadowColor = color
      c.shadowBlur = 6 * scale
      c.lineWidth = 3.1 * scale
      c.stroke()
      c.restore()
    }
    const projected = points.map((p) => project(p))
    const labels: { x: number; y: number; dx: number; dy: number }[] = []
    const shown = new Set<string>()
    const order = Array.from(points.keys()).reverse()
    if (!overview) order.sort((a, b) => Math.abs(a - index - 1) - Math.abs(b - index - 1))
    for (const i of order) {
      const { x, y, z } = projected[i]
      if (z < 0 || (!overview && i > index + 1) || x < 0 || y < 0 || x > W || y > H) continue
      c.save()
      c.shadowBlur = 6 * scale
      c.shadowColor = '#04112c'
      c.beginPath()
      c.arc(x, y, 6 * scale, 0, Math.PI * 2)
      c.fillStyle = color
      c.fill()
      c.lineWidth = 2.6 * scale
      c.strokeStyle = '#fff'
      c.stroke()
      c.restore()
      if (!config.labels || summary || (!overview && i < index) || labels.length >= 10) continue
      const msg = label(stops[i].place)
      const place = stops[i].place
      const id = [msg, place[2], place[3]].join('|')
      if (shown.has(id)) continue
      const fs = (W < H ? 23 : 18) * scale
      c.font = '700 ' + fs + 'px Inter, sans-serif'
      const dx = Math.min(c.measureText(msg).width / 2, W * 0.18) + 9 * scale,
        dy = fs * 0.87
      const side = x < w ? -1 : 1
      const offsets = [
        [side * (dx + 7 * scale), 0],
        [0, -dy - 12 * scale],
        [0, dy + 12 * scale],
        [-side * (dx + 7 * scale), 0],
      ]
      for (const [ox, oy] of offsets) {
        const tx = x + ox,
          ty = y + oy
        if (tx < dx + scale * 5 || tx > W - dx - scale * 5 || ty < dy || ty > H - dy) continue
        if (labels.some((l) => Math.abs(tx - l.x) < dx + l.dx && Math.abs(ty - l.y) < dy + l.dy))
          continue
        if (
          projected.some(
            (p) => p.z >= 0 && Math.abs(tx - p.x) < dx + 4 * scale && Math.abs(ty - p.y) < dy,
          )
        )
          continue
        shown.add(id)
        labels.push({ x: tx, y: ty, dx, dy })
        c.save()
        c.fillStyle = 'rgba(6,16,35,.84)'
        c.beginPath()
        c.roundRect(tx - dx, ty - dy, 2 * dx, 2 * dy, 8 * scale)
        c.fill()
        c.restore()
        text(c, msg, tx, ty, fs, 2 * dx - 14 * scale)
        break
      }
    }
    if (active && leg && active.z > 0 && (!overview || cover)) {
      const next = onLeg(leg.path(Math.min(1, t + 0.005)), index, Math.min(1, t + 0.005)),
        prev = onLeg(leg.path(Math.max(0, t - 0.005)), index, Math.max(0, t - 0.005))
      const angle = Math.atan2(next.y - prev.y, next.x - prev.x)
      if (leg.dest.mode === 'Flight') plane(c, active.x, active.y, angle, scale * 53)
      else
        text(
          c,
          { Train: '🚆', Drive: '🚙', Hike: '🚶', Ferry: '⛴️', Bus: '🚌', Bike: '🚲' }[leg.dest.mode],
          active.x,
          active.y,
          scale * 40,
          scale * 60,
        )
    }
    if (leg && !cover && config.caption && !overview) {
      const shade = c.createLinearGradient(0, 0, 0, H)
      shade.addColorStop(0, '#0108197d')
      shade.addColorStop(0.19, '#01081900')
      shade.addColorStop(0.7, '#01081900')
      shade.addColorStop(1, '#010819a6')
      c.fillStyle = shade
      c.fillRect(0, 0, W, H)
      const date = formatDate(leg.dest.date, true)
      if (date) text(c, date.toUpperCase(), w, H * 0.072, scale * 16, W * 0.8)
      text(
        c,
        label(stops[index].place) + '  →  ' + label(leg.dest.place),
        w,
        H * 0.86,
        scale * 26,
        W * 0.9,
      )
      text(
        c,
        leg.dest.mode + '   ·   ' + fmt(leg.length * t) + ' km',
        w,
        H * 0.916,
        scale * 17,
        W * 0.86,
      )
    }
    if (summary) {
      c.fillStyle = 'rgba(4,12,29,.50)'
      c.fillRect(0, 0, W, H)
      text(c, config.title || 'My journey', w, h - 45 * scale, scale * 47, W * 0.86)
      text(c, fmt(route.total) + ' km', w, h + 17 * scale, scale * 31, W * 0.85)
      text(
        c,
        stops.length + ' stops    ·    ' + legs.length + ' legs',
        w,
        h + 62 * scale,
        scale * 20,
        W * 0.8,
      )
    }
  }
  return {
    draw,
    prepare(route: Route) {
      return terrain.prepare(
        route.stops,
        route.legs.map((l) => l.length),
      )
    },
    dispose() {
      terrain.dispose()
      geometry.dispose()
      material.dispose()
      earth.dispose()
      cloud.dispose()
      gl.dispose()
    },
  }
}
export type Renderer = Awaited<ReturnType<typeof createRenderer>>
