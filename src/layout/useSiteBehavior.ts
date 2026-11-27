import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function scrollToHash(hash: string) {
  const el = document.getElementById(decodeURIComponent(hash.replace('#', '')))
  if (!el) return false
  const header = document.querySelector('header')
  const offset = header ? header.getBoundingClientRect().height : 60
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: 'smooth' })
  return true
}

/** Behaviours the old site ran from inline scripts: hash scrolling under the fixed header and scroll-in animations. */
export function useSiteBehavior() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }
    let tries = 0
    const attempt = () => {
      if (!scrollToHash(hash) && tries++ < 20) window.setTimeout(attempt, 50)
    }
    requestAnimationFrame(attempt)
  }, [pathname, hash])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
      const href = anchor?.getAttribute('href')
      if (!anchor || !href || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      if (href === '#') window.scrollTo({ top: 0, behavior: 'smooth' })
      else if (scrollToHash(href)) history.pushState(null, '', href)
      if (e.detail > 0) window.setTimeout(() => anchor.blur(), 0)
    }
    document.addEventListener('click', onClick)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.1 },
    )
    const scan = () =>
      document.querySelectorAll('.animate-on-scroll:not(.is-visible)').forEach((el) => observer.observe(el))
    let frame = 0
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(scan)
    })
    mutations.observe(document.body, { childList: true, subtree: true })
    scan()

    return () => {
      document.removeEventListener('click', onClick)
      observer.disconnect()
      mutations.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [])
}
