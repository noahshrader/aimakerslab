import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { alternatePath } from '@/i18n/alternate'
import { PAGE_PATHS } from '@/i18n/routes'
import type { Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'
import { CloseIcon, MenuIcon } from '@/components/icons'
import type { Cta, HeaderConfig } from './chrome'
import Button from '@/components/Button'
import { HEADER_CONTROLS, LANG_TOGGLE, MOBILE_PANEL_WRAP, SEG_ACTIVE, SEG_IDLE } from './classes'

const NAV = {
  en: [
    ['projects', 'Projects'],
    ['blog', 'Blog'],
    ['program', 'Programs'],
    ['about', 'About'],
    ['schools', 'For Schools'],
  ],
  es: [
    ['projects', 'Proyectos'],
    ['blog', 'Blog'],
    ['program', 'Programas'],
    ['about', 'Acerca de'],
    ['schools', 'Para colegios'],
  ],
} as const

const COPY = {
  en: { menu: 'Menu', toggle: 'Switch to Spanish' },
  es: { menu: 'Menú', toggle: 'Cambiar a inglés' },
} as const

function navTarget(id: string, lang: Lang, variant: HeaderConfig['variant']) {
  if (id === 'blog') return { href: PAGE_PATHS.blog[lang], external: false }
  if (id === 'projects') return { href: PAGE_PATHS.projects[lang], external: false }
  if (id === 'about') return { href: PAGE_PATHS.about[lang], external: false }
  if (id === 'schools') return { href: PAGE_PATHS.schools[lang], external: false }
  const home = PAGE_PATHS.home[lang]
  return variant === 'home'
    ? { href: `#${id}`, external: true }
    : { href: `${home === '/' ? '' : home}/#${id}`, external: false }
}

function Anchor({
  href,
  className,
  children,
  current,
  ...rest
}: {
  href: string
  className?: string
  children: React.ReactNode
  current?: boolean
  'data-header-cta'?: string
  'data-nav-link'?: string
}) {
  const props = { className, 'aria-current': current ? ('page' as const) : undefined, ...rest }
  if (href.startsWith('/'))
    return (
      <Link to={href} {...props}>
        {children}
      </Link>
    )
  const external = /^https?:/.test(href)
  return (
    <a href={href} {...props} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  )
}

function CtaButton({ cta, size }: { cta: Cta; size: 'xs' | 'sm' }) {
  return (
    <Button href={cta.href} tone="accent" size={size} className="whitespace-nowrap" data-header-cta="">
      {cta.label}
    </Button>
  )
}

function LangToggle({ lang }: { lang: Lang }) {
  const { pathname } = useLocation()
  return (
    <Link to={alternatePath(pathname)} className={LANG_TOGGLE} aria-label={COPY[lang].toggle} data-lang-toggle="">
      <span className={lang === 'es' ? SEG_ACTIVE : SEG_IDLE}>ES</span>
      <span className={lang === 'en' ? SEG_ACTIVE : SEG_IDLE}>EN</span>
    </Link>
  )
}

export default function Header({ lang, config }: { lang: Lang; config: HeaderConfig }) {
  const [open, setOpen] = useState(false)
  const { variant, cta } = config
  const t = COPY[lang]
  const hasNav = variant !== 'minimal'
  const { pathname } = useLocation()

  const navLinks = (cls: string, onClick?: () => void) =>
    NAV[lang].map(([id, label]) => {
      const { href } = navTarget(id, lang, variant)
      return (
        <Anchor
          key={id}
          href={href}
          className={cls}
          current={href === pathname}
          data-nav-link={cls.includes('py-2') ? undefined : ''}
        >
          <span onClick={onClick} className="contents">
            {label}
          </span>
        </Anchor>
      )
    })

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-night">
      <div
        className="max-w-[1200px] mx-auto flex items-center justify-between gap-2 px-3 md:px-6"
        style={{ paddingTop: 'max(0.625rem, env(safe-area-inset-top))', paddingBottom: '0.625rem' }}
      >
        <Link to={PAGE_PATHS.home[lang]} className="flex min-h-11 min-w-0 items-center gap-2">
          <img
            src="/design/logo-bulb-yellow.png"
            alt=""
            className="h-10 w-auto shrink-0 [filter:drop-shadow(0_0_1px_#121921)_drop-shadow(0_0_2px_rgba(18,25,33,0.55))]"
            loading="lazy"
            decoding="async"
            width="170"
            height="302"
            aria-hidden="true"
          />
          <span className="relative top-px hidden whitespace-nowrap font-display text-xl font-normal leading-none text-paper min-[400px]:inline">
            {SITE.name}
          </span>
        </Link>
        <div className={HEADER_CONTROLS}>
          {hasNav ? (
            <>
              <nav className="hidden lg:flex items-center gap-4 text-sm">
                {navLinks('text-paper/70 transition-colors')}
                <LangToggle lang={lang} />
                {cta && <CtaButton cta={cta} size="sm" />}
              </nav>
              <div className="flex lg:hidden items-center gap-1">
                <LangToggle lang={lang} />
                {cta && <CtaButton cta={cta} size="xs" />}
                <button
                  className="p-2 text-paper/70 hover:text-paper hover:bg-paper/10 rounded-organic-sm transition-colors"
                  aria-label={t.menu}
                  aria-expanded={open}
                  onClick={() => setOpen((o) => !o)}
                >
                  {open ? <CloseIcon /> : <MenuIcon />}
                </button>
              </div>
            </>
          ) : (
            <>
              <LangToggle lang={lang} />
              {cta && <CtaButton cta={cta} size="sm" />}
            </>
          )}
        </div>
      </div>
      {hasNav && (
        <div className={MOBILE_PANEL_WRAP}>
          <nav
            hidden={!open}
            className="lg:hidden border-t border-paper/15 bg-night px-4 py-3 flex flex-col gap-2"
            onClick={(e) => e.target instanceof Element && e.target.closest('a') && setOpen(false)}
          >
            {navLinks('py-2 text-paper/70 hover:text-paper transition-colors')}
          </nav>
        </div>
      )}
    </header>
  )
}
