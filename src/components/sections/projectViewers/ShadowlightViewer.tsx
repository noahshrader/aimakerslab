import { useEffect, useState } from 'react'
import { PixelChevronLeft, PixelChevronRight, PixelClose } from './icons'

interface ViewerProps {
  onClose: () => void
}

const PAGES = [1, 2, 3, 4, 5].map((n) => ({ src: `/mini-camp/comic/page-${n}.jpeg`, label: `Page ${n}` }))
const SPREADS = Math.ceil(PAGES.length / 2)

export default function ShadowlightViewer({ onClose }: ViewerProps) {
  const [spread, setSpread] = useState(0)
  const visible = PAGES.slice(spread * 2, spread * 2 + 2)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && spread < SPREADS - 1) setSpread((s) => s + 1)
      if (e.key === 'ArrowLeft' && spread > 0) setSpread((s) => s - 1)
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [spread, onClose])

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-night">
      <div className="flex items-center justify-between bg-night-raised px-4 py-3">
        <div className="text-paper">
          <span className="font-medium">ShadowLight: The Lost Elemental Warriors</span>
          <span className="ml-3 text-sm text-paper/70">
            {visible.length === 2 ? `Pages ${spread * 2 + 1}-${spread * 2 + 2}` : `Page ${spread * 2 + 1}`}
          </span>
        </div>
        <button onClick={onClose} aria-label="Close" className="p-2 text-paper/70 hover:text-paper">
          <PixelClose className="h-6 w-6" />
        </button>
      </div>
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <button
          onClick={() => setSpread((s) => s - 1)}
          disabled={spread === 0}
          aria-label="Previous page"
          className="absolute left-4 z-10 p-2 text-paper/60 hover:text-paper disabled:cursor-not-allowed disabled:opacity-20"
        >
          <PixelChevronLeft className="h-12 w-12" />
        </button>
        <div className="flex gap-1 items-center">
          {visible.map((page, i) => (
            <div
              key={page.src}
              className="bg-white shadow-2xl"
              style={{
                boxShadow:
                  i === 0
                    ? 'inset -20px 0 30px -20px rgba(0,0,0,0.3), 0 25px 50px -12px rgba(0,0,0,0.5)'
                    : 'inset 20px 0 30px -20px rgba(0,0,0,0.3), 0 25px 50px -12px rgba(0,0,0,0.5)',
              }}
            >
              <img src={page.src} alt={page.label} className="max-h-[75vh]" />
            </div>
          ))}
        </div>
        <button
          onClick={() => setSpread((s) => s + 1)}
          disabled={spread >= SPREADS - 1}
          aria-label="Next page"
          className="absolute right-4 z-10 p-2 text-paper/60 hover:text-paper disabled:cursor-not-allowed disabled:opacity-20"
        >
          <PixelChevronRight className="h-12 w-12" />
        </button>
      </div>
      <div className="flex justify-center gap-2 pb-4">
        {Array.from({ length: SPREADS }).map((_, i) => (
          <button
            key={i}
            onClick={() => setSpread(i)}
            aria-label={`Page ${i * 2 + 1}`}
            className={`h-2 w-2 rounded-full transition-colors ${i === spread ? 'bg-paper' : 'bg-paper/30 hover:bg-paper/50'}`}
          />
        ))}
      </div>
    </div>
  )
}
