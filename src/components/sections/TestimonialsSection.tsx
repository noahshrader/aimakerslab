import { useEffect, useState } from 'react'
import type { Lang } from '@/lib/lang'
import { TESTIMONIALS, type Testimonial } from './testimonialsData'

interface TestimonialsSectionProps {
  lang: Lang
}

const GOOGLE_REVIEWS_URL = 'https://share.google/uSRXvSPL35NkjnkPv'

const RADII = [
  '26px 34px 22px 40px / 34px 24px 38px 26px',
  '38px 22px 36px 24px / 24px 40px 22px 34px',
  '22px 40px 28px 32px / 40px 26px 32px 22px',
]

const ROTATIONS = [
  'rotate-[-0.5deg] md:rotate-[-1.1deg]',
  'rotate-[0.4deg] md:rotate-[0.9deg]',
  'rotate-[-0.3deg] md:rotate-[-0.6deg]',
]

const STARS = [
  { d: 'M12.1 2.4 14.4 8.5 20.9 8.9 15.9 13.1 17.5 19.4 12.0 16.0 6.4 19.2 8.2 13.0 3.2 8.7 9.7 8.5 Z', tilt: '-2deg' },
  {
    d: 'M11.9 2.2 14.2 8.7 20.8 8.8 15.7 13.0 17.4 19.3 12.1 15.8 6.6 19.4 8.0 12.9 3.0 8.6 9.6 8.4 Z',
    tilt: '1.5deg',
  },
  {
    d: 'M12.2 2.5 14.5 8.4 20.9 9.0 16.0 13.3 17.6 19.2 12.0 16.1 6.5 19.3 8.1 13.1 3.1 8.5 9.8 8.6 Z',
    tilt: '-0.5deg',
  },
  { d: 'M12.0 2.3 14.3 8.6 20.7 8.7 15.8 13.2 17.3 19.4 11.9 15.9 6.3 19.1 8.3 12.8 3.2 8.8 9.7 8.3 Z', tilt: '2deg' },
  {
    d: 'M12.1 2.6 14.4 8.5 21.0 8.9 15.9 12.9 17.5 19.1 12.1 16.0 6.5 19.4 8.0 13.2 3.1 8.6 9.6 8.5 Z',
    tilt: '-1.5deg',
  },
]

/** Shuffles, then moves the second and later quotes from the same source group to the end. */
function shuffledOrder(items: Testimonial[]): number[] {
  const order = items.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const seen = new Set<string>()
  const first: number[] = []
  const rest: number[] = []
  for (const index of order) {
    const group = items[index].sourceGroup
    if (seen.has(group)) rest.push(index)
    else {
      seen.add(group)
      first.push(index)
    }
  }
  return [...first, ...rest]
}

function Quote({ item }: { item: Testimonial }) {
  if (!item.highlight) return <>{item.quote}</>
  const [before, after] = item.quote.split(item.highlight)
  return (
    <>
      {before}
      <strong className="text-ink">{item.highlight}</strong>
      {after}
    </>
  )
}

export default function TestimonialsSection({ lang }: TestimonialsSectionProps) {
  const copy = TESTIMONIALS[lang]
  const parents = copy.items.filter((item) => item.type === 'parent')
  const [order, setOrder] = useState<number[]>(() => parents.map((_, i) => i))

  useEffect(() => {
    setOrder(shuffledOrder(parents))
  }, [lang])

  const visible = order.map((i) => parents[i]).filter(Boolean)

  return (
    <section className="relative  py-14 md:py-20 px-5 md:px-6 bg-paper text-ink  ">
      <div className="relative z-10 max-w-5xl mx-auto">
        <header className="text-center">
          <h2 className="font-display font-normal text-2xl md:text-3xl ">{copy.title}</h2>
          <div className="mb-8 mt-4 flex justify-center">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-max items-center gap-2.5 rounded-[16px_11px_18px_13px/11px_18px_13px_17px] bg-white px-5 py-3 shadow-stroke transition-colors duration-150 hover:bg-butter focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]"
            >
              <span className="flex gap-0.5" aria-hidden="true">
                {STARS.map((star, i) => (
                  <svg
                    key={i}
                    className="h-[22px] w-[22px]"
                    style={{ transform: `rotate(${star.tilt})` }}
                    viewBox="0 0 24 24"
                    fill="#FFC93D"
                    stroke="#16110E"
                    strokeWidth={1.7}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d={star.d} />
                  </svg>
                ))}
              </span>
              <span className="text-lg font-bold text-ink">{copy.googleLabel}</span>
            </a>
          </div>
        </header>
        <div className="scrollbar-hide -mx-5 flex snap-x scroll-p-5 items-start gap-5 overflow-x-auto px-5 pb-5 pt-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-2 md:py-3">
          {visible.map((item, i) => (
            <blockquote
              key={item.author + item.role}
              style={{ borderRadius: RADII[i % RADII.length] }}
              className={[
                'flex w-[340px] max-w-[85vw] shrink-0 snap-start flex-col bg-white p-7 shadow-stroke md:w-auto md:max-w-none md:shrink',
                i >= 3 ? 'md:hidden' : '',
                ROTATIONS[i % ROTATIONS.length],
              ].join(' ')}
            >
              <p className="mb-5 font-sans text-lg leading-relaxed text-ink-2">
                <span aria-hidden="true">“</span>
                <Quote item={item} />
              </p>
              <footer className="font-mono text-sm text-ink">
                <span>{item.author}</span>
                <span className="mt-1 block text-xs text-ink-3">{item.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
