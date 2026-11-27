import { PAGE_PATHS } from '@/i18n/routes'
import { langFromPath, type Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'

export type HeaderVariant = 'home' | 'full' | 'minimal'

export interface Cta {
  label: string
  href: string
}

export interface HeaderConfig {
  variant: HeaderVariant
  whatsapp: boolean
  cta: Cta | null
}

export interface Chrome {
  header: HeaderConfig | null
  footer: boolean
}

const LABELS = {
  signUp: { en: 'Sign up', es: 'Apúntate' },
  getStarted: { en: 'Get Started', es: 'Empezar' },
  messageUs: { en: 'Message us', es: 'Escríbenos' },
  getInTouch: { en: 'Get in Touch', es: 'Escríbenos' },
} as const satisfies Record<string, Record<Lang, string>>

const cta = (key: keyof typeof LABELS, lang: Lang, href: string): Cta => ({ label: LABELS[key][lang], href })

const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

/** Which header and footer each route shows, mirroring the old site page by page. */
export function getChrome(pathname: string): Chrome {
  const path = trim(pathname)
  const lang = langFromPath(path)
  const is = (key: keyof typeof PAGE_PATHS) => path === PAGE_PATHS[key][lang]
  const under = (key: keyof typeof PAGE_PATHS) => path.startsWith(PAGE_PATHS[key][lang] + '/')
  const minimal = (c: Cta | null, whatsapp = true): Chrome => ({
    header: { variant: 'minimal', whatsapp, cta: c },
    footer: true,
  })

  if (is('home'))
    return { header: { variant: 'home', whatsapp: false, cta: cta('signUp', lang, '#contact') }, footer: true }
  if (is('blog') || under('blog'))
    return { header: { variant: 'full', whatsapp: true, cta: cta('signUp', lang, '#contact') }, footer: true }
  if (under('projects') && path.endsWith('/play')) return { header: null, footer: false }
  // Project pages render the footer themselves, inside their collapsible sign-up panel.
  if (under('projects')) return { header: minimal(cta('signUp', lang, '#signup')).header, footer: false }
  if (is('projects')) return minimal(cta('signUp', lang, '#contact'), false)
  if (is('schools')) return minimal(cta('getStarted', lang, '#school-contact'))
  if (is('partners')) return minimal(cta('getInTouch', lang, '#partner-contact'))
  if (is('hackathon')) return minimal(cta('messageUs', lang, SITE.whatsapp))
  if (is('privacy')) return minimal(cta('signUp', lang, PAGE_PATHS.home[lang] + '#contact'))
  if (is('demoDay')) return minimal(null)
  if (is('camp') || is('afterSchool') || is('robotics')) return minimal(cta('signUp', lang, '#contact'))
  return minimal(null, false)
}
