import { Link } from 'react-router-dom'
import { PAGE_PATHS } from '@/i18n/routes'
import { useLang } from '@/lib/lang'
import { usePageMeta } from '@/lib/meta'
import { SITE } from '@/lib/site'

const COPY = {
  en: { title: 'Page not found', body: 'That page does not exist.', home: 'Back to the home page' },
  es: { title: 'Página no encontrada', body: 'Esa página no existe.', home: 'Volver al inicio' },
} as const

export default function NotFoundPage() {
  const lang = useLang()
  const t = COPY[lang]
  usePageMeta({ title: `${t.title} | ${SITE.name}`, lang, noindex: true })
  return (
    <main className="notfound-page">
      <div className="notfound-card">
        <h1 className="notfound-title">{t.title}</h1>
        <p className="notfound-intro">{t.body}</p>
        <Link to={PAGE_PATHS.home[lang]} className="notfound-back">
          {t.home}
        </Link>
      </div>
    </main>
  )
}
