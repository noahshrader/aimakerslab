import { Link } from 'react-router-dom'
import { PAGE_PATHS } from '@/i18n/routes'
import type { Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'
import { WhatsAppIcon } from '@/components/icons'

const COPY = {
  en: {
    tagline: 'AI Education for Kids',
    camp: 'Summer Camp',
    projects: 'Projects',
    schools: 'For Schools',
    blog: 'Blog',
    privacy: 'Privacy',
    aria: 'Site links',
  },
  es: {
    tagline: 'Educación en IA para niños',
    camp: 'Campamento',
    projects: 'Proyectos',
    schools: 'Colegios',
    blog: 'Blog',
    privacy: 'Privacidad',
    aria: 'Enlaces del sitio',
  },
} as const

const LINK = 'inline-flex min-h-11 items-center px-1 text-paper/70 transition-colors duration-150 hover:text-paper'

export default function Footer({ lang }: { lang: Lang }) {
  const t = COPY[lang]
  const links = [
    [PAGE_PATHS.camp[lang], t.camp],
    [PAGE_PATHS.projects[lang], t.projects],
    [PAGE_PATHS.schools[lang], t.schools],
    [PAGE_PATHS.blog[lang], t.blog],
    [PAGE_PATHS.privacy[lang], t.privacy],
  ] as const
  return (
    <footer className="border-t border-paper/15 bg-plum px-6 py-8">
      <div className="mx-auto max-w-[1100px] text-center">
        <p className="mb-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 font-mono text-xs text-paper/70">
          <Link
            to={PAGE_PATHS.home[lang]}
            className="inline-flex min-h-11 items-center gap-2 text-paper transition-colors hover:text-paper"
          >
            <img
              src="/design/logo-bulb-yellow.png"
              alt=""
              className="h-[30px] w-auto shrink-0"
              loading="lazy"
              decoding="async"
              width="170"
              height="302"
              aria-hidden="true"
            />
            <span className="font-display text-xl font-normal leading-none">{SITE.name}</span>
          </Link>
          <span>{t.tagline}</span>
        </p>
        <nav aria-label={t.aria}>
          <ul className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-sans text-sm">
            {links.map(([to, label]) => (
              <li key={to}>
                <Link to={to} className={LINK}>
                  {label}
                </Link>
              </li>
            ))}
            <li aria-hidden="true" className="text-paper/70">
              ·
            </li>
            <li>
              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 px-1 text-paper/70 transition-colors duration-150 hover:text-paper"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-paper" />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={LINK}>
                Email
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
