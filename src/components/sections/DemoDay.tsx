import { useEffect } from 'react'
import ContactForm from '@/components/sections/ContactForm'
import type { Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'
import DemoDayCard, { DEMO_DAY_SCROLL_KEY } from './demoDay/DemoDayCard'
import { CAMP_PROJECTS, SHOWCASE_PROJECTS, STORY_PROJECTS } from './demoDay/demoDayLineup'
import ProjectThumb from './demoDay/ProjectThumb'

interface DemoDayProps {
  lang: Lang
}

const COPY = {
  en: {
    eventSeries: 'Summer Camp 2026',
    scrollPrompt: 'Explore',
    buildTitle: 'What They Built in Five Days',
    storiesTitle: 'Stories They Brought to Life',
    whatsNextTitle: "What's next",
    whatsNextBody: `Weekly ${SITE.name} classes continue in the fall for all age groups.`,
    learnMore: 'Sign up',
  },
  es: {
    eventSeries: 'Campamento de verano 2026',
    scrollPrompt: 'Explorar',
    buildTitle: 'Lo que crearon en cinco días',
    storiesTitle: 'Historias que cobraron vida',
    whatsNextTitle: '¿Qué sigue?',
    whatsNextBody: `Las clases semanales de ${SITE.name} continúan en otoño para todos los grupos.`,
    learnMore: 'Apúntate',
  },
} as const

const FLOAT_POSITIONS = [
  'top-[5%] left-[3%]',
  'top-[8%] right-[5%]',
  'top-[35%] left-[15%]',
  'top-[30%] right-[10%]',
  'bottom-[25%] left-[8%]',
  'bottom-[15%] right-[3%]',
  'bottom-[5%] left-[40%]',
]

const FLOAT_ANIMATIONS = [
  'animate-drift-1',
  'animate-drift-2',
  'animate-drift-3',
  'animate-drift-4',
  'animate-drift-5',
  'animate-drift-6',
  'animate-drift-7',
]

export default function DemoDay({ lang }: DemoDayProps) {
  const copy = COPY[lang]

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(DEMO_DAY_SCROLL_KEY)
      if (saved) {
        sessionStorage.removeItem(DEMO_DAY_SCROLL_KEY)
        window.scrollTo({ top: parseInt(saved, 10), behavior: 'instant' })
      }
    } catch {
      // storage unavailable: start at the top
    }
  }, [])

  return (
    <div lang={lang}>
      <section className="relative flex flex-col items-center justify-center bg-night-deep overflow-hidden min-h-screen">
        <div className="absolute inset-0 opacity-[0.2]">
          {CAMP_PROJECTS.map((project, i) => (
            <div
              key={project.slug}
              className={`absolute w-[200px] h-[133px] rounded-lg overflow-hidden ${FLOAT_POSITIONS[i % FLOAT_POSITIONS.length]} ${FLOAT_ANIMATIONS[i % FLOAT_ANIMATIONS.length]}`}
            >
              <ProjectThumb project={project} decorative imageClassName="object-cover" sizes="200px" />
            </div>
          ))}
        </div>
        <div className="relative z-10 flex flex-col items-center text-center px-6 py-[clamp(32px,6vh,80px)]">
          <img
            src="/design/logo-bulb-yellow.png"
            alt={SITE.name}
            width={170}
            height={302}
            className="mb-6 h-auto w-24"
            decoding="async"
            fetchPriority="high"
          />
          <h1 className="mb-2 font-display text-6xl md:text-8xl font-normal text-paper">Demo Day</h1>
          <p className="mb-4 font-display text-xl md:text-2xl text-paper/80">{SITE.name}</p>
          <p className="font-mono text-base md:text-lg tracking-wide text-paper/60">{copy.eventSeries}</p>
        </div>
        <a
          href="#stories"
          className="absolute bottom-10 z-10 flex flex-col items-center gap-2 text-paper/60 hover:text-paper transition-colors animate-bounce motion-reduce:animate-none"
        >
          <span className="text-xs font-mono tracking-widest uppercase">{copy.scrollPrompt}</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </a>
      </section>

      <section id="stories" className="py-20 px-6 bg-paper border-t border-ink/15">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-3 font-display text-2xl md:text-3xl font-normal text-ink">{copy.storiesTitle}</h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {STORY_PROJECTS.map((project) => (
              <DemoDayCard key={project.slug} project={project} lang={lang} showLabel={false} />
            ))}
          </div>
        </div>
      </section>

      <section id="showcase" className="pt-16 pb-20 px-6 bg-mist border-t border-ink/15">
        <div className="max-w-6xl mx-auto">
          <h2 className="mb-6 font-display text-2xl font-normal text-ink">{copy.buildTitle}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SHOWCASE_PROJECTS.map((project) => (
              <DemoDayCard key={project.slug} project={project} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-paper border-t border-ink/15">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="mb-4 font-display text-2xl md:text-3xl font-normal text-ink">{copy.whatsNextTitle}</h2>
          <p className="mb-8 text-lg leading-relaxed text-ink-2">{copy.whatsNextBody}</p>
          <a
            href="#contact"
            className="inline-flex min-h-11 items-center justify-center rounded-cut bg-cobalt px-6 py-3 font-bold text-paper shadow-[inset_0_0_0_2.5px_#12171d,0_5px_0_#26359a] transition-[background-color,transform,box-shadow] duration-150 hover:bg-cobalt-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#12171d,0_2px_0_#26359a] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#12171d,0_2px_0_#26359a]"
          >
            {copy.learnMore}
          </a>
        </div>
      </section>

      <ContactForm lang={lang} source="demo-day" />
    </div>
  )
}
