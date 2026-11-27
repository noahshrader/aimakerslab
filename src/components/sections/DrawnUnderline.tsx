import { useLayoutEffect, useRef, useState } from 'react'

interface DrawnUnderlineProps {
  /** CSS selector of the element that contains the `[data-underline-target]` text. Defaults to the parent element. */
  hostSelector?: string
  /** Re-measures when the heading text changes. */
  signature?: string
  color?: string
}

interface LineBox {
  left: number
  top: number
  width: number
}

interface Point {
  x: number
  y: number
  t: number
}

function seeded(seed: number) {
  let s = seed | 0
  return () => {
    s = (s + 1831565813) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function strokePath(width: number, height: number, seed: number, thickness: number): string {
  const rand = seeded(seed)
  const count = Math.max(4, Math.min(9, Math.round(width / 90) + 3))
  const driftA = (rand() - 0.5) * (height * 0.34)
  const driftB = (rand() - 0.5) * (height * 0.42)
  const mid = height / 2
  const points: Point[] = []
  for (let n = 0; n < count; n++) {
    const i = n / (count - 1)
    const y = mid + driftA * (i - 0.5) * 2 + driftB * Math.sin(i * Math.PI) + (rand() - 0.5) * (height * 0.13)
    const swell = 0.72 + 0.28 * Math.sin(Math.min(1, Math.max(0, i)) * Math.PI)
    const taper = 1 - 0.12 * i
    points.push({ x: i * width, y, t: thickness * swell * taper * (0.86 + rand() * 0.28) })
  }

  const edge = (side: number, reversed: boolean) => {
    const pts = reversed ? [...points].reverse() : points
    let d = ''
    for (let n = 0; n < pts.length; n++) {
      const p = pts[n]
      const py = p.y + (side * p.t) / 2
      if (n === 0) {
        d += `${p.x.toFixed(2)} ${py.toFixed(2)}`
      } else {
        const prev = pts[n - 1]
        const prevY = prev.y + (side * prev.t) / 2
        const c1 = prev.x + (p.x - prev.x) / 3
        const c2 = prev.x + ((p.x - prev.x) * 2) / 3
        d += ` C ${c1.toFixed(2)} ${prevY.toFixed(2)} ${c2.toFixed(2)} ${py.toFixed(2)} ${p.x.toFixed(2)} ${py.toFixed(2)}`
      }
    }
    return d
  }

  return `M ${edge(-1, false)} L ${edge(1, true)} Z`
}

export default function DrawnUnderline({ hostSelector, signature, color = '#FFC93D' }: DrawnUnderlineProps) {
  const [boxes, setBoxes] = useState<LineBox[]>([])
  const [thickness, setThickness] = useState(14)
  const [fontSize, setFontSize] = useState(58)
  const frame = useRef<number | null>(null)
  const self = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const findHost = (): Element | null => {
      const node = self.current
      if (!node) return null
      return (hostSelector ? node.closest(hostSelector) : null) ?? node.parentElement
    }

    const host = findHost()
    if (!host) return

    const measure = () => {
      const el = findHost()
      if (!el) return
      const target = el.querySelector('[data-underline-target]')
      if (!target) return
      const hostRect = el.getBoundingClientRect()
      const rects = [...target.getClientRects()]
      if (!rects.length) return
      const size = parseFloat(getComputedStyle(el).fontSize) || 44
      setThickness(Math.max(6, Math.round(size * 0.24)))
      setFontSize(size)
      const next = rects.map((r) => ({ left: r.left - hostRect.left, top: r.bottom - hostRect.top, width: r.width }))
      setBoxes((prev) =>
        prev.length === next.length &&
        prev.every(
          (b, i) =>
            Math.abs(b.left - next[i].left) < 0.5 &&
            Math.abs(b.top - next[i].top) < 0.5 &&
            Math.abs(b.width - next[i].width) < 0.5,
        )
          ? prev
          : next,
      )
    }

    const schedule = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current)
      frame.current = requestAnimationFrame(measure)
    }

    measure()
    document.fonts.ready.then(schedule).catch(() => undefined)
    const observer = new ResizeObserver(schedule)
    observer.observe(host)
    window.addEventListener('resize', schedule)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      if (frame.current !== null) cancelAnimationFrame(frame.current)
    }
  }, [signature, hostSelector])

  return (
    <span
      ref={self}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 block"
      style={{ overflow: 'visible' }}
    >
      {boxes.map((box, i) => {
        const height = Math.round(thickness * 2.1)
        const top = box.top - fontSize * 0.17 - height * 0.5
        const rand = seeded(i * 7919 + 13)
        const padLeft = thickness * (0.25 + rand() * 0.55)
        const padRight = thickness * (0.25 + rand() * 0.7)
        const width = box.width + padLeft + padRight
        return (
          <svg
            key={i}
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="absolute"
            style={{ left: box.left - padLeft, top }}
            aria-hidden="true"
            focusable="false"
          >
            <path d={strokePath(width, height, i * 2749 + 101, thickness)} fill={color} />
          </svg>
        )
      })}
    </span>
  )
}
