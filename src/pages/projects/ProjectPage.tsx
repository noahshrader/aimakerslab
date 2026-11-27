import { useEffect, useState } from 'react'
import Footer from '@/layout/Footer'
import { Link, useLocation, useParams } from 'react-router-dom'
import ContactForm from '@/components/sections/ContactForm'
import ProjectShareButton from '@/components/sections/ProjectShareButton'
import Starfield from '@/components/forms/Starfield'
import { PixelHeart } from '@/components/projects/icons'
import { asProjectNavState, markOverviewEntry } from '@/components/projects/overviewEntry'
import { findProject, projectPath, projectPlayPath } from '@/content/projects'
import type { Project } from '@/content/projects'
import { PAGE_PATHS } from '@/i18n/routes'
import { useLang, type Lang } from '@/lib/lang'
import { usePageMeta, type PageMeta } from '@/lib/meta'
import { SITE } from '@/lib/site'

const COPY = {
  en: {
    tape: (creator: string) => `${creator} made this!`,
    play: '▶ Play',
    share: 'Share',
    copied: 'Link copied!',
    allProjects: 'See all projects →',
    builtWith: 'Built with',
    at: 'at',
    on: 'on',
    platform: '— our platform for kids',
    eyebrow: 'AI education for kids',
    heading: 'Want your kid to learn to build something like this?',
    body: 'We teach kids to think and build with AI: in weekly afterschool classes, summer camps, and inside schools. Small groups, no experience needed.',
    schools: `Want to bring ${SITE.name} to your school or community?`,
    title: (name: string, creator: string) =>
      creator ? `${name} built with AI by ${creator}` : `${name} | ${SITE.name}`,
    notFound: 'Project not found',
    backToProjects: 'See all projects',
  },
  es: {
    tape: (creator: string) => `¡Hecho por ${creator}!`,
    play: '▶ Jugar',
    share: 'Compartir',
    copied: '¡Enlace copiado!',
    allProjects: 'Ver todos los proyectos →',
    builtWith: 'Hecho con',
    at: 'en',
    on: 'con',
    platform: '— nuestra plataforma para niños',
    eyebrow: 'Educación en IA para niños',
    heading: '¿Quieres que tu hijo o hija aprenda a crear algo así?',
    body: 'Enseñamos a los niños a pensar y crear con IA: en clases extraescolares semanales, campamentos de verano y dentro de colegios. Grupos pequeños, sin experiencia previa.',
    schools: `¿Quieres llevar ${SITE.name} a tu colegio o a tu ciudad?`,
    title: (name: string, creator: string) =>
      creator ? `${name} creado con IA por ${creator}` : `${name} | ${SITE.name}`,
    notFound: 'Proyecto no encontrado',
    backToProjects: 'Ver todos los proyectos',
  },
} as const satisfies Record<Lang, unknown>

const PLAY_BUTTON_CLASS =
  'inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-ember focus-visible:ring-offset-2 px-8 py-4 text-lg rounded-cut bg-highlighter text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#A87F10] hover:bg-highlighter-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10]'

const CREDIT_LINK_CLASS =
  'rounded-organic-sm px-1 font-display text-base font-bold text-paper transition-colors duration-150 focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]'

const SCHOOLS_LINK_CLASS =
  'mt-7 inline-flex min-h-11 items-center gap-2 rounded-organic-sm px-1 text-lg font-bold text-ember-deep transition-colors hover:text-ember focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]'

const SIGNUP_HASH = '#signup'

function projectMeta(project: Project, lang: Lang): PageMeta {
  const copy = COPY[lang]
  const path = projectPath(lang, project.slug)
  return {
    title: copy.title(project.name, project.creator),
    description: project.description[lang],
    path,
    alternatePath: { en: projectPath('en', project.slug), es: projectPath('es', project.slug) },
    image: project.image,
    lang,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.name,
        description: project.description[lang],
        url: SITE.url + path,
        image: SITE.url + project.image,
        ...(project.creator && { creator: { '@type': 'Person', name: project.creator } }),
        provider: { '@type': 'EducationalOrganization', name: SITE.name, url: SITE.url },
        educationalLevel: 'Primary/Secondary',
        inLanguage: lang,
        locationCreated: {
          '@type': 'Place',
          name: 'Torre Juana',
          address: { '@type': 'PostalAddress', addressLocality: 'Alicante', addressCountry: 'ES' },
        },
      },
    ],
  }
}

function useSignupPanel() {
  const [open, setOpen] = useState(() => window.location.hash === SIGNUP_HASH)

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      if (!(event.target instanceof Element)) return
      const link = event.target.closest('a')
      if (!link || link.hash !== SIGNUP_HASH || link.pathname !== window.location.pathname) return
      event.preventDefault()
      setOpen(true)
      try {
        window.history.replaceState(window.history.state, '', SIGNUP_HASH)
      } catch {
        // Opaque origins refuse history changes; opening the panel is enough.
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (open) document.getElementById('signup')?.scrollIntoView()
  }, [open])

  return open
}

