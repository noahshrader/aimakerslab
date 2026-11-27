import { Link, useParams } from 'react-router-dom'
import ProjectViewer from '@/components/projects/ProjectViewer'
import { findProject, projectPlayPath } from '@/content/projects'
import { PAGE_PATHS } from '@/i18n/routes'
import { useLang, type Lang } from '@/lib/lang'
import { usePageMeta, type PageMeta } from '@/lib/meta'
import { SITE } from '@/lib/site'

const TITLES = {
  en: (name: string, creator: string) => (creator ? `Play ${name} by ${creator}` : `Play ${name} | ${SITE.name}`),
  es: (name: string, creator: string) =>
    creator ? `Juega a ${name}, de ${creator}` : `Juega a ${name} | ${SITE.name}`,
} as const satisfies Record<Lang, (name: string, creator: string) => string>

const NOT_FOUND = {
  en: { title: 'Project not found', back: 'See all projects' },
  es: { title: 'Proyecto no encontrado', back: 'Ver todos los proyectos' },
} as const satisfies Record<Lang, { title: string; back: string }>

/** Full-screen player. The router renders this without the site header and footer. */
export default function PlayPage() {
  const lang = useLang()
  const { slug } = useParams()
  const project = findProject(slug)

  const meta: PageMeta = project
    ? {
        title: TITLES[lang](project.name, project.creator),
        description: project.description[lang],
        path: projectPlayPath(lang, project.slug),
        alternatePath: { en: projectPlayPath('en', project.slug), es: projectPlayPath('es', project.slug) },
        noindex: true,
        lang,
      }
    : { title: `${NOT_FOUND[lang].title} | ${SITE.name}`, noindex: true, lang }
  usePageMeta(meta)

  if (!project) {
    return (
      <main className="flex min-h-svh flex-col items-center justify-center bg-night-deep px-6 text-center text-paper">
        <h1 className="font-display text-3xl font-normal">{NOT_FOUND[lang].title}</h1>
        <Link to={PAGE_PATHS.projects[lang]} className="mt-6 text-lg font-bold text-paper/80 hover:text-paper">
          {NOT_FOUND[lang].back}
        </Link>
      </main>
    )
  }

  return (
    <>
      <h1 className="sr-only">{project.name}</h1>
      <ProjectViewer project={project} lang={lang} />
    </>
  )
}
