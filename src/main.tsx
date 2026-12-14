import { useEffect, useState, useRef, useMemo, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  CircleHelp,
  Gauge,
  Download,
  MoreHorizontal,
  Plus,
  Check,
  ClipboardPaste,
  GripVertical,
  Plane,
  TrainFront,
  CarFront,
  Footprints,
  Ship,
  Bus,
  Bike,
  ChevronDown,
  ChevronRight,
  X,
  ArrowRight,
  MapPin,
  CalendarDays,
  Trash2,
  Sparkles,
  Copy,
  RotateCcw,
  Search,
  List,
  LoaderCircle,
  ArrowUp,
  ArrowDown,
  ShieldCheck,
  FileText,
} from 'lucide-react'
import {
  type Place,
  type Stop,
  speeds,
  type Speed,
  tripTiming,
  modes,
  limit,
  sample,
  exampleText,
  prompt,
  search,
  gpsPlace,
  isPin,
  coordinates,
  pinName,
  loadPlaces,
  country,
  formatDate,
  distance,
  fmt,
  toText,
  parse,
} from './data'
import { useDrives } from './useDrives'
import { Stage } from './stage'
import { worldCoverCredit } from './framing'
import { defaults, type Renderer, type Config } from './globe'
import './style.css'

const icons = [Plane, TrainFront, CarFront, Footprints, Ship, Bus, Bike]
const key = 'wayfare.editor.1'
function restore() {
  try {
    const s = JSON.parse(localStorage.getItem(key) || 'null')
    if (s && Array.isArray(s.stops) && s.stops.length <= limit)
      return s as { stops: Stop[]; config: Config }
  } catch {}
  return { stops: sample, config: defaults }
}
const saved = restore()
function Flag({ p }: { p: Place }) {
  const [failed, bad] = useState(false)
  return p[1] && !failed ? (
    <img
      className="flag"
      alt=""
      src={'./flags/' + p[1].toLowerCase() + '.svg'}
      onError={() => bad(true)}
    />
  ) : (
    <MapPin className="pin" />
  )
}
function Dialog({ title, children, close }: { title: string; children: ReactNode; close: () => void }) {
  const d = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    d.current?.showModal()
    d.current?.querySelector<HTMLInputElement>('[data-focus]')?.focus()
  }, [])
  return (
    <dialog
      ref={d}
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      onClick={(e) => {
        if (e.target === d.current) close()
      }}
      aria-label={title}
    >
      <div className="modal">
        <div className="between">
          <h2>{title}</h2>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
function Picker({ stop, choose, ready }: { stop?: Stop; choose: (s: Stop) => void; ready: string }) {
  const [q, set] = useState(''),
    [date, setDate] = useState(stop?.date || ''),
    [index, select] = useState(0)
  const [gps, setGps] = useState(!!stop && isPin(stop.place))
  const [name, setName] = useState(stop ? pinName(stop.place) : '')
  const [point, setPoint] = useState(stop ? coordinates(stop.place) : '')
  const [problem, setProblem] = useState('')
  const lastQuery = useRef('')
  const results = q
    ? search(q)
    : [
        ...(stop ? [stop.place] : []),
        ...sample.map((s) => s.place).filter((p) => p[0] !== stop?.place[0]),
      ]
  const submit = (p: Place) =>
    choose({ place: p, date, mode: stop?.mode || 'Flight', speed: stop?.speed ?? 1 })
  return (
    <>
      <div className="choice picker-choice">
        <button className={!gps ? 'on' : ''} aria-pressed={!gps} onClick={() => setGps(false)}>
          <Search />
          Search
        </button>
        <button
          className={gps ? 'on' : ''}
          aria-pressed={gps}
          onClick={() => {
            if (!gps && q.trim() && q !== lastQuery.current) {
              lastQuery.current = q
              const match = results[0]
              if (match && isPin(match)) {
                setName(pinName(match))
                setPoint(coordinates(match))
              } else {
                const [title, coords] = q.split('@')
                setName(title.trim())
                setPoint(coords?.trim() || '')
              }
              setProblem('')
            }
            setGps(true)
          }}
        >
          <MapPin />
          GPS coordinates
        </button>
      </div>
      {gps ? (
        <form
          className="gps"
          onChange={() => setProblem('')}
          onSubmit={(event) => {
            event.preventDefault()
            try {
              submit(gpsPlace(name, point))
            } catch (e) {
              setProblem((e as Error).message)
            }
          }}
        >
          <label>
            Place name (optional)
            <input
              data-focus
              autoFocus
              autoComplete="off"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="16th St. Mission, US"
            />
          </label>
          <label>
            Latitude, longitude
            <input
              required
              autoComplete="off"
              value={point}
              onChange={(e) => setPoint(e.target.value)}
              placeholder="37.765062, -122.419694"
              aria-describedby="gps-help"
            />
          </label>
          <small id="gps-help">
            Paste decimal coordinates from a map. Use a minus sign for south or west.
          </small>
          {problem && (
            <p className="error" role="alert">
              {problem}
            </p>
          )}
          <label className="datefield">
            Arrival date (optional)
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <button className="primary wide" type="submit">
            <MapPin />
            {stop ? 'Save changes' : 'Add GPS stop'}
          </button>
        </form>
      ) : (
        <>
          <div className="search">
            <Search />
            <input
              data-focus
              placeholder="City, airport code or landmark"
              autoComplete="off"
              value={q}
              aria-label="Search places"
              onChange={(e) => {
                set(e.target.value)
                select(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && results[index]) submit(results[index])
                if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                  e.preventDefault()
                  const j = Math.max(
                    0,
                    Math.min(results.length - 1, index + (e.key === 'ArrowDown' ? 1 : -1)),
                  )
                  select(j)
                  document.getElementById('hit' + j)?.scrollIntoView({ block: 'nearest' })
                }
              }}
            />
          </div>
          <label className="datefield">
            Arrival date (optional)
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <small>{q ? 'Search results' : stop ? 'Current stop and suggestions' : 'Suggestions'}</small>
          <div className="results">
            {results.map((p, i) => (
              <button
                key={i + p[0]}
                id={'hit' + i}
                className={index === i ? 'picked' : ''}
                onClick={() => submit(p)}
              >
                <Flag key={p[1]} p={p} />
                <div>
                  <strong>
                    {p[0]} {p[5] && ' · ' + p[5]}
                  </strong>
                  <span>
                    {isPin(p)
                      ? coordinates(p)
                      : (p[6] ? p[6] + ', ' : p[4] ? p[4] + ', ' : '') + country(p[1])}
                  </span>
                </div>
                <Plus />
              </button>
            ))}
            {!results.length && (
              <p>
                {ready === 'loading'
                  ? 'Loading cities…'
                  : ready === 'failed'
                    ? 'The place index could not load. Reload or enter coordinates.'
                    : 'No match. Choose GPS coordinates above to place this stop.'}
              </p>
            )}
          </div>
          <p className="hint">
            You can also paste a name and coordinates here, like <b>Mt Fuji @ 35.36, 138.73</b>.
          </p>
        </>
      )}
    </>
  )
}
function Exporter({
  renderer,
  stops,
  config,
  close,
}: {
  renderer: Renderer
  stops: Stop[]
  config: Config
  close: () => void
}) {
  const [quality, setQuality] = useState(1080),
    [progress, update] = useState(-1),
    [error, setError] = useState('')
  const [file, setFile] = useState<{ url: string; type: string; size: number }>()
  const current = useRef<AbortController | null>(null)
  const url = useRef('')
  useEffect(
    () => () => {
      current.current?.abort()
      URL.revokeObjectURL(url.current)
    },
    [],
  )
  async function generate() {
    setError('')
    update(0)
    const job = new AbortController()
    current.current = job
    try {
      await document.fonts.ready
      const { renderMovie } = await import('./export')
      const { blob, type } = await renderMovie(renderer, stops, config, quality, job.signal, update)
      if (job.signal.aborted) return
      url.current = URL.createObjectURL(blob)
      setFile({ url: url.current, type, size: blob.size })
    } catch (e) {
      if (!job.signal.aborted) {
        setError((e as Error).message || 'Export failed. Try 720p.')
        update(-1)
      }
    }
  }
  const w = config.ratio === '16:9',
    long = quality === 1080 ? 1920 : 1280
  return (
    <Dialog
      title={file ? 'Your video is ready' : progress < 0 ? 'Export video' : 'Creating your video'}
      close={close}
    >
      <p>
        {w ? long : quality} × {config.ratio === '9:16' ? long : quality} &nbsp;·&nbsp; {config.seconds}{' '}
        seconds &nbsp;·&nbsp; 30 fps
      </p>
      {file ? (
        <>
          <video controls playsInline src={file.url} />
          <a className="primary wide" download={'wayfare-' + quality + 'p.' + file.type} href={file.url}>
            <Download /> Download {file.type.toUpperCase()} · {(file.size / 1e6).toFixed(1)} MB
          </a>
        </>
      ) : progress < 0 ? (
        <>
          <div className="choice">
            {[1080, 720].map((x) => (
              <button key={x} onClick={() => setQuality(x)} className={quality === x ? 'on' : ''}>
                {x}p {x === 1080 ? 'Full HD' : 'HD'}
              </button>
            ))}
          </div>
          <p>
            Rendered on your device. Keep this tab open. The video downloads as MP4, or WebM if your
            browser lacks H.264 encoding.
          </p>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <button className="primary wide" onClick={generate}>
            Create video <ArrowRight />
          </button>
        </>
      ) : (
        <>
          <progress value={progress} max="1" />
          <p aria-live="polite">{Math.floor(progress * 100)}% complete. Keep this tab open.</p>
          <button className="secondary wide" onClick={close}>
            Cancel export
          </button>
        </>
      )}
    </Dialog>
  )
}
function App() {
  const [stops, change] = useState<Stop[]>(saved.stops),
    [config, setConfig] = useState({ ...defaults, ...saved.config })
  const { routed, planning, unavailable } = useDrives(stops)
  const timing = useMemo(() => tripTiming(routed, config), [routed, config.seconds, config.summary])
  const [renderer, setRenderer] = useState<Renderer>(),
    [ready, places] = useState('loading')
  const [modal, show] = useState(''),
    [menu, pop] = useState(''),
    [editing, edit] = useState(0)
  const [paste, tab] = useState(false),
    [draft, type] = useState(''),
    [error, warn] = useState(''),
    [copied, copy] = useState('')
  const drag = useRef(-1),
    list = useRef<HTMLDivElement>(null)
  const [storeOK, store] = useState(true)
  useEffect(() => {
    loadPlaces()
      .then(() => places('ok'))
      .catch(() => places('failed'))
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify({ stops, config }))
    } catch {
      store(false)
    }
  }, [stops, config])
  useEffect(() => {
    function away(e: PointerEvent) {
      if (!(e.target as HTMLElement).closest('[data-popup]')) pop('')
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') pop('')
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('keydown', esc)
    }
  }, [])
  function dialog(name = '') {
    pop('')
    copy('')
    show(name)
  }
  function toggle(s: string) {
    pop(menu === s ? '' : s)
  }
  function apply(s: Stop[]) {
    change(s)
    pop('')
    tab(false)
    warn('')
    type('')
    dialog()
  }
  function pick(i: number) {
    edit(i)
    dialog('search')
  }
  function update(i: number, s: Stop) {
    const next = stops.slice()
    next[i] = s
    change(next)
    pop('')
  }
  function reorder(i: number, j: number) {
    if (i < 0 || j < 0 || j >= stops.length || i === j) return
    const next = [...stops]
    next.splice(j, 0, ...next.splice(i, 1))
    change(next)
    pop('')
  }
  async function clip(value: string) {
    try {
      await navigator.clipboard.writeText(value)
      copy('Copied')
      setTimeout(() => copy(''), 2200)
    } catch {
      const el = document.querySelector<HTMLTextAreaElement>('dialog textarea')
      el?.select()
      copy('Selected — use Copy')
    }
  }
  const ai = (
    <button className="ai" onClick={() => dialog('ai')}>
      <span className="magic">
        <Sparkles />
      </span>
      <span>
        <strong>Get AI prompt</strong>
        <small>Turn travel notes into an itinerary</small>
      </span>
      <ChevronRight />
    </button>
  )
  const close = () => dialog()
  return (
    <>
      <header>
        <div className="brand">
          <img src="./mark.svg" alt="" />
          Wayfare
        </div>
        <div className="actions">
          <button className="help" aria-label="How it works" onClick={() => dialog('help')}>
            <CircleHelp />
            <span>How it works</span>
          </button>
          <button
            className="primary export"
            disabled={!renderer || stops.length < 2 || planning}
            onClick={() => dialog('export')}
          >
            <Download />
            Export video
          </button>
        </div>
      </header>
      <main>
        <aside>
          <div className="head">
            <div className="between">
              <h1>Your itinerary</h1>
              <div className="pop" data-popup>
                <button
                  className="icon"
                  aria-label="Itinerary options"
                  onClick={() => toggle('options')}
                >
                  <MoreHorizontal />
                </button>
                {menu === 'options' && (
                  <div className="dropdown right">
                    <button onClick={() => dialog('text')} disabled={!stops.length}>
                      <FileText />
                      View as text
                    </button>
                    <button onClick={() => dialog('reset')}>
                      <RotateCcw />
                      Restore example
                    </button>
                    <button onClick={() => dialog('clear')} disabled={!stops.length}>
                      <Trash2 />
                      Clear itinerary
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="stats">
              {stops.length} {stops.length === 1 ? 'stop' : 'stops'}
              <i />
              {planning ? 'Finding roads…' : fmt(distance(routed)) + ' km'}
            </div>
            <div className="choice">
              <button className={!paste ? 'on' : ''} onClick={() => tab(false)}>
                <List />
                Manual
              </button>
              <button className={paste ? 'on' : ''} onClick={() => tab(true)}>
                <ClipboardPaste />
                Paste itinerary
              </button>
            </div>
          </div>
          <div className="scroll" ref={list}>
            {paste ? (
              <div className="paste">
                <h3>Paste your route</h3>
                <p>
                  Enter cities or airport codes separated by arrows, or paste the output from the{' '}
                  <button className="inline" onClick={() => dialog('ai')}>
                    AI prompt
                  </button>
                  .
                </p>
                <textarea
                  autoFocus
                  aria-label="Itinerary text"
                  placeholder={
                    'New York → London → Rome → Cairo\n\nOr one stop per line\n' + exampleText
                  }
                  value={draft}
                  onChange={(e) => {
                    type(e.target.value)
                    warn('')
                  }}
                />
                <div className="between">
                  <button
                    className="link"
                    onClick={() => {
                      type(exampleText)
                      warn('')
                    }}
                  >
                    Use example
                  </button>
                  <button
                    className="link"
                    onClick={() => {
                      type(toText(stops))
                      warn('')
                    }}
                  >
                    Use current stops
                  </button>
                </div>
                {error && (
                  <p className="error" role="alert">
                    {error}
                  </p>
                )}
                <button
                  className="primary wide"
                  disabled={!draft.trim() || ready === 'loading'}
                  onClick={() => {
                    try {
                      apply(parse(draft))
                    } catch (e) {
                      warn((e as Error).message)
                    }
                  }}
                >
                  Replace itinerary <ArrowRight />
                </button>
                <p className="hint">
                  For a custom stop, use <b>Name @ latitude, longitude</b>. For example
                  <br />
                  <b>| 16th St. Mission, US @ 37.765062, -122.419694 | Train</b>
                </p>
              </div>
            ) : (
              <>
                {!stops.length && (
                  <div className="empty">
                    <MapPin />
                    <h3>Where are you starting?</h3>
                    <p>Add a city or airport, then choose your next stop.</p>
                  </div>
                )}
                <div className="route">
                  {stops.map((s, i) => {
                    const p = s.place,
                      Icon = icons[modes.indexOf(s.mode)]
                    return (
                      <div
                        key={i}
                        className="stop"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault()
                          reorder(drag.current, i)
                          drag.current = -1
                        }}
                      >
                        {i > 0 && (
                          <div className="leg">
                            <div className="pop" data-popup>
                              <button
                                className="travel"
                                title={
                                  s.mode === 'Drive'
                                    ? routed[i].road
                                      ? 'Approximate highway route · ' +
                                        fmt(routed[i].road!.length) +
                                        ' km'
                                      : planning
                                        ? 'Finding roads…'
                                        : 'Direct line for a short or unmatched drive'
                                    : undefined
                                }
                                aria-label={'Travel to ' + p[0]}
                                onClick={() => toggle('leg' + i)}
                              >
                                <Icon />
                                {s.mode === 'Drive' ? (
                                  <span className="drive-mode">
                                    Drive
                                    <small>{routed[i].road ? 'Roads' : planning ? '…' : 'Direct'}</small>
                                  </span>
                                ) : (
                                  s.mode
                                )}
                                <ChevronDown />
                              </button>
                              {menu === 'leg' + i && (
                                <div className={'dropdown methods ' + (i >= 3 ? 'up' : '')}>
                                  {modes.map((mode, k) => {
                                    const I = icons[k]
                                    return (
                                      <button key={mode} onClick={() => update(i, { ...s, mode })}>
                                        <I />
                                        {mode}
                                        {mode === s.mode && <Check />}
                                      </button>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                            <span className="leg-divider" />
                            <label
                              className={'speed ' + ((s.speed ?? 1) !== 1 ? 'adjusted' : '')}
                              title="Speed relative to other legs. The total video length stays fixed."
                            >
                              <Gauge />
                              {s.speed ?? 1}×
                              <ChevronDown />
                              <select
                                aria-label={'Speed to ' + p[0] + ' (leg ' + i + ')'}
                                value={s.speed ?? 1}
                                onChange={(e) =>
                                  update(i, { ...s, speed: Number(e.target.value) as Speed })
                                }
                              >
                                {speeds.map((speed) => (
                                  <option key={speed} value={speed}>
                                    {speed}×
                                  </option>
                                ))}
                              </select>
                            </label>
                            <span
                              className="leg-time"
                              title={timing.frames[i - 1] + ' frames at 30 fps'}
                            >
                              {timing.frames[i - 1] < 3
                                ? timing.frames[i - 1] + 'f'
                                : (timing.frames[i - 1] / 30).toFixed(1) + 's'}
                            </span>
                          </div>
                        )}
                        <div className="entry">
                          <div className="pop handle" data-popup>
                            <button
                              draggable
                              aria-label={'Move ' + p[0]}
                              title="Drag or move stop"
                              onClick={() => toggle('move' + i)}
                              onDragStart={(e) => {
                                drag.current = i
                                e.dataTransfer.setData('text/plain', String(i))
                              }}
                              onDragEnd={() => (drag.current = -1)}
                            >
                              <GripVertical />
                            </button>
                            {menu === 'move' + i && (
                              <div className={'dropdown ' + (i >= 3 ? 'up' : '')}>
                                <button disabled={!i} onClick={() => reorder(i, i - 1)}>
                                  <ArrowUp />
                                  Move up
                                </button>
                                <button
                                  disabled={i === stops.length - 1}
                                  onClick={() => reorder(i, i + 1)}
                                >
                                  <ArrowDown />
                                  Move down
                                </button>
                              </div>
                            )}
                          </div>
                          <button className="place" onClick={() => pick(i)}>
                            <Flag key={p[1]} p={p} />
                            <div>
                              <strong>
                                {p[0]}
                                {p[5] ? ' · ' + p[5] : ''}
                              </strong>
                              <span>{isPin(p) ? coordinates(p) : country(p[1])}</span>
                            </div>
                          </button>
                          <label className="date" title="Edit arrival date">
                            <CalendarDays />
                            {formatDate(s.date) || 'Date'}
                            <input
                              type="date"
                              value={s.date}
                              aria-label={p[0] + ' date'}
                              onClick={(e) => {
                                try {
                                  e.currentTarget.showPicker()
                                } catch {}
                              }}
                              onChange={(e) => update(i, { ...s, date: e.target.value })}
                            />
                          </label>
                          <button
                            className="icon remove"
                            aria-label={'Remove ' + p[0]}
                            onClick={() => change(stops.filter((_, j) => i !== j))}
                          >
                            <X />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                <button
                  className="add"
                  disabled={stops.length >= limit}
                  onClick={() => pick(stops.length)}
                >
                  <Plus />
                  {stops.length >= limit ? '120 stop limit' : 'Add stop'}
                </button>
              </>
            )}
          </div>
          <div className="foot">
            {ai}
            {unavailable && <small>Road data unavailable. Drives use direct lines.</small>}
            {!storeOK && <small>Local saving is unavailable in this browser.</small>}
          </div>
        </aside>
        <Stage
          stops={routed}
          planning={planning}
          config={config}
          setConfig={setConfig}
          onReady={setRenderer}
          blocked={modal === 'export'}
        />
      </main>
      {modal === 'search' && (
        <Dialog title={editing === stops.length ? 'Add stop' : 'Edit stop'} close={close}>
          <Picker
            ready={ready}
            stop={stops[editing]}
            choose={(s) => {
              const adding = editing === stops.length
              update(editing, s)
              close()
              if (adding)
                requestAnimationFrame(() =>
                  list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }),
                )
            }}
          />
        </Dialog>
      )}
      {(modal === 'ai' || modal === 'text') && (
        <Dialog title={modal === 'ai' ? 'Get AI prompt' : 'Your itinerary as text'} close={close}>
          <p>
            {modal === 'ai'
              ? 'Copy this prompt into your preferred AI assistant. Add your travel notes, then paste its reply back here. Leave out private details.'
              : 'Save a copy of these lines to import your trip on another device.'}
          </p>
          <textarea
            readOnly
            className="prompt"
            aria-label="Copyable text"
            onClick={(e) => e.currentTarget.select()}
            value={modal === 'ai' ? prompt : toText(stops)}
          />
          <div className="buttons">
            <button
              className="secondary"
              onClick={() => {
                if (modal === 'text') type(toText(stops))
                tab(true)
                close()
                requestAnimationFrame(() =>
                  document.querySelector<HTMLTextAreaElement>('.paste textarea')?.focus(),
                )
              }}
            >
              Paste itinerary
            </button>
            <button className="primary" onClick={() => clip(modal === 'ai' ? prompt : toText(stops))}>
              {copied ? <Check /> : <Copy />}
              {copied || (modal === 'ai' ? 'Copy prompt' : 'Copy text')}
            </button>
          </div>
        </Dialog>
      )}
      {modal === 'help' && (
        <Dialog title="How it works" close={close}>
          <h3>1. Build your route</h3>
          <p>
            Select a sample city to change it, or clear the example in the itinerary menu. Add dates,
            drag stops to reorder, and choose how you traveled between them. A slower speed gives that
            leg more time within the selected duration. Changing every speed by the same factor leaves
            the timing unchanged.
          </p>
          <p>
            For a station, trailhead or other precise stop, choose <b>GPS coordinates</b> when adding or
            editing a stop. You can also paste <b>Name, US @ latitude, longitude</b>. The country code is
            optional. The coordinates stay in your browser and are included when you copy the itinerary.
          </p>
          <h3>2. Preview your journey</h3>
          <p>
            Press play or scrub the timeline. Drag the globe to explore. The camera resets to follow your
            route during playback and export. Choose Drive for an estimated highway route between cities.
            Roads are simplified and do not account for traffic, closures or turn restrictions. Drives
            under 25 km, unmatched drives and other modes use direct arcs. Short trips zoom in
            automatically. Adjust local zoom and 3D terrain in Customize.
          </p>
          <h3>3. Download your video</h3>
          <p>
            New projects start in portrait (9:16) for Reels. Choose a duration up to one minute, then
            select Export video. Keep the tab open while it renders. Use a modern browser with WebGL 2
            and WebCodecs.
          </p>
          <p className="privacy">
            <ShieldCheck />
            Your edits are stored in this browser. Wayfare does not upload your route or video.
          </p>
          <small>
            Imagery by NASA Earth Observatory, USDA and USGS The National Map, with modified Copernicus
            Sentinel data (2026). {worldCoverCredit}. Terrain from NOAA ETOPO and Mapzen.{' '}
            <a href="./notices.txt" target="_blank" rel="noreferrer">
              Credits
            </a>
            . Locations from{' '}
            <a href="https://www.geonames.org/" target="_blank" rel="noreferrer">
              GeoNames
            </a>{' '}
            (adapted under <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>) and
            OurAirports.
          </small>
          <button className="primary wide" onClick={close}>
            Got it
          </button>
        </Dialog>
      )}
      {(modal === 'clear' || modal === 'reset') && (
        <Dialog title={modal === 'clear' ? 'Clear itinerary?' : 'Restore example?'} close={close}>
          <p>This will replace all stops and any text you have pasted.</p>
          <div className="buttons">
            <button className="secondary" onClick={close}>
              Cancel
            </button>
            <button className="primary" onClick={() => apply(modal === 'clear' ? [] : sample)}>
              {modal === 'clear' ? 'Clear itinerary' : 'Restore example'}
            </button>
          </div>
        </Dialog>
      )}
      {modal === 'export' && renderer && (
        <Exporter renderer={renderer} config={config} stops={routed} close={close} />
      )}
    </>
  )
}
createRoot(document.getElementById('root')!).render(<App />)
