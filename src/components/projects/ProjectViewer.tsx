import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { PixelChevronLeft, PixelChevronRight, PixelClose } from '@/components/sections/projectViewers/icons'
import ComicPlayer from '@/components/projects/ComicPlayer'
import { PixelHeart, PixelShare } from '@/components/projects/icons'
import { asProjectNavState, hasOverviewEntry } from '@/components/projects/overviewEntry'
import { shareProject } from '@/components/projects/shareProject'
import StoryPlayer from '@/components/projects/StoryPlayer'
import { PROJECTS, projectPath, type Project } from '@/content/projects'
import { PAGE_PATHS } from '@/i18n/routes'
import type { Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'

export interface ProjectViewerProps {
  project: Project
  lang: Lang
}

const COPY = {
  en: {
    backDemoDay: 'Demo Day',
    close: 'Close project',
    previous: 'Previous',
    next: 'Next project',
    share: 'Share',
    builtWith: 'Built with',
    by: 'by',
    at: 'at',
    loading: 'Loading project…',
    copied: 'Link copied',
  },
  es: {
    backDemoDay: 'Demo Day',
    close: 'Cerrar proyecto',
    previous: 'Anterior',
    next: 'Siguiente',
    share: 'Compartir',
    builtWith: 'Hecho con',
    by: 'por',
    at: 'en',
    loading: 'Cargando proyecto…',
    copied: 'Enlace copiado',
  },
} as const satisfies Record<Lang, Record<string, string>>

const SLOW_LOAD_MS = 8000
const TOAST_MS = 1500
const IFRAME_ALLOW = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope'

const FOCUS_RING = 'focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]'
const CLOSE_CLASS = `inline-flex h-11 w-11 shrink-0 items-center justify-center justify-self-start rounded-organic-sm text-paper/80 shadow-[inset_0_0_0_2px_rgba(253,246,227,0.28)] transition-colors duration-150 hover:bg-paper/10 hover:text-paper focus-visible:text-paper ${FOCUS_RING}`
const STEP_CLASS = `inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-organic-sm bg-plum-deep text-paper/80 shadow-[inset_0_0_0_2px_rgba(253,246,227,0.28)] transition-colors duration-150 hover:bg-plum-hi hover:text-paper focus-visible:text-paper ${FOCUS_RING}`
const CREDIT_CLASS = `rounded-organic-sm px-1 font-display text-base font-bold text-paper transition-colors duration-150 ${FOCUS_RING}`
const SHARE_CLASS =
  'inline-flex h-11 items-center gap-2 rounded-cut bg-highlighter px-3 font-sans font-extrabold text-ink shadow-[inset_0_0_0_2.5px_#16110E,0_5px_0_#A87F10] transition-[background-color,transform,box-shadow] duration-150 hover:bg-highlighter-hover hover:translate-y-[3px] hover:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] active:translate-y-[3px] active:shadow-[inset_0_0_0_2.5px_#16110E,0_2px_0_#A87F10] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B,0_5px_0_#A87F10] sm:px-4'

function PlayerContent({
  project,
  loaded,
  onLoad,
  loadingLabel,
}: {
  project: Project
  loaded: boolean
  onLoad: () => void
  loadingLabel: string
}) {
  if (project.kind === 'story') return <StoryPlayer />
  if (project.kind === 'comic') return <ComicPlayer />
  return (
    <>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-plum">
          <div className="text-center">
            <img
              src="/design/logo-bulb-paper.png"
              alt=""
              width={170}
              height={302}
              className="mx-auto mb-2 h-auto w-14"
            />
            <p className="mb-3 font-display text-xl font-normal text-paper">{SITE.name}</p>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/70">{loadingLabel}</p>
          </div>
        </div>
      )}
      <iframe
        src={project.embedUrl ?? `/p/${project.slug}/index.html`}
        className="w-full h-full border-0"
        title={project.name}
        onLoad={onLoad}
        allow={IFRAME_ALLOW}
      />
    </>
  )
}

