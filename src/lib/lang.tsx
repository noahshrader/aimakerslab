import { useLocation } from 'react-router-dom'

export type Lang = 'en' | 'es'

/** The Spanish site lives under /es; everything else is English. */
export function langFromPath(pathname: string): Lang {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'en'
}

export function useLang(): Lang {
  return langFromPath(useLocation().pathname)
}
