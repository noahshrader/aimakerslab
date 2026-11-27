import { Link } from 'react-router-dom'
import type { Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'
import { PAGE_PATHS } from '@/i18n/routes'

const COPY = {
  en: {
    heading: 'Want your child to learn to think and build with AI?',
    button: 'Sign up',
    schools: `Want to bring ${SITE.name} to your school or community?`,
  },
  es: {
    heading: '¿Quieres que tu hijo aprenda a pensar y construir con IA?',
    button: 'Apúntate',
    schools: `¿Quieres llevar ${SITE.name} a tu colegio o a tu ciudad?`,
  },
} as const satisfies Record<Lang, Record<string, string>>

const BUTTON_CLASS =
  'inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut bg-ember text-white shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#8A2C07] hover:bg-ember-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#8A2C07]'

interface BlogCtaProps {
  lang: Lang
  /** Background utility for the band: the index uses linen, posts use paper. */
  background: 'bg-linen' | 'bg-paper'
  withSchoolsLink?: boolean
}

export default function BlogCta({ lang, background, withSchoolsLink = false }: BlogCtaProps) {
  const copy = COPY[lang]
  return (
    <section className={`border-y border-ink/15 ${background} px-5 py-16 md:px-6`}>
      <div className="mx-auto max-w-[720px] text-center">
        <h2 className="mb-7 font-display text-2xl font-normal text-ink md:text-3xl">{copy.heading}</h2>
        <a href="#contact" className={BUTTON_CLASS}>
          {copy.button}
        </a>
        {withSchoolsLink && (
          <div className="mt-7">
            <Link
              to={PAGE_PATHS.schools[lang]}
              className="inline-flex min-h-11 items-center gap-2 rounded-organic-sm px-1 text-base font-bold text-ember-deep transition-colors hover:text-ember focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]"
            >
              {copy.schools}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
