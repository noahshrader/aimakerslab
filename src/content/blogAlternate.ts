import { blogBase } from '@/i18n/routes'
import type { Lang } from '@/lib/lang'
import alternates from './blog/alternates.json'

const SLUGS: Record<Lang, Record<string, string>> = alternates

export const blogPostPath = (lang: Lang, slug: string) => `${blogBase(lang)}/${slug}`

/** The other language's path for a blog index or post path, if there is one. Kept free of post bodies so the layout stays small. */
export function blogAlternatePath(pathname: string): string | undefined {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  for (const lang of ['en', 'es'] as const) {
    const other = lang === 'en' ? 'es' : 'en'
    const base = blogBase(lang)
    if (path === base) return blogBase(other)
    if (!path.startsWith(`${base}/`)) continue
    const alternate = SLUGS[lang][path.slice(base.length + 1)]
    return alternate ? blogPostPath(other, alternate) : undefined
  }
  return undefined
}
