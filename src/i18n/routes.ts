import type { Lang } from '@/lib/lang'

/** Static pages and their English/Spanish paths. Project and blog detail pages are data-driven. */
export const PAGE_PATHS = {
  home: { en: '/', es: '/es' },
  about: { en: '/about', es: '/es/acerca' },
  schools: { en: '/schools', es: '/es/colegios' },
  camp: { en: '/ai-summer-camp-alicante', es: '/es/campamento-ia-alicante' },
  afterSchool: { en: '/after-school-activities-alicante', es: '/es/extraescolares-alicante' },
  demoDay: { en: '/demo-day', es: '/es/demo-day' },
  hackathon: { en: '/hackathon', es: '/es/hackathon' },
  partners: { en: '/partners', es: '/es/partners' },
  privacy: { en: '/privacy', es: '/es/privacidad' },
  robotics: { en: '/robotics-vs-ai-for-kids', es: '/es/robotica-vs-ia-para-ninos' },
  projects: { en: '/projects', es: '/es/proyectos' },
  blog: { en: '/blog', es: '/es/blog' },
} as const satisfies Record<string, Record<Lang, string>>

export type PageKey = keyof typeof PAGE_PATHS

export const projectsBase = (lang: Lang) => PAGE_PATHS.projects[lang]
export const blogBase = (lang: Lang) => PAGE_PATHS.blog[lang]
