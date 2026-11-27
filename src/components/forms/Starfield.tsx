const TILE_HEIGHT = 420
const WIDE_WIDTH = 1440
const NARROW_WIDTH = 380
const NIGHT_DENSITY = 35
const SEED = 20260731
const STAR_UNIT = 2

interface Square {
  x: number
  y: number
  size: number
}

interface Layer {
  fill: string
  opacity: number
}

const NIGHT_LAYERS: readonly Layer[] = [
  { fill: '#8394a8', opacity: 0.5 },
  { fill: '#6f8197', opacity: 0.38 },
  { fill: '#ffd23f', opacity: 0.34 },
]
const THIN_LAYER = 2
const THIN_FACTOR = 0.45
const STAR_CHANCE = 0.22
const BIG_ARM_CHANCE = 0.06
const ARM_SMALL = 2
const ARM_LARGE = 4
const BIG_DOT_CHANCE = 0.3

function seededRandom(seed: number): () => number {
  let state = seed
  return () => {
    state = ((state | 0) + 1831565813) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function plus(x: number, y: number, arm: number): Square[] {
  return [
    { x, y: y - arm, size: arm },
    { x: x - arm, y, size: arm },
    { x, y, size: arm },
    { x: x + arm, y, size: arm },
    { x, y: y + arm, size: arm },
  ]
}

function spacedPlus(x: number, y: number, size: number): Square[] {
  const arm = size + 2
  return [
    { x, y: y - arm, size },
    { x: x - arm, y, size },
    { x, y, size },
    { x: x + arm, y, size },
    { x, y: y + arm, size },
  ]
}

function scatter(seed: number, width: number, height: number, count: number): Square[] {
  const random = seededRandom(seed)
  const squares: Square[] = []
  const snap = (value: number) => Math.round(value / 2) * 2

  const push = (square: Square) => {
    squares.push(square)
    if (square.y < 8) squares.push({ ...square, y: square.y + height })
    else if (square.y + square.size > height - 8) squares.push({ ...square, y: square.y - height })
  }

  for (let i = 0; i < count; i++) {
    const x = snap(random() * width)
    const y = snap(random() * height)
    const roll = random()

    if (roll < STAR_CHANCE) {
      const arm = random() < BIG_ARM_CHANCE ? ARM_LARGE : ARM_SMALL
      const star = random() < 0.125 ? spacedPlus(x, y, STAR_UNIT) : plus(x, y, arm)
      if (star.every((square) => square.x >= 0 && square.x + square.size <= width)) star.forEach(push)
    } else {
      const size = roll < STAR_CHANCE + BIG_DOT_CHANCE ? 4 : 2
      if (x >= 0 && x + size <= width) push({ x, y, size })
    }
  }
  return squares
}

function toPath(squares: Square[]): string {
  return squares.map(({ x, y, size }) => `M${x} ${y}h${size}v${size}h-${size}Z`).join('')
}

function scaledDensity(width: number): number {
  return Math.max(3, Math.round((NIGHT_DENSITY * width) / WIDE_WIDTH))
}

interface RegionProps {
  className: string
  width: number
  density: number
}

function Region({ className, width, density }: RegionProps) {
  const patternId = `starfield-night-${width}-${SEED}-${density}`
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
            {NIGHT_LAYERS.map((layer, index) => (
              <path
                key={layer.fill}
                fill={layer.fill}
                opacity={layer.opacity}
                d={toPath(
                  scatter(
                    SEED + index * 977,
                    width,
                    TILE_HEIGHT,
                    Math.round(density * (index === THIN_LAYER ? THIN_FACTOR : 1)),
                  ),
                )}
              />
            ))}
          </pattern>
        </defs>
        <rect width={width} height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  )
}

/** Decorative pixel starfield for night sections, generated from a fixed seed. */
export default function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      <Region className="starfield-region starfield-band starfield-wide" width={WIDE_WIDTH} density={NIGHT_DENSITY} />
      <Region
        className="starfield-region starfield-band starfield-narrow"
        width={NARROW_WIDTH}
        density={scaledDensity(NARROW_WIDTH)}
      />
    </div>
  )
}