function NotFound({ lang }: { lang: Lang }) {
  const copy = COPY[lang]
  return (
    <main className="bg-paper px-6 pb-24 pt-32 text-center">
      <h1 className="font-display font-normal text-4xl text-ink">{copy.notFound}</h1>
      <Link
        to={PAGE_PATHS.projects[lang]}
        className="mt-6 inline-block text-lg font-bold text-ember-deep hover:text-ember"
      >
        {copy.backToProjects}
      </Link>
    </main>
  )
}

export default function ProjectPage() {
  const lang = useLang()
  const { slug } = useParams()
  const location = useLocation()
  const project = findProject(slug)
  const copy = COPY[lang]
  const signupOpen = useSignupPanel()

  usePageMeta(project ? projectMeta(project, lang) : { title: `${copy.notFound} | ${SITE.name}`, noindex: true, lang })

  const arrivedFromPlay = asProjectNavState(location.state).fromPlay === true
  useEffect(() => {
    if (!arrivedFromPlay) markOverviewEntry(location.pathname)
  }, [location.pathname, arrivedFromPlay])

  if (!project) return <NotFound lang={lang} />

  const { name, creator } = project
  const description = project.description[lang]

  return (
    <div lang={lang}>
      <main>
        <div className="overview-hero ground-run-plum relative flex min-h-svh flex-col overflow-hidden bg-plum pt-[var(--header-h)]">
          <Starfield />
          <div className="overview-body relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-5 py-8 md:px-8 lg:py-10">
            <div className="overview-grid grid flex-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
              <div className="displaces-field relative min-w-0 rotate-tilt-a">
                {creator && <span className="tape tape-a">{copy.tape(creator)}</span>}
                <div className="overflow-hidden rounded-organic-lg bg-plum-raised shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.7)]">
                  <span className="relative block aspect-game w-full overflow-hidden bg-plum-deep">
                    <img
                      src={project.image}
                      alt={`${name} — ${description}`}
                      width={1280}
                      height={800}
                      loading="eager"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-organic-lg shadow-[inset_0_0_0_2.5px_rgba(253,246,227,0.7)]"
                    />
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                      <Link
                        to={projectPlayPath(lang, project.slug)}
                        state={{ fromOverview: true }}
                        className={PLAY_BUTTON_CLASS}
                      >
                        {copy.play}
                      </Link>
                    </span>
                  </span>
                </div>
              </div>
              <div className="overview-stack flex min-w-0 flex-col gap-5">
                <div className="displaces-field displaces-field-text">
                  <h1 className="overview-title font-display text-4xl font-normal leading-[1.02] text-paper">{name}</h1>
                  <svg
                    viewBox="0 0 140 12"
                    width="150"
                    height="13"
                    fill="none"
                    aria-hidden="true"
                    focusable="false"
                    className="overview-title-rule mt-3 block"
                  >
                    <path
                      d="M3 7c12-6 24 4 36-1s24 5 36 0 20 3 28 1"
                      stroke="#7CC5D9"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <p className="overview-desc displaces-field displaces-field-text text-lg leading-relaxed text-paper/85">
                  {description}
                </p>
                <div className="displaces-field flex flex-wrap items-center gap-4 pt-1">
                  <ProjectShareButton
                    name={name}
                    creator={creator}
                    lang={lang}
                    label={copy.share}
                    copiedLabel={copy.copied}
                  />
                  <Link
                    to={PAGE_PATHS.projects[lang]}
                    data-credit-link
                    className="text-sm font-bold text-paper/80 transition-colors hover:text-paper"
                  >
                    {copy.allProjects}
                  </Link>
                </div>
              </div>
            </div>
            <p className="overview-credit displaces-field displaces-field-text mt-8 text-center text-xs font-medium text-paper/70 sm:text-sm">
              {copy.builtWith}{' '}
              <PixelHeart className="mx-0.5 inline-block h-4 w-4 shrink-0 align-[-0.2em] text-paper/70" /> {copy.at}{' '}
              <Link to={PAGE_PATHS.home[lang]} data-credit-link className={CREDIT_LINK_CLASS}>
                {SITE.name}
              </Link>
              <span className="-ml-1">,</span> {copy.on}{' '}
              <span className="px-1 font-display text-base font-bold text-flame">Spark</span> {copy.platform}
            </p>
          </div>
        </div>
        <div id="signup" className={`reveal-panel ground-run-plum bg-plum${signupOpen ? ' is-open' : ''}`}>
          <div className="bg-paper">
            <div className="mx-auto max-w-[760px] px-5 py-14 text-center md:px-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ember-deep">{copy.eyebrow}</p>
              <h2 className="mt-3 font-display text-3xl font-normal leading-tight text-ink">{copy.heading}</h2>
              <p className="mx-auto mt-4 max-w-[620px] text-lg leading-relaxed text-ink-2">{copy.body}</p>
              <Link to={PAGE_PATHS.schools[lang]} data-doodle-link className={SCHOOLS_LINK_CLASS}>
                {copy.schools}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <ContactForm lang={lang} surface="plum" source="project-overview" padding="sm" />
          <Footer lang={lang} />
        </div>
      </main>
    </div>
  )
}
