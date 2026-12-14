import { useEffect, useMemo, useRef, useState } from 'react'
import { km, type Stop } from './data'
import { minDriveKm, type DrivePath } from './roads'

type Result = { key: string; lines: Record<number, DrivePath | null>; failed?: boolean }

export function useDrives(stops: Stop[]) {
  // Only geometry changes restart the search. The derived vertices never
  // enter local storage, the clipboard or the itinerary editor.
  const key = JSON.stringify(
    stops.flatMap((s, i) => {
      if (!i || s.mode !== 'Drive') return []
      const a = stops[i - 1].place,
        b = s.place
      return km(a, b) < minDriveKm ? [] : [[i, [a[2], a[3]], [b[2], b[3]]]]
    }),
  )
  const worker = useRef<Worker | null>(null)
  const [result, setResult] = useState<Result>()
  useEffect(
    () => () => {
      worker.current?.terminate()
      worker.current = null
    },
    [],
  )
  useEffect(() => {
    if (key === '[]') return
    const fail = () => {
      worker.current?.terminate()
      worker.current = null
      setResult({ key, lines: {}, failed: true })
    }
    const timer = setTimeout(fail, 20000)
    try {
      const w = (worker.current ??= new Worker(new URL('./drive.worker.ts', import.meta.url), {
        type: 'module',
      }))
      w.onmessage = ({ data }: { data: Result }) => {
        if (data.key !== key) return
        clearTimeout(timer)
        setResult(data)
      }
      w.onerror = () => {
        clearTimeout(timer)
        fail()
      }
      w.postMessage({ key, legs: JSON.parse(key), url: new URL('highways.bin', document.baseURI).href })
    } catch {
      clearTimeout(timer)
      fail()
    }
    return () => {
      clearTimeout(timer)
    }
  }, [key])
  const current = key === result?.key ? result : undefined
  const routed = useMemo(
    () =>
      current
        ? stops.map((s, i) => {
            const road = current.lines[i]
            return road ? { ...s, road } : s
          })
        : stops,
    [current, stops],
  )
  return { routed, planning: key !== '[]' && !current, unavailable: current?.failed }
}
