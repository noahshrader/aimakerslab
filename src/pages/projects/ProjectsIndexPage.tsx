import ProjectsGallery from '@/components/sections/ProjectsGallery'
import { PAGE_PATHS } from '@/i18n/routes'
import { useLang, type Lang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'
import { SITE } from '@/lib/site'

const META = {
  en: {
    title: `AI Projects Built by Kids | ${SITE.name} Alicante`,
    description: `Explore apps, games, comics, and creative AI projects built by ${SITE.name} students in Alicante.`,
  },
  es: {
    title: `Proyectos de IA creados por niños | ${SITE.name} Alicante`,
    description: `Explora apps, juegos, cómics y proyectos creativos de IA creados por alumnos de ${SITE.name} en Alicante.`,
  },
} as const satisfies Record<Lang, { title: string; description: string }>

export default function ProjectsIndexPage() {
  const lang = useLang()

  usePageMeta({
    ...META[lang],
    path: PAGE_PATHS.projects[lang],
    alternatePath: PAGE_PATHS.projects,
    lang,
  })

  return <ProjectsGallery lang={lang} />
}
