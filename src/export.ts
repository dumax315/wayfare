import {
  BufferTarget,
  CanvasSource,
  Mp4OutputFormat,
  Output,
  WebMOutputFormat,
  canEncodeVideo,
} from 'mediabunny'
import { aspect, type Config, type Renderer, itinerary } from './globe'
import type { Stop } from './data'
import { worldCoverCredit, layersFor, areaMaps } from './framing'

export async function renderMovie(
  renderer: Renderer,
  stops: Stop[],
  config: Config,
  quality: number,
  signal: AbortSignal,
  update: (p: number) => void,
) {
  const route = itinerary(stops, config),
    canvas = document.createElement('canvas')
  const wide = aspect(config) > 1,
    long = quality === 1080 ? 1920 : 1280
  const width = (canvas.width = wide ? long : quality),
    height = (canvas.height = aspect(config) < 1 ? long : quality)
  const bitrate = quality === 1080 ? 10_000_000 : 5_000_000
  const settings = { width, height, bitrate, frameRate: 30 }
  const codec = (await canEncodeVideo('avc', settings))
    ? 'avc'
    : (await canEncodeVideo('vp9', settings))
      ? 'vp9'
      : (await canEncodeVideo('vp8', settings))
        ? 'vp8'
        : null
  if (!codec)
    throw Error(
      'Your browser has no compatible encoder at this size. Try 720p or use a current version of Chrome or Safari over HTTPS.',
    )
  const mp4 = codec === 'avc'
  const output = new Output({
    format: mp4 ? new Mp4OutputFormat() : new WebMOutputFormat(),
    target: new BufferTarget(),
  })
  const maps = layersFor(
    stops.map(({ place }) => [place[2], place[3]]),
    route.legs.map((l) => l.length),
  )
  if (maps.some((layer) => areaMaps.includes(layer))) {
    output.setMetadataTags({
      comment:
        worldCoverCredit +
        '. Regional imagery resampled and color mapped. https://esa-worldcover.org/en/data-access · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/',
    })
  }
  const source = new CanvasSource(canvas, { codec, bitrate, keyFrameInterval: 2 })
  output.addVideoTrack(source, { frameRate: 30 })
  await renderer.prepare(route)
  signal.throwIfAborted()
  const frames = config.seconds * 30
  await output.start()
  try {
    for (let f = 0; f < frames; f++) {
      signal.throwIfAborted()
      renderer.draw(canvas, route, config, f / 30)
      await source.add(f / 30, 1 / 30)
      if (f % 3 === 0) {
        update((f + 1) / frames)
        await new Promise((resolve) => setTimeout(resolve, 0))
      }
    }
    source.close()
    await output.finalize()
    signal.throwIfAborted()
    const type = mp4 ? 'mp4' : 'webm'
    return { blob: new Blob([output.target.buffer!], { type: 'video/' + type }), type }
  } catch (err) {
    if (output.state === 'started') await output.cancel().catch(() => {})
    throw err
  } finally {
    canvas.width = canvas.height = 1
  }
}