/** Full-screen project player with a close, previous/next and share bar. */
export default function ProjectViewer({ project, lang }: ProjectViewerProps) {
  const { slug, name, creator } = project
  const copy = COPY[lang]
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const [loaded, setLoaded] = useState(false)
  const [toast, setToast] = useState(false)
  const toastTimer = useRef<number>(undefined)

  const fromDemoDay = params.get('from') === 'demo-day'
  const overviewPath = projectPath(lang, slug)
  const closePath = fromDemoDay ? PAGE_PATHS.demoDay[lang] : overviewPath
  const stepBack =
    !fromDemoDay && asProjectNavState(location.state).fromOverview === true && hasOverviewEntry(overviewPath)

  const index = Math.max(
    PROJECTS.findIndex((p) => p.slug === slug),
    0,
  )
  const previous = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(index + 1) % PROJECTS.length]
  const stepTo = (target: Project) => ({
    pathname: projectPath(lang, target.slug),
    search: fromDemoDay ? '?from=demo-day' : '',
  })

  useEffect(() => {
    setLoaded(false)
    const timer = window.setTimeout(() => setLoaded(true), SLOW_LOAD_MS)
    return () => window.clearTimeout(timer)
  }, [slug])

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (stepBack) navigate(-2)
      else navigate(closePath)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [stepBack, closePath, navigate])

  useEffect(() => () => window.clearTimeout(toastTimer.current), [])

  const onClose = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (!stepBack || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    navigate(-2)
  }

  const onShare = () =>
    shareProject({ name, creator, lang }, () => {
      setToast(true)
      window.clearTimeout(toastTimer.current)
      toastTimer.current = window.setTimeout(() => setToast(false), TOAST_MS)
    })

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-plum-deep" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
      <div className="flex-1 relative min-h-0">
        <PlayerContent project={project} loaded={loaded} onLoad={() => setLoaded(true)} loadingLabel={copy.loading} />
      </div>
      <div
        className="relative flex-shrink-0 bg-plum text-sm text-paper shadow-[inset_0_1px_0_rgba(253,246,227,0.32)]"
        style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}
      >
        <div className="grid min-h-[56px] w-full grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-1.5 sm:gap-3 sm:px-4">
          <Link
            to={closePath}
            onClick={onClose}
            className={CLOSE_CLASS}
            aria-label={`${copy.close}: ${fromDemoDay ? copy.backDemoDay : name}`}
            data-viewer-control=""
            title={copy.close}
          >
            <PixelClose className="h-4 w-4" />
          </Link>
          <div className="flex min-w-0 items-center justify-center gap-2 sm:gap-3">
            <Link
              to={stepTo(previous)}
              state={{ fromPlay: true }}
              className={STEP_CLASS}
              aria-label={`${copy.previous}: ${previous.name}`}
              data-viewer-control=""
            >
              <PixelChevronLeft className="h-4 w-4" />
            </Link>
            <p className="min-w-0 truncate text-center text-xs font-medium text-paper/70 sm:text-sm">
              {creator && (
                <span className="hidden sm:inline">
                  {copy.builtWith}{' '}
                  <PixelHeart className="mx-0.5 inline-block h-4 w-4 shrink-0 align-[-0.2em] text-paper/70" /> {copy.by}{' '}
                  <span className="font-semibold text-paper">{creator}</span> {copy.at}{' '}
                </span>
              )}
              <Link to={PAGE_PATHS.home[lang]} data-viewer-control="" data-credit-link="" className={CREDIT_CLASS}>
                {new URL(SITE.url).host}
              </Link>
            </p>
            <Link
              to={stepTo(next)}
              state={{ fromPlay: true }}
              className={STEP_CLASS}
              aria-label={`${copy.next}: ${next.name}`}
              data-viewer-control=""
            >
              <PixelChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex shrink-0 items-center justify-self-end">
            <button
              type="button"
              onClick={onShare}
              className={SHARE_CLASS}
              aria-label={copy.share}
              data-viewer-control=""
            >
              <PixelShare className="h-4 w-4" />
              <span className="font-mono text-xs uppercase tracking-[0.12em]">{copy.share}</span>
            </button>
          </div>
        </div>
        <span
          role="status"
          className={`pointer-events-none absolute bottom-full right-4 mb-2 rounded-cut bg-butter px-3 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink shadow-[inset_0_0_0_2px_#16110E,0_4px_0_rgba(22,17,14,0.35)] transition-opacity ${toast ? 'opacity-100' : 'opacity-0'}`}
        >
          {copy.copied}
        </span>
      </div>
    </div>
  )
}
