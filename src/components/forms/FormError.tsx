import type { Lang } from '@/lib/lang'
import { SITE } from '@/lib/site'
import Button from '@/components/Button'

interface FormErrorProps {
  lang: Lang
  onRetry: () => void
}

const COPY = {
  en: {
    title: 'That didn’t go through',
    body: 'Something went wrong on our end, so your message wasn’t sent. Please reach us directly — we’ll pick it up right away.',
    email: 'Email us',
    retry: 'Try the form again',
    subject: `Enquiry for ${SITE.name}`,
  },
  es: {
    title: 'No se ha podido enviar',
    body: 'Ha fallado algo por nuestra parte y tu mensaje no se ha enviado. Escríbenos directamente y lo vemos enseguida.',
    email: 'Escríbenos',
    retry: 'Volver a intentarlo',
    subject: `Consulta para ${SITE.name}`,
  },
} as const

export default function FormError({ lang, onRetry }: FormErrorProps) {
  const copy = COPY[lang]
  return (
    <div className="rounded-organic-lg bg-night-raised p-6 text-center shadow-stroke-on-dark" role="alert">
      <p className="mb-2 font-mono text-[11px] tracking-[0.14em] uppercase text-flame">{copy.title}</p>
      <p className="mb-6 leading-relaxed text-paper/70">{copy.body}</p>
      <div className="flex flex-col items-center justify-center gap-3 md:flex-row">
        <Button
          href={`mailto:${SITE.email}?subject=${encodeURIComponent(copy.subject)}`}

          block="mobile"
        >
          {copy.email}
        </Button>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 min-h-11 font-mono text-[11px] tracking-[0.14em] uppercase text-flame underline underline-offset-2 transition-colors hover:text-paper"
      >
        {copy.retry}
      </button>
    </div>
  )
}
