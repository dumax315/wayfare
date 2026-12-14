import { useState, useEffect, useRef, useMemo } from 'react'
import {
  Play,
  Pause,
  Maximize,
  Minimize,
  RotateCcw,
  ChevronDown,
  SlidersHorizontal,
  Clock3,
  RectangleHorizontal,
  RectangleVertical,
  Square,
  Check,
  LoaderCircle,
} from 'lucide-react'
import { createRenderer, aspect, initial, itinerary, type Config, type Renderer } from './globe'
import { durations, timeLabel, type Stop } from './data'

export function Stage({
  stops,
  config,
  setConfig,
  onReady,
  blocked,
  planning,
}: {
  stops: Stop[]
  config: Config
  setConfig: (c: Config) => void
  onReady: (r: Renderer) => void
  blocked: boolean
  planning: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLElement>(null)
  const [renderer, setRenderer] = useState<Renderer>()
  const [error, setError] = useState('')
  const [[width, height], setSize] = useState([0, 0])
  const [expanded, setExpanded] = useState(false)
  const [play, setPlay] = useState(false)
  const [time, setTime] = useState(0)
  const [cover, setCover] = useState(true)
  const [view, move] = useState(initial)
  const [menu, setMenu] = useState('')
  const [prepared, ready] = useState<ReturnType<typeof itinerary>>()
  const pos = useRef<[number, number] | null>(null)
  const route = useMemo(
    () => itinerary(stops, { seconds: config.seconds, summary: config.summary }),
    [stops, config.seconds, config.summary],
  )
  const ratio = aspect(config)
  const { seconds } = config
  const enabled = !!renderer && stops.length >= 2 && !blocked && !planning && prepared === route
  useEffect(() => {
    if (!renderer) return
    let active = true
    renderer.prepare(route).then(() => {
      if (active) ready(route)
    })
    return () => {
      active = false
    }
  }, [renderer, route])
  useEffect(() => {
    let alive = true,
      r: Renderer | undefined
    createRenderer()
      .then((x) => {
        if (alive) {
          setRenderer(x)
          onReady(x)
          r = x
        } else x.dispose()
      })
      .catch(() =>
        setError(
          'The globe needs WebGL 2 and the local map assets. Enable hardware acceleration and reload.',
        ),
      )
    return () => {
      alive = false
      r?.dispose()
    }
  }, [])
  useEffect(() => {
    const panel = stage.current!
    const observer = new ResizeObserver(() => {
      const { width: w, height: h } = panel.getBoundingClientRect()
      const gap = w < 620 ? 96 : 126
      const fit = Math.min(w - 16, (h - gap) * ratio)
      const a = Math.max(80, Math.round(fit))
      setSize(cover && ratio > 1 ? [Math.round(w), Math.round(h)] : [a, Math.round(a / ratio)])
    })
    observer.observe(panel)
    return () => observer.disconnect()
  }, [ratio, cover])
  useEffect(() => {
    setPlay(false)
    setCover(true)
    move(initial)
    setTime(0)
  }, [route, seconds])
  useEffect(() => {
    if (blocked) {
      setPlay(false)
      setMenu('')
    }
  }, [blocked])
  useEffect(() => {
    if (!renderer || !canvas.current || !width || blocked) return
    const can = canvas.current,
      px = Math.min(2, devicePixelRatio, 1920 / width, 1920 / height)
    const w = Math.round(width * px),
      h = Math.round(height * px)
    if (can.width !== w || can.height !== h) {
      can.width = w
      can.height = h
    }
    try {
      renderer.draw(can, route, config, time, cover, view)
    } catch (e) {
      setError((e as Error).message)
    }
  }, [renderer, route, width, height, config, time, cover, view, blocked, prepared])
  useEffect(() => {
    if (!play) return
    let id = 0
    const start = performance.now() - time * 1000
    const step = (now: number) => {
      const t = Math.min(seconds, (now - start) / 1000)
      setTime(t)
      if (t >= seconds) setPlay(false)
      else id = requestAnimationFrame(step)
    }
    id = requestAnimationFrame(step)
    return () => cancelAnimationFrame(id)
  }, [play, seconds])
  function toggle() {
    if (!enabled) return
    if (!play) {
      if (time >= seconds) setTime(0)
      setCover(false)
      move(initial)
    }
    setPlay(!play)
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        if (menu) setMenu('')
        else setExpanded(false)
      }
      if (
        e.code === 'Space' &&
        e.target === document.body &&
        enabled &&
        !document.querySelector('dialog[open]')
      ) {
        e.preventDefault()
        toggle()
      }
    }
    const close = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('.tools')) setMenu('')
    }
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', close)
    }
  })
  function open(s: string) {
    setMenu(menu === s ? '' : s)
  }
  function patch(x: Partial<Config>) {
    setConfig({ ...config, ...x })
    setMenu('')
  }
  return (
    <section
      ref={stage}
      className={'stage ' + (ratio < 1 ? 'vertical ' : '') + (expanded ? 'expanded' : '')}
      aria-label="Video preview"
    >
      <div className="tools">
        <div className="pop">
          <button
            className="glass"
            aria-label="Aspect ratio"
            aria-expanded={menu === 'ratio'}
            onClick={() => open('ratio')}
          >
            {ratio === 1 ? <Square /> : ratio > 1 ? <RectangleHorizontal /> : <RectangleVertical />}
            {config.ratio}
            <ChevronDown />
          </button>
          {menu === 'ratio' && (
            <div className="dropdown">
              {(['16:9', '9:16', '1:1'] as const).map((x, i) => (
                <button key={x} onClick={() => patch({ ratio: x })}>
                  {['Landscape', 'Portrait', 'Square'][i]} {x} {config.ratio === x && <Check />}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="pop">
          <button
            className="glass"
            aria-label="Video duration"
            aria-expanded={menu === 'duration'}
            onClick={() => open('duration')}
          >
            <Clock3 />
            {seconds === 60 ? '1 min' : seconds + 's'}
            <ChevronDown />
          </button>
          {menu === 'duration' && (
            <div className="dropdown durations">
              {durations.map((x) => (
                <button
                  key={x}
                  aria-label={x + ' seconds'}
                  aria-pressed={seconds === x}
                  onClick={() => patch({ seconds: x })}
                >
                  {x === 60 ? '1 min' : x + 's'} {seconds === x && <Check />}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="pop last">
          <button
            className="glass"
            aria-label="Customize video"
            aria-expanded={menu === 'style'}
            onClick={() => open('style')}
          >
            <SlidersHorizontal />
            <span>Customize</span>
          </button>
          {menu === 'style' && (
            <div className="dropdown right settings">
              <b>Route color</b>
              <div className="colors">
                {['#ffb438', '#57d9ff', '#fc6978', '#63edb3', '#ffffff'].map((c, i) => (
                  <button
                    key={c}
                    aria-label={['Gold', 'Ice', 'Coral', 'Mint', 'White'][i]}
                    onClick={() => setConfig({ ...config, color: c })}
                    style={{ background: c }}
                  >
                    {c === config.color && <Check />}
                  </button>
                ))}
              </div>
              <label>
                Local zoom
                <select
                  aria-label="Local zoom"
                  value={config.detail}
                  onChange={(e) => setConfig({ ...config, detail: Number(e.target.value) })}
                >
                  <option value="0.65">Wide</option>
                  <option value="1">Close</option>
                  <option value="1.35">Extra close</option>
                </select>
              </label>
              <label>
                3D terrain
                <input
                  type="checkbox"
                  checked={config.terrain}
                  onChange={() => setConfig({ ...config, terrain: !config.terrain })}
                />
              </label>
              {(['labels', 'caption', 'summary'] as const).map((k, i) => (
                <label key={k}>
                  {['Place labels', 'Travel details', 'End card'][i]}
                  <input
                    type="checkbox"
                    checked={config[k]}
                    onChange={() => setConfig({ ...config, [k]: !config[k] })}
                  />
                </label>
              ))}
              {config.summary && (
                <input
                  aria-label="End card title"
                  value={config.title}
                  maxLength={45}
                  placeholder="My journey"
                  onChange={(e) => setConfig({ ...config, title: e.target.value })}
                />
              )}
              <button className="done" onClick={() => setMenu('')}>
                Done
              </button>
            </div>
          )}
        </div>
      </div>
      <canvas
        ref={canvas}
        aria-label="Animated globe. Drag to look around."
        className={ratio < 1 ? 'portrait' : cover && ratio > 1 ? 'poster' : ''}
        style={{ width, height }}
        onPointerDown={(e) => {
          if (!enabled && stops.length > 0) return
          setPlay(false)
          pos.current = [e.clientX, e.clientY]
          e.currentTarget.setPointerCapture(e.pointerId)
        }}
        onLostPointerCapture={() => (pos.current = null)}
        onPointerMove={(e) => {
          if (!pos.current) return
          const [x, y] = pos.current
          pos.current = [e.clientX, e.clientY]
          const k = 140 / Math.min(width, height) / Number(e.currentTarget.dataset.zoom || 1)
          move((v) => ({
            ...v,
            lon: v.lon - (e.clientX - x) * k,
            lat: Math.min(145, Math.max(-145, v.lat + (e.clientY - y) * k)),
          }))
        }}
      />
      {renderer && (planning || prepared !== route) && !blocked && (
        <div className="terrain-status">
          <LoaderCircle className="spin" />
          {planning ? 'Finding roads' : 'Loading terrain'}
        </div>
      )}
      {(!renderer || error) && (
        <div className="loading">
          {error || (
            <>
              <LoaderCircle className="spin" />
              Loading globe
            </>
          )}
        </div>
      )}
      {(view !== initial || (!cover && !play)) && (
        <button
          className="glass reset"
          onClick={() => {
            move(initial)
            setCover(true)
            setPlay(false)
            setTime(0)
          }}
        >
          <RotateCcw />
          Reset view
        </button>
      )}
      <div className="player">
        <button
          className="play"
          onClick={toggle}
          aria-label={play ? 'Pause' : 'Play'}
          disabled={!enabled}
        >
          {play ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
        </button>
        <div className="timer">
          {timeLabel(time)} <span>/</span> <span>{timeLabel(seconds)}</span>
        </div>
        <input
          type="range"
          aria-label="Timeline"
          min={0}
          max={seconds}
          step={1 / 30}
          value={time}
          disabled={!enabled}
          style={{
            background: 'linear-gradient(90deg,white ' + (time / seconds) * 100 + '%,#ffffff40 0)',
          }}
          onChange={(e) => {
            setPlay(false)
            move(initial)
            setCover(false)
            setTime(+e.target.value)
          }}
        />
        <button
          className="icon"
          aria-label={expanded ? 'Exit full screen' : 'Full screen'}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <Minimize /> : <Maximize />}
        </button>
      </div>
    </section>
  )
}
