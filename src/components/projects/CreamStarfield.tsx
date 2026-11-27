const WIDE = 1440
const NARROW = 380
const HEAD_HEIGHT = 560
const TILE_HEIGHT = 420
const SNAP = 2

const LAYERS = [
  { fill: '#AFD4E0', opacity: 1 },
  { fill: '#E9BFD4', opacity: 1 },
  { fill: '#F2B0A8', opacity: 1 },
  { fill: '#F5C97A', opacity: 1 },
] as const
const THIN_LAYER = 1
const THIN_FACTOR = 0.6
const STAR_CHANCE = 0.06
const BIG_ARM_CHANCE = 0.35
const ARM_SMALL = 2
const ARM_LARGE = 4
const BIG_DOT_CHANCE = 0.28
const HEAD_DENSITY = 76
const TAIL_DENSITY = 22

interface Square {
  x: number
  y: number
  size: number
}

function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = ((state | 0) + 1831565813) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function cross(x: number, y: number, size: number, reach: number): Square[] {
  return [
    { x, y: y - reach, size },
    { x: x - reach, y, size },
    { x, y, size },
    { x: x + reach, y, size },
    { x, y: y + reach, size },
  ]
}

function scatter(seed: number, width: number, height: number, count: number, seamless: boolean): Square[] {
  const random = seededRandom(seed)
  const squares: Square[] = []
  const snap = (value: number) => Math.round(value / SNAP) * SNAP

  const push = (square: Square) => {
    squares.push(square)
    if (!seamless) return
    if (square.y < 8) squares.push({ ...square, y: square.y + height })
    else if (square.y + square.size > height - 8) squares.push({ ...square, y: square.y - height })
  }

  for (let i = 0; i < count; i++) {
    const x = snap(random() * width)
    const y = snap(random() * height)
    const roll = random()

    if (roll < STAR_CHANCE) {
      const arm = random() < BIG_ARM_CHANCE ? ARM_LARGE : ARM_SMALL
      const star = random() < 0.125 ? cross(x, y, SNAP, SNAP + 2) : cross(x, y, arm, arm)
      const fitsX = star.every((s) => s.x >= 0 && s.x + s.size <= width)
      const fitsY = seamless || star.every((s) => s.y >= 0 && s.y + s.size <= height)
      if (fitsX && fitsY) star.forEach(push)
    } else {
      const size = roll < STAR_CHANCE + BIG_DOT_CHANCE ? 4 : 2
      const fitsY = seamless || (y >= 0 && y + size <= height)
      if (x >= 0 && x + size <= width && fitsY) push({ x, y, size })
    }
  }
  return squares
}

const toPath = (squares: Square[]) => squares.map(({ x, y, size }) => `M${x} ${y}h${size}v${size}h-${size}Z`).join('')

const layerCount = (density: number, layer: number) => Math.round(density * (layer === THIN_LAYER ? THIN_FACTOR : 1))
const narrowDensity = (density: number) => Math.max(3, Math.round((density * NARROW) / WIDE))

interface RegionProps {
  className: string
  width: number
  density: number
}

function HeadRegion({ className, width, density }: RegionProps) {
  return (
    <div className={className} aria-hidden="true">
      <svg
        width={width}
        height={HEAD_HEIGHT}
        viewBox={`0 0 ${width} ${HEAD_HEIGHT}`}
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        {LAYERS.map((layer, i) => (
          <path
            key={layer.fill}
            fill={layer.fill}
            opacity={layer.opacity}
            d={toPath(scatter(20260731 + i * 977, width, HEAD_HEIGHT, layerCount(density, i), false))}
          />
        ))}
      </svg>
    </div>
  )
}

function TailRegion({ className, width, density }: RegionProps) {
  const patternId = `starfield-cream-${width}-70421-${density}`
  return (
    <div className={className} aria-hidden="true">
      <svg
        width={width}
        height="100%"
        shapeRendering="crispEdges"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <pattern id={patternId} patternUnits="userSpaceOnUse" width={width} height={TILE_HEIGHT}>
            {LAYERS.map((layer, i) => (
              <path
                key={layer.fill}
                fill={layer.fill}
                opacity={layer.opacity}
                d={toPath(scatter(70421 + i * 977, width, TILE_HEIGHT, layerCount(density, i), true))}
              />
            ))}
          </pattern>
        </defs>
        <rect width={width} height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  )
}

/** Decorative pixel starfield for cream sections: a dense head under the header, then a repeating tail. */
export default function CreamStarfield() {
  return (
    <div className="starfield starfield-run" aria-hidden="true">
      <HeadRegion className="starfield-region starfield-head starfield-wide" width={WIDE} density={HEAD_DENSITY} />
      <HeadRegion
        className="starfield-region starfield-head starfield-narrow"
        width={NARROW}
        density={narrowDensity(HEAD_DENSITY)}
      />
      <TailRegion className="starfield-region starfield-tail starfield-wide" width={WIDE} density={TAIL_DENSITY} />
      <TailRegion
        className="starfield-region starfield-tail starfield-narrow"
        width={NARROW}
        density={narrowDensity(TAIL_DENSITY)}
      />
    </div>
  )
}
