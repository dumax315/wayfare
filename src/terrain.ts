import * as T from 'three'
import {
  type MapLayer,
  mapAt,
  overviewMaps,
  areaMaps,
  layersFor,
  imageryWeights,
  terrainSpan,
  bayWide,
  sfAerial,
  covers,
  ease,
  radius,
  regions,
  regionAt,
  tileKey,
} from './framing'
import type { Stop } from './data'

type Grid = {
  samples: Uint8Array
  width: number
  height: number
  map: T.DataTexture
  bounds: T.Vector4
  photo?: T.Texture
  wide?: T.Texture
  aerial?: T.Texture
}
const degrees = 180 / Math.PI
const base = './terrain/'

async function imagery(file: string) {
  const photo = await new T.TextureLoader().loadAsync(base + file)
  photo.flipY = false
  photo.anisotropy = 2
  return photo
}
async function fetchGrid(key: string): Promise<Grid> {
  const region = regions.find((r) => r.key === key)
  const image = new Image()
  image.src = base + key + '.png'
  await image.decode()
  const width = image.naturalWidth,
    height = image.naturalHeight
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')!
  ctx.drawImage(image, 0, 0)
  const rgba = ctx.getImageData(0, 0, width, height).data
  const samples = new Uint8Array(width * height)
  for (let i = 0; i < samples.length; i++) samples[i] = rgba[4 * i]
  canvas.width = canvas.height = 1
  const map = new T.DataTexture(samples, width, height, T.RedFormat)
  map.magFilter = map.minFilter = T.LinearFilter
  if (key === 'world') map.wrapS = T.RepeatWrapping
  map.needsUpdate = true
  const bounds = new T.Vector4(-180, 90, 360, 180)
  if (!region && key !== 'world')
    bounds.set(-184 + (+key % 12) * 30, 94 - Math.floor(+key / 12) * 30, 38, 38)
  let photo: T.Texture | undefined
  if (region) {
    bounds.set(region.left, region.top, region.width, region.height)
    photo = await imagery(region.photo).catch(() => undefined)
  }
  const wide = key === 'bay' ? await imagery('bay-wide.webp').catch(() => undefined) : undefined
  return { samples, width, height, map, bounds, photo, wide }
}

// Keep CPU projection of pins and paths synchronized with the vertex shader.
// Images contain round(2.7 * sqrt(elevation in meters)), north at the top.
function heightAt(g: Grid, lon: number, lat: number, under = 0): number {
  const { width: w, height: h, bounds: b, samples: a } = g
  const u = ((lon - b.x + 720) % 360) / b.z,
    v = (b.y - lat) / b.w
  const weight = b.z === 360 ? 1 : ease(Math.min(u, 1 - u, v, 1 - v) * 12)
  if (!weight) return under
  const x = u * w - 0.5,
    y = Math.max(0, Math.min(h - 1, v * h - 0.5))
  const i = Math.floor(x),
    j = Math.floor(y)
  const x0 = (i + w) % w,
    x1 = (i + 1) % w,
    y0 = j * w,
    y1 = Math.min(j + 1, h - 1) * w
  const p = x - i,
    q = y - j
  const sample =
    (a[y0 + x0] * (1 - p) + a[y0 + x1] * p) * (1 - q) + (a[y1 + x0] * (1 - p) + a[y1 + x1] * p) * q
  return under + ((sample * sample) / 7290 - under) * weight
}

