import { useEffect } from 'react'
import { SITE } from './site'

export interface PageMeta {
  title: string
  description?: string
  /** Path of this page, e.g. "/schools". Used for canonical and og:url. */
  path?: string
  /** Alternate-language paths for hreflang, if the page has a translation. */
  alternatePath?: { en?: string; es?: string }
  image?: string
  noindex?: boolean
  lang?: 'en' | 'es'
  /** schema.org JSON-LD objects */
  jsonLd?: unknown[]
}

const MANAGED = 'data-managed-meta'

/** Sets document title and head tags for the current page, replacing the previous page's tags. */
export function usePageMeta(meta: PageMeta) {
  const key = JSON.stringify(meta)
  useEffect(() => {
    const m: PageMeta = JSON.parse(key)
    document.title = m.title
    document.documentElement.lang = m.lang ?? 'en'
    document.head.querySelectorAll(`[${MANAGED}]`).forEach((n) => n.remove())

    const abs = (p: string) => (p.startsWith('http') ? p : SITE.url + p)
    const add = (tag: string, attrs: Record<string, string>) => {
      const el = document.createElement(tag)
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
      el.setAttribute(MANAGED, '')
      document.head.appendChild(el)
      return el
    }
    const meta_ = (name: string, content: string, attr: 'name' | 'property' = 'name') =>
      add('meta', { [attr]: name, content })

    if (m.description) {
      meta_('description', m.description)
      meta_('og:description', m.description, 'property')
      meta_('twitter:description', m.description)
    }
    meta_('og:title', m.title, 'property')
    meta_('twitter:title', m.title)
    meta_('og:type', 'website', 'property')
    meta_('og:site_name', SITE.name, 'property')
    meta_('twitter:card', 'summary_large_image')
    if (m.image) {
      meta_('og:image', abs(m.image), 'property')
      meta_('twitter:image', abs(m.image))
    }
    if (m.noindex) meta_('robots', 'noindex, follow')
    if (m.path) {
      add('link', { rel: 'canonical', href: abs(m.path) })
      meta_('og:url', abs(m.path), 'property')
    }
    if (m.alternatePath) {
      for (const [l, p] of Object.entries(m.alternatePath))
        if (p) add('link', { rel: 'alternate', hreflang: l, href: abs(p) })
      if (m.alternatePath.en) add('link', { rel: 'alternate', hreflang: 'x-default', href: abs(m.alternatePath.en) })
    }
    for (const obj of m.jsonLd ?? []) {
      add('script', { type: 'application/ld+json' }).textContent = JSON.stringify(obj)
    }
  }, [key])
}
