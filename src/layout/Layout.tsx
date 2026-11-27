import { Suspense } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { langFromPath } from '@/lib/lang'
import { getChrome } from './chrome'
import Footer from './Footer'
import Header from './Header'
import { useSiteBehavior } from './useSiteBehavior'

export default function Layout() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const chrome = getChrome(pathname)
  useSiteBehavior()

  return (
    <div className="min-h-screen bg-paper font-sans text-ink">
      {chrome.header && <Header lang={lang} config={chrome.header} />}
      <Suspense fallback={<div className="min-h-screen" />}>
        <Outlet />
      </Suspense>
      {chrome.footer && <Footer lang={lang} />}
    </div>
  )
}
