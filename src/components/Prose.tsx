import { useNavigate } from 'react-router-dom'
import type { MouseEvent } from 'react'

interface ProseProps {
  html: string
  className?: string
  as?: 'div' | 'article'
}

const HASH_SCROLL_DELAY_MS = 50

/** Renders trusted, build-time HTML and routes its internal links through react-router. */
export default function Prose({ html, className, as: Tag = 'div' }: ProseProps) {
  const navigate = useNavigate()

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (!(event.target instanceof Element)) return
    const anchor = event.target.closest('a')
    if (!anchor || !event.currentTarget.contains(anchor)) return
    if (anchor.hasAttribute('download')) return
    if (anchor.target && anchor.target !== '_self') return
    const href = anchor.getAttribute('href')
    if (!href || !href.startsWith('/') || href.startsWith('//')) return

    event.preventDefault()
    navigate(href)
    const hash = href.split('#')[1]
    if (hash) {
      window.setTimeout(() => document.getElementById(hash)?.scrollIntoView(), HASH_SCROLL_DELAY_MS)
    }
  }

  return <Tag className={className} onClick={handleClick} dangerouslySetInnerHTML={{ __html: html }} />
}