const common = `
uniform sampler2D worldDEM, tileDEM, regionDEM;
uniform vec4 tileBox,regionBox;
uniform vec3 east,north,front;
uniform vec2 extent;
uniform float tilt,strength,datum,depthScale,perspective,detailWeight;
varying vec3 ground, terrainNormal;
varying vec2 ll;
const float deg=57.295779513;
vec2 coords(vec2 loc,vec4 bounds){
  // Preserve sub-street precision near the center of a close-up.
  float x=loc.x-bounds.x;
  if(x<0.) x+=360.;
  if(x>=360.) x-=360.;
  return vec2(x,bounds.y-loc.y)/bounds.zw;
}
float fade(vec2 uv){
  return smoothstep(0.,1./12.,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
}
float meters(sampler2D dem,vec2 uv){
  float value=texture2D(dem,uv).r*(255./2.7);
  return value*value*.001;
}
`
const vertexShader =
  common +
  `
float heightKm(vec2 coord){
  vec2 t=coords(coord,tileBox),r=coords(coord,regionBox);
  float alt=meters(worldDEM,vec2(coord.x/360.+.5,.5-coord.y/180.));
  if(tileBox.z<360.) alt=mix(alt,meters(tileDEM,t),fade(t));
  if(regionBox.z<360.) alt=mix(alt,meters(regionDEM,r),fade(r)*detailWeight);
  return alt;
}
void main(){
  // Build a tangent grid around the camera, reproject each vertex to the globe,
  // then displace it before pitching the view. The extra border covers the far edge.
  float ct=cos(tilt),st=sin(tilt);
  vec2 xy=position.xy*extent*vec2(1.32,1.58/ct);
  vec3 n=east*xy.x+north*xy.y+front*sqrt(max(0.,1.-dot(xy,xy)));
  ll=vec2(atan(n.x,n.z),asin(clamp(n.y,-1.,1.)))*deg;
  float z=(heightKm(ll)-datum)*strength;
  // Interpolate central-difference normals. Sampling at the mesh footprint
  // prevents tiny ridges from shimmering when the camera is moving.
  float stepSize=max(0.000009,min(extent.x,extent.y)*.012);
  vec2 dx=vec2(stepSize*deg/max(.01,cos(ll.y/deg)),0.);
  vec2 dy=vec2(0.,stepSize*deg);
  terrainNormal=normalize(vec3((heightKm(ll-dx)-heightKm(ll+dx))*strength,
      (heightKm(ll-dy)-heightKm(ll+dy))*strength,2.*stepSize));
  ground=vec3(xy,z);
  float depth=-xy.y*st+z*ct;
  gl_Position=vec4(xy.x/extent.x,(xy.y*ct+z*st)/extent.y,-depth/depthScale,1.-perspective*depth);
  // Interpolate a continuous longitude even when crossing the date line.
  float center=atan(front.x,front.z)*deg;
  if(ll.x-center>180.) ll.x-=360.;
  if(ll.x-center< -180.) ll.x+=360.;
}`
const fragmentShader =
  common +
  `
uniform sampler2D earth,detail,aerial,wide,overviewMap,areaMap;
uniform vec4 overviewBox,areaBox;
uniform float overviewWeight,areaWeight;
uniform vec4 wideBox;
uniform bool hasWide,hasDetail;
uniform vec4 aerialBox;
uniform float aerialMix;
uniform float blend;
float feather(vec2 uv,float border){
  vec2 d=min(uv,1.-uv);
  return smoothstep(0.,border,d.x)*smoothstep(0.,border,d.y);
}
vec3 blueMarble(vec3 tex){
  float water=smoothstep(.015,.13,tex.b-tex.r);
  vec3 col=pow(tex,vec3(.88))*vec3(1.16,1.19,1.08);
  return mix(col,col*vec3(.38,.9,1.06)+vec3(.005,.060,.115),water);
}
void main(){
  vec2 uv=vec2(ll.x/360.+.5,ll.y/180.+.5);
  vec3 tex=texture2D(earth,uv).rgb;
  vec3 col=blueMarble(tex);
  // Use the same color transform on global and regional Blue Marble data.
  // As the camera approaches, match the water to the coastal mosaics.
  if(overviewWeight>0.){
    vec2 p=coords(ll,overviewBox);
    vec3 raw=texture2D(overviewMap,clamp(p,0.,1.)).rgb;
    vec3 coarse=blueMarble(raw);
    float water=max(smoothstep(.05,.19,raw.b-raw.r),
      (1.-smoothstep(.028,.085,raw.g))*smoothstep(.002,.025,raw.b-raw.r));
    coarse=mix(coarse,vec3(.155,.30,.40),water*areaWeight);
    col=mix(col,coarse,feather(p,.16)*overviewWeight);
  }
  if(areaWeight>0.){
    vec2 p=coords(ll,areaBox);
    vec3 area=texture2D(areaMap,clamp(p,0.,1.)).rgb;
    vec3 color=pow(area,vec3(.83))*vec3(1.12,1.14,1.06);
    // Bring in fine features before shifting the overall color. A filtered
    // mip level separates local contrast from regional color differences.
    vec3 avg=texture2D(areaMap,clamp(p,0.,1.),2.5).rgb;
    float weight=feather(p,.24)*areaWeight;
    col=mix(col,color,weight)+(area-avg)*weight*(1.-weight)*1.65;
  }
  // The oblique portrait view reaches well beyond the central DEM.
  // A lighter outer mosaic covers the far shore without stretching the city.
  if(hasWide){
    vec2 outerUV=coords(ll,wideBox);
    vec3 outerTex=texture2D(wide,clamp(outerUV,0.,1.)).rgb;
    float edge=min(min(outerUV.x,outerUV.y),min(1.-outerUV.x,1.-outerUV.y));
    col=mix(col,pow(outerTex,vec3(.87))*vec3(1.04,1.08,1.12),smoothstep(0.,.026,edge)*blend);
  }
  vec2 r=coords(ll,regionBox);
  float regional=hasDetail?feather(r,hasWide?.083:.19):0.;
  vec3 closer=texture2D(detail,clamp(r,0.,1.)).rgb;
  vec3 regionalColor=hasWide?pow(closer,vec3(.87))*vec3(1.04,1.08,1.12):pow(closer,vec3(.83))*vec3(1.12,1.14,1.06);
  col=mix(col,regionalColor,regional*(hasWide?blend:detailWeight));
  // Fade across both the edge of the aerial footprint and zoom levels.
  if(aerialMix>0.){
    vec2 a=coords(ll,aerialBox);
    vec3 ortho=texture2D(aerial,clamp(a,0.,1.)).rgb;
    vec3 graded=pow(ortho,vec3(.98))*vec3(1.04,1.06,1.10);
    // Prefer the seamless satellite mosaic over flight strips on open water.
    float land=smoothstep(0.,.013,texture2D(regionDEM,r).r);
    col=mix(col,graded,fade(a)*aerialMix*land);
  }
  vec3 normal=normalize(terrainNormal);
  float slope=dot(normal,normalize(vec3(-.65,.56,.69)));
  float illum=clamp(.48+.94*slope,.38,1.43);
  vec3 lit=col*illum+vec3(.018,.043,.08)*(1.-max(slope,0.));
  lit=mix(lit,vec3(.52,.69,.85),smoothstep(-.4,1.6,ground.y/extent.y)*.22);
  gl_FragColor=vec4(mix(col,lit,blend),1.);
}`

