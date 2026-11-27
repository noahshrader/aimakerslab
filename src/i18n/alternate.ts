import { PAGE_PATHS } from '@/i18n/routes'
import { blogAlternatePath } from '@/content/blogAlternate'
import { projectAlternatePath } from '@/content/projects'
import { langFromPath } from '@/lib/lang'

const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p)

/** Path of the same page in the other language; falls back to that language's home page. */
export function alternatePath(pathname: string): string {
  const path = trim(pathname)
  const lang = langFromPath(path)
  const other = lang === 'es' ? 'en' : 'es'
  for (const paths of Object.values(PAGE_PATHS)) if (paths[lang] === path) return paths[other]
  return blogAlternatePath(path) ?? projectAlternatePath(path) ?? PAGE_PATHS.home[other]
}
