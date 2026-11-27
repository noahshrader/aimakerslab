import { useEffect, useState } from 'react'
import { PixelChevronLeft, PixelChevronRight } from '@/components/sections/projectViewers/icons'

const PAGES = [1, 2, 3, 4, 5].map((n) => ({ src: `/mini-camp/comic/page-${n}.jpeg`, label: `Page ${n}` }))
const SPREADS = Math.ceil(PAGES.length / 2)

const PAGE_SHADOW = {
  left: 'inset -20px 0 30px -20px rgba(0,0,0,0.3), 0 25px 50px -12px rgba(0,0,0,0.5)',
  right: 'inset 20px 0 30px -20px rgba(0,0,0,0.3), 0 25px 50px -12px rgba(0,0,0,0.5)',
} as const

/** Two-page comic spreads, filling the player area. */
export default function ComicPlayer() {
  const [spread, setSpread] = useState(0)
  const visible = PAGES.slice(spread * 2, spread * 2 + 2)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && spread < SPREADS - 1) setSpread((s) => s + 1)
      if (event.key === 'ArrowLeft' && spread > 0) setSpread((s) => s - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [spread])

  return (
    <div className="h-full w-full flex flex-col bg-stone-900">
      <div className="flex-1 flex items-center justify-center p-4 md:p-8 relative">
        <button
          onClick={() => setSpread((s) => s - 1)}
          disabled={spread === 0}
          aria-label="Previous pages"
          className="absolute left-4 text-stone-500 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed p-2 z-10"
        >
          <PixelChevronLeft className="h-12 w-12" />
        </button>
        <div className="flex gap-1 items-center">
          {visible.map((page, i) => (
            <div
              key={page.src}
              className="bg-white shadow-2xl"
              style={{ boxShadow: i === 0 ? PAGE_SHADOW.left : PAGE_SHADOW.right }}
            >
              <img src={page.src} alt={page.label} className="max-h-[75vh]" />
            </div>
          ))}
        </div>
        <button
          onClick={() => setSpread((s) => s + 1)}
          disabled={spread >= SPREADS - 1}
          aria-label="Next pages"
          className="absolute right-4 text-stone-500 hover:text-white disabled:opacity-20 disabled:cursor-not-allowed p-2 z-10"
        >
          <PixelChevronRight className="h-12 w-12" />
        </button>
      </div>
      <div className="flex justify-center gap-2 pb-4">
        {Array.from({ length: SPREADS }, (_, i) => (
          <button
            key={i}
            onClick={() => setSpread(i)}
            aria-label={`Pages ${i * 2 + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${i === spread ? 'bg-white' : 'bg-stone-600 hover:bg-stone-500'}`}
          />
        ))}
      </div>
    </div>
  )
}
