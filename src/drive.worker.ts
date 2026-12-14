import { planner, type Coord } from './roads'

let network: Promise<ReturnType<typeof planner>> | undefined
async function load(url: string) {
  const response = await fetch(url)
  if (!response.ok || !response.body) throw Error('Road data unavailable')
  const stream = response.body.pipeThrough(new DecompressionStream('gzip'))
  return planner(new Int32Array(await new Response(stream).arrayBuffer()))
}

self.onmessage = async ({
  data,
}: {
  data: { url: string; key: string; legs: [number, Coord, Coord][] }
}) => {
  try {
    network ??= load(data.url)
    const plan = await network
    const lines = data.legs.map(([i, a, b]) => [i, plan(a, b)])
    self.postMessage({ key: data.key, lines: Object.fromEntries(lines) })
  } catch {
    network = undefined
    self.postMessage({ key: data.key, lines: {}, failed: true })
  }
}
