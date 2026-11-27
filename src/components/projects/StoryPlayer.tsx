import { useEffect, useState } from 'react'
import { PixelChevronLeft, PixelChevronRight } from '@/components/sections/projectViewers/icons'
import { HALLOWEEN_CHAPTERS, HALLOWEEN_CHAPTER_IMAGES } from '@/components/sections/projectViewers/halloweenChapters'

const LAST = HALLOWEEN_CHAPTERS.length - 1

function Paragraphs({ content }: { content: string }) {
  return (
    <div className="prose prose-stone prose-sm max-w-none font-serif">
      {content.split('\n\n').map((paragraph, i) => (
        <p key={i} className="text-stone-800 leading-relaxed mb-4">
          {paragraph}
        </p>
      ))}
    </div>
  )
}

/** The Halloween House illustrated novel: stacked on phones, side by side from md up. */
export default function StoryPlayer() {
  const [index, setIndex] = useState(0)
  const chapter = HALLOWEEN_CHAPTERS[index]
  const image = HALLOWEEN_CHAPTER_IMAGES[index + 1]
  const total = HALLOWEEN_CHAPTERS.length

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight' && index < LAST) setIndex((i) => i + 1)
      if (event.key === 'ArrowLeft' && index > 0) setIndex((i) => i - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index])

  return (
    <div className="h-full w-full flex flex-col bg-stone-900">
      <div className="md:hidden flex-1 overflow-y-auto bg-amber-50">
        {image && (
          <div className="relative w-full h-48 bg-stone-900">
            <img src={image} alt={`Chapter ${index + 1}`} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="bg-orange-900/10 px-5 py-4 border-b border-orange-900/20">
          <div className="text-orange-800/60 text-sm font-serif mb-1">Chapter {index + 1}</div>
          <h2 className="text-xl font-serif font-bold text-orange-950">{chapter.title}</h2>
        </div>
        <div className="px-5 py-5">
          <Paragraphs content={chapter.content} />
        </div>
        <div className="sticky bottom-0 bg-amber-50 border-t border-orange-900/10 px-5 py-3 flex items-center justify-between">
          <button
            onClick={() => setIndex((i) => i - 1)}
            disabled={index === 0}
            aria-label="Previous chapter"
            className="text-orange-800 disabled:opacity-30 p-2"
          >
            <PixelChevronLeft className="h-6 w-6" />
          </button>
          <span className="text-stone-500 text-sm">
            {index + 1} of {total}
          </span>
          <button
            onClick={() => setIndex((i) => i + 1)}
            disabled={index >= LAST}
            aria-label="Next chapter"
            className="text-orange-800 disabled:opacity-30 p-2"
          >
            <PixelChevronRight className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div className="hidden min-h-0 flex-1 items-center justify-center overflow-hidden p-8 md:flex">
        <button
          onClick={() => setIndex((i) => i - 1)}
          disabled={index === 0}
          aria-label="Previous chapter"
          className="absolute left-4 text-stone-500 hover:text-white disabled:opacity-20 p-2 z-10"
        >
          <PixelChevronLeft className="h-12 w-12" />
        </button>
        <div className="flex h-full max-h-[85vh] w-full max-w-5xl overflow-hidden rounded-lg bg-amber-50 shadow-2xl">
          {image && (
            <div className="w-2/5 relative bg-stone-900 flex-shrink-0">
              <img src={image} alt={`Chapter ${index + 1}`} className="absolute inset-0 w-full h-full object-cover" />
            </div>
          )}
          <div className="flex-1 flex flex-col">
            <div className="bg-orange-900/10 px-8 py-6 border-b border-orange-900/20">
              <div className="text-orange-800/60 text-sm font-serif mb-1">Chapter {index + 1}</div>
              <h2 className="text-2xl font-serif font-bold text-orange-950">{chapter.title}</h2>
            </div>
            <div className="flex-1 overflow-y-auto px-8 py-6">
              <Paragraphs content={chapter.content} />
            </div>
            <div className="px-8 py-3 border-t border-orange-900/10 text-center text-stone-400 text-sm">
              {index + 1} of {total}
            </div>
          </div>
        </div>
        <button
          onClick={() => setIndex((i) => i + 1)}
          disabled={index >= LAST}
          aria-label="Next chapter"
          className="absolute right-4 text-stone-500 hover:text-white disabled:opacity-20 p-2 z-10"
        >
          <PixelChevronRight className="h-12 w-12" />
        </button>
      </div>

      <div className="hidden md:flex justify-center gap-2 pb-4">
        {HALLOWEEN_CHAPTERS.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Chapter ${i + 1}`}
            className={`w-2 h-2 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-stone-600 hover:bg-stone-500'}`}
          />
        ))}
      </div>
    </div>
  )
}
