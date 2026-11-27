import type { Lang } from '@/lib/lang'

export interface ShareTarget {
  name: string
  creator: string
  lang: Lang
}

const BUILT_WITH: Record<Lang, string> = { en: 'built with ❤️ by', es: 'hecho con ❤️ por' }

function shareUrl(lang: Lang): string {
  const url = new URL(window.location.href)
  url.searchParams.set('lang', lang)
  url.searchParams.set('from', 'share')
  url.hash = ''
  return url.toString()
}

/** Opens the native share sheet when available, otherwise copies the link and calls onCopied. */
export function shareProject({ name, creator, lang }: ShareTarget, onCopied?: () => void): void {
  const url = shareUrl(lang)
  if (typeof navigator.share === 'function') {
    const title = creator ? `${name} ${BUILT_WITH[lang]} ${creator}` : name
    navigator.share({ title, url }).catch(() => {})
    return
  }
  navigator.clipboard
    .writeText(url)
    .then(() => onCopied?.())
    .catch(() => {})
}