export function makeTerrain(earth: T.Texture, gl: T.WebGLRenderer) {
  const grids = new Map<string, Grid>()
  const images = new Map<string, T.Texture>()
  let needed = new Set<string>()
  const pending = new Map<string, Promise<void>>()
  const scene = new T.Scene()
  const camera = new T.Camera()
  const geo = new T.PlaneGeometry(2, 2, 320, 320)
  const uniforms = {
    earth: { value: earth },
    worldDEM: { value: earth },
    tileDEM: { value: earth },
    regionDEM: { value: earth },
    overviewMap: { value: earth },
    areaMap: { value: earth },
    overviewBox: { value: new T.Vector4() },
    areaBox: { value: new T.Vector4() },
    overviewWeight: { value: 0 },
    areaWeight: { value: 0 },
    detailWeight: { value: 0 },
    detail: { value: earth },
    aerial: { value: earth },
    wide: { value: earth },
    hasWide: { value: false },
    hasDetail: { value: false },
    wideBox: { value: new T.Vector4(bayWide.left, bayWide.top, bayWide.width, bayWide.height) },
    aerialBox: { value: new T.Vector4(sfAerial.left, sfAerial.top, sfAerial.width, sfAerial.height) },
    aerialMix: { value: 0 },
    tileBox: { value: new T.Vector4() },
    regionBox: { value: new T.Vector4() },
    east: { value: new T.Vector3() },
    north: { value: new T.Vector3() },
    front: { value: new T.Vector3() },
    extent: { value: new T.Vector2() },
    tilt: { value: 0 },
    strength: { value: 0 },
    datum: { value: 0 },
    depthScale: { value: 0 },
    perspective: { value: 0 },
    blend: { value: 0 },
  }
  const mat = new T.ShaderMaterial({ uniforms, vertexShader, fragmentShader, side: T.DoubleSide })
  const mesh = new T.Mesh(geo, mat)
  mesh.frustumCulled = false
  scene.add(mesh)
  let disposed = false
  function release(g: Grid) {
    g.map.dispose()
    g.photo?.dispose()
    g.aerial?.dispose()
    g.wide?.dispose()
  }
  function load(key: string) {
    if (grids.has(key)) return
    if (!pending.has(key)) {
      const task = fetchGrid(key)
        .then((g) => {
          if (disposed) {
            release(g)
            return
          }
          // Upload before playback so the first close-up does not stall.
          gl.initTexture(g.map)
          if (g.photo) gl.initTexture(g.photo)
          if (g.wide) gl.initTexture(g.wide)
          grids.set(key, g)
          if (grids.size > 9 + regions.length) {
            const first = [...grids.keys()].find((k) => /^\d+$/.test(k))!
            release(grids.get(first)!)
            grids.delete(first)
          }
        })
        .catch(() => {
          console.warn('Terrain layer unavailable', key)
        })
        .finally(() => pending.delete(key))
      pending.set(key, task)
    }
    return pending.get(key)
  }
  function loadImage(file: string) {
    if (!needed.has(file) || images.has(file)) return
    if (!pending.has(file)) {
      pending.set(
        file,
        imagery(file)
          .then((t) => {
            if (disposed || !needed.has(file)) t.dispose()
            else {
              gl.initTexture(t)
              images.set(file, t)
            }
          })
          .catch(() => console.warn('Regional imagery unavailable', file))
          .finally(() => pending.delete(file)),
      )
    }
    return pending.get(file)
  }
  async function prepare(stops: Stop[], lengths: number[]) {
    const keys = new Set<string>()
    const nearby = new Set<string>()
    let downtown = false
    for (let i = 0; i < lengths.length; i++) {
      if (lengths[i] > 900) continue
      for (const {
        place: [, , lat, lon],
      } of stops.slice(i, i + 2)) {
        const reg = regionAt(lat, lon)
        // Long crossings cannot reach the resolution of the Bay Area layers.
        if (reg && (reg.key !== 'bay' || (lengths[i] < 240 && covers(bayWide, lat, lon))))
          nearby.add(reg.key)
        if (lengths[i] < 24 && covers(sfAerial, lat, lon, 0.05)) downtown = true
        if (keys.size < 8) keys.add(tileKey(lat, lon))
      }
    }
    const layers = layersFor(
      stops.map(({ place }) => [place[2], place[3]]),
      lengths,
    )
    needed = new Set(layers.map((l) => l.file))
    for (const [file, image] of images)
      if (!needed.has(file)) {
        image.dispose()
        images.delete(file)
      }
    if (!keys.size) return
    const jobs = [
      ...['world', ...nearby, ...keys].map((key) => () => load(key)),
      ...layers.map(
        ({ file }) =>
          () =>
            loadImage(file),
      ),
    ]
    // Decode only two grids at once to bound transient memory on phones.
    for (let i = 0; i < jobs.length; i += 2) await Promise.all(jobs.slice(i, i + 2).map((run) => run()))
    const bay = grids.get('bay')
    if (bay && downtown && !bay.aerial) {
      if (!pending.has('sf')) {
        pending.set(
          'sf',
          imagery('sf.webp')
            .then((photo) => {
              if (disposed) return photo.dispose()
              gl.initTexture(photo)
              bay.aerial = photo
            })
            .catch(() => console.warn('Aerial imagery unavailable'))
            .finally(() => pending.delete('sf')),
        )
      }
      await pending.get('sf')
    }
  }
  function render(
    front: T.Vector3,
    east: T.Vector3,
    north: T.Vector3,
    extent: T.Vector2,
    lat: number,
    lon: number,
    tilted: boolean,
  ) {
    const world = grids.get('world')
    const short = Math.min(extent.x, extent.y),
      long = Math.max(extent.x, extent.y)
    const span = short * 2 * radius
    if (!world || span >= terrainSpan) return null
    const tile = grids.get(tileKey(lat, lon)) || world
    // Keep detailed imagery bound until its entire footprint has left the
    // tilted frame. Dropping it at the center boundary causes a visible flash.
    const visibleRegion = regionAt(lat, lon, Math.max(0.6, long * degrees * 2.7))
    const local = grids.get(visibleRegion?.key || '') || world
    const weights = imageryWeights(span)
    const relief = local.wide ? 1 : weights.detail
    const elevation = (x: number, y: number) => {
      let a = heightAt(world, x, y)
      if (tile !== world) a = heightAt(tile, x, y, a)
      if (local !== world && relief > 0) a += (heightAt(local, x, y, a) - a) * relief
      return a
    }
    const blend = ease(Math.log(1650 / span) / Math.log(1650 / 145))
    const tilt = tilted ? blend * 0.74 : 0
    const strength = tilted ? (blend * Math.min(7, 1.26 + span * 0.027)) / radius : 0
    // A small neighborhood keeps the camera height stable over valleys.
    const step = span / 1300
    const datum =
      (2 * elevation(lon, lat) +
        elevation(lon + step, lat) +
        elevation(lon - step, lat) +
        elevation(lon, lat + step) +
        elevation(lon, lat - step)) /
      6
    const perspective = tilted ? blend / (long * 5.5) : 0
    const u = uniforms
    u.east.value.copy(east)
    u.north.value.copy(north)
    u.front.value.copy(front)
    u.extent.value.copy(extent)
    u.worldDEM.value = world.map
    u.tileDEM.value = tile.map
    u.regionDEM.value = local.map
    u.tileBox.value.copy(tile.bounds)
    u.regionBox.value.copy(local.bounds)
    function bind(layers: MapLayer[], padding: number, box: T.Vector4, texture: { value: T.Texture }) {
      const match = mapAt(layers, lat, lon, padding)
      const photo = match && images.get(match.layer.file)
      texture.value = photo || earth
      if (!match || !photo) return 0
      const { left, top, width, height } = match.layer
      box.set(left, top, width, height)
      return match.opacity
    }
    u.overviewWeight.value =
      bind(overviewMaps, 14, u.overviewBox.value, u.overviewMap) * weights.overview
    u.areaWeight.value = bind(areaMaps, 4.5, u.areaBox.value, u.areaMap) * weights.area
    u.detailWeight.value = relief
    u.detail.value = local.photo || earth
    u.hasWide.value = !!local.wide
    u.hasDetail.value = !!local.photo
    u.wide.value = local.wide || earth
    u.aerial.value = local.aerial || earth
    u.aerialMix.value = local.aerial ? ease((32 - span) / 19) : 0
    u.strength.value = strength
    u.tilt.value = tilt
    u.datum.value = datum
    u.perspective.value = perspective
    u.depthScale.value = 5 * long
    u.blend.value = blend
    gl.render(scene, camera)
    const cos = Math.cos(tilt),
      sin = Math.sin(tilt)
    const height = (v: T.Vector3) =>
      elevation(
        Math.atan2(v.x, v.z) * degrees,
        Math.asin(Math.max(-1, Math.min(1, v.y / v.length()))) * degrees,
      )
    const project = (v: T.Vector3, x: number, y: number, flightHeight?: number) => {
      const length = v.length()
      const ground = flightHeight ?? height(v)
      const alt = (ground - datum) * strength + Math.max(0, length - 1) * blend
      const scale = 1 / Math.max(0.35, 1 - (-y * sin + alt * cos) * perspective)
      return { x: x * scale, y: (y * cos + alt * sin) * scale }
    }
    return { height, project }
  }
  return {
    prepare,
    render,
    dispose() {
      disposed = true
      images.forEach((t) => t.dispose())
      images.clear()
      grids.forEach(release)
      grids.clear()
      geo.dispose()
      mat.dispose()
    },
  }
}
