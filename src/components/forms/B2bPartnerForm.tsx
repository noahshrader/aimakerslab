import type { Lang } from '@/lib/lang'
import { PAGE_PATHS } from '@/i18n/routes'
import { SITE } from '@/lib/site'
import FormError from './FormError'
import { Honeypot, PrivacyNote, SubmitButton, TextAreaField, TextField } from './FormFields'
import { formTheme } from './theme'
import { formText, useLeadForm } from './useLeadForm'

interface B2bPartnerFormProps {
  lang: Lang
  onSubmittedChange?: (submitted: boolean) => void
}

const COPY = {
  en: {
    name: 'Your name',
    org: 'Organization name',
    email: 'Your email',
    phone: 'Phone (optional)',
    location: 'City and country',
    website: 'Website (optional)',
    message: 'What do you run today? (optional)',
    submit: 'Start the conversation',
    success: `Thanks! We’ll be in touch soon about bringing ${SITE.name} to your community.`,
    successNote: `Prefer to talk sooner? Write to ${SITE.email}.`,
    privacyInfo: 'We only use your details to get back to you about the program. Full details in the ',
    privacyLinkText: 'privacy policy',
  },
  es: {
    name: 'Tu nombre',
    org: 'Nombre de tu organización',
    email: 'Tu email',
    phone: 'Teléfono (opcional)',
    location: 'Ciudad y país',
    website: 'Web (opcional)',
    message: '¿Qué hacéis hoy? (opcional)',
    submit: 'Empecemos a hablar',
    success: `¡Gracias! Te escribiremos pronto sobre cómo llevar ${SITE.name} a tu comunidad.`,
    successNote: `¿Prefieres hablar antes? Escríbenos a ${SITE.email}.`,
    privacyInfo: 'Usamos tus datos solo para responderte sobre el programa. Más información en la ',
    privacyLinkText: 'política de privacidad',
  },
} as const

const theme = formTheme('night')

export default function B2bPartnerForm({ lang, onSubmittedChange }: B2bPartnerFormProps) {
  const copy = COPY[lang]
  const { status, handleSubmit, reset } = useLeadForm(onSubmittedChange)

  const onSubmit = handleSubmit((data) => {
    const contactName = formText(data, 'contactName').trim()
    const orgName = formText(data, 'orgName').trim()
    const email = formText(data, 'email').trim()
    const location = formText(data, 'location').trim()
    if (!contactName || !orgName || !email || !location) return null

    const orgWebsite = formText(data, 'orgWebsite').trim()
    const phone = formText(data, 'phone').trim()
    const fields: Record<string, string> = {
      parentName: contactName,
      childName: `PARTNER: ${orgName} (${location})`,
      email,
      cohort: 'partner-enquiry',
      source: `partners-page-${lang}`,
      lang,
      orgName,
      location,
      message: formText(data, 'message').trim(),
      _target: 'partner',
    }
    if (orgWebsite) fields.orgWebsite = orgWebsite
    if (phone) fields.phone = phone
    return fields
  })

  if (status === 'error') return <FormError lang={lang} onRetry={reset} />

  if (status === 'success') {
    return (
      <div className="py-10 text-center" role="status" aria-live="polite">
        <h2 className={`mb-2 font-display text-2xl font-normal ${theme.heading}`}>{copy.success}</h2>
        <p className={theme.body}>{copy.successNote}</p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 text-left">
      <Honeypot />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <TextField
          theme={theme}
          id="partner-name"
          label={copy.name}
          name="contactName"
          type="text"
          className="w-full"
          required
        />
        <TextField
          theme={theme}
          id="partner-org"
          label={copy.org}
          name="orgName"
          type="text"
          className="w-full"
          required
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <TextField
          theme={theme}
          id="partner-email"
          label={copy.email}
          name="email"
          type="email"
          className="w-full"
          required
        />
        <TextField
          theme={theme}
          id="partner-location"
          label={copy.location}
          name="location"
          type="text"
          className="w-full"
          required
        />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <TextField
          theme={theme}
          id="partner-website"
          label={copy.website}
          name="orgWebsite"
          type="text"
          inputMode="url"
          className="w-full"
        />
        <TextField theme={theme} id="partner-phone" label={copy.phone} name="phone" type="tel" className="w-full" />
      </div>
      <TextAreaField
        theme={theme}
        id="partner-message"
        label={copy.message}
        name="message"
        rows={3}
        className="w-full"
      />
      <SubmitButton submitting={status === 'submitting'}>{copy.submit}</SubmitButton>
      <PrivacyNote
        theme={theme}
        sentence={copy.privacyInfo}
        linkText={copy.privacyLinkText}
        href={PAGE_PATHS.privacy[lang]}
      />
    </form>
  )
}
