import type { Lang } from '@/lib/lang'
import { PAGE_PATHS } from '@/i18n/routes'
import { SITE } from '@/lib/site'
import FormError from './FormError'
import { Honeypot, PrivacyNote, RadioOption, SubmitButton, TextAreaField, TextField } from './FormFields'
import { CARD_NIGHT, LEGEND_CLASS, formTheme } from './theme'
import { formText, useLeadForm } from './useLeadForm'

interface B2bSchoolFormProps {
  lang: Lang
  onSubmittedChange?: (submitted: boolean) => void
}

const COPY = {
  en: {
    name: 'Your name',
    roleLabel: 'Your role',
    roles: [
      { value: 'direccion', label: 'School leadership' },
      { value: 'teacher', label: 'Teacher / coordinator' },
      { value: 'ampa', label: 'Parent association (AMPA)' },
      { value: 'operator', label: 'Academy, camps, or programs' },
      { value: 'other', label: 'Other' },
    ],
    school: 'School or organization',
    email: 'Your email',
    phone: 'Phone (optional)',
    interestLabel: 'What are you interested in?',
    interests: [
      { value: 'weekly-program', label: 'Weekly program' },
      { value: 'workshop', label: 'Workshop or AI day' },
      { value: 'not-sure', label: 'Not sure yet' },
    ],
    message: 'Anything we should know? (optional)',
    submit: 'Request a program',
    success: 'Thanks! We’ll be in touch soon about a program for your school.',
    successNote: `Prefer to talk sooner? Write to ${SITE.email}.`,
    privacyInfo: 'We only use your details to get back to you about the program. Full details in the ',
    privacyLinkText: 'privacy policy',
  },
  es: {
    name: 'Tu nombre',
    roleLabel: 'Tu rol',
    roles: [
      { value: 'direccion', label: 'Dirección / jefatura' },
      { value: 'teacher', label: 'Docente / coordinación' },
      { value: 'ampa', label: 'AMPA' },
      { value: 'operator', label: 'Academia, campamentos o programas' },
      { value: 'other', label: 'Otro' },
    ],
    school: 'Colegio u organización',
    email: 'Tu email',
    phone: 'Teléfono (opcional)',
    interestLabel: '¿Qué os interesa?',
    interests: [
      { value: 'weekly-program', label: 'Programa semanal' },
      { value: 'workshop', label: 'Taller o jornada de IA' },
      { value: 'not-sure', label: 'Aún no lo sabemos' },
    ],
    message: '¿Algo que debamos saber? (opcional)',
    submit: 'Solicita información',
    success: '¡Gracias! Os escribiremos pronto sobre un programa para vuestro colegio.',
    successNote: `¿Preferís hablar antes? Escribid a ${SITE.email}.`,
    privacyInfo: 'Usamos tus datos solo para responderte sobre el programa. Más información en la ',
    privacyLinkText: 'política de privacidad',
  },
} as const

const theme = formTheme('night')

export default function B2bSchoolForm({ lang, onSubmittedChange }: B2bSchoolFormProps) {
  const copy = COPY[lang]
  const { status, handleSubmit, reset } = useLeadForm(onSubmittedChange)

  const onSubmit = handleSubmit((data) => {
    const contactName = formText(data, 'contactName').trim()
    const schoolName = formText(data, 'schoolName').trim()
    const email = formText(data, 'email').trim()
    if (!contactName || !schoolName || !email) return null

    const role = formText(data, 'role')
    const interest = formText(data, 'interest') || 'not-sure'
    const phone = formText(data, 'phone').trim()
    const fields: Record<string, string> = {
      parentName: `${contactName} (${role})`,
      childName: `SCHOOL: ${schoolName}`,
      email,
      cohort: `school-${interest}`,
      source: `schools-page-${lang}`,
      lang,
      schoolName,
      role,
      interest,
      message: formText(data, 'message').trim(),
      _target: 'partner',
    }
    if (phone) fields.phone = phone
    return fields
  })

  if (status === 'error') return <FormError lang={lang} onRetry={reset} />

  if (status === 'success') {
    return (
      <div className={`text-left ${CARD_NIGHT} md:p-9`}>
        <div className="text-center py-10" role="status" aria-live="polite">
          <h2 className={`font-display text-xl font-normal mb-2 ${theme.heading}`}>{copy.success}</h2>
          <p className={theme.body}>{copy.successNote}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`text-left ${CARD_NIGHT} md:p-9`}>
      <form onSubmit={onSubmit} className="space-y-4 text-left">
        <Honeypot />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextField
            theme={theme}
            id="school-contact-name"
            label={copy.name}
            name="contactName"
            type="text"
            className="w-full"
            required
          />
          <TextField
            theme={theme}
            id="school-name"
            label={copy.school}
            name="schoolName"
            type="text"
            className="w-full"
            required
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <TextField
            theme={theme}
            id="school-email"
            label={copy.email}
            name="email"
            type="email"
            className="w-full"
            required
          />
          <TextField theme={theme} id="school-phone" label={copy.phone} name="phone" type="tel" className="w-full" />
        </div>
        <fieldset>
          <legend className={`${LEGEND_CLASS} ${theme.heading}`}>{copy.roleLabel}</legend>
          <div className="grid grid-cols-2 gap-2">
            {copy.roles.map((role, index) => (
              <RadioOption
                key={role.value}
                name="role"
                value={role.value}
                defaultChecked={index === 0}
                theme={theme}
                labelClassName="cursor-pointer flex"
              >
                {role.label}
              </RadioOption>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className={`${LEGEND_CLASS} ${theme.heading}`}>{copy.interestLabel}</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {copy.interests.map((interest, index) => (
              <RadioOption
                key={interest.value}
                name="interest"
                value={interest.value}
                defaultChecked={index === 0}
                theme={theme}
                labelClassName="cursor-pointer flex"
              >
                {interest.label}
              </RadioOption>
            ))}
          </div>
        </fieldset>
        <TextAreaField
          theme={theme}
          id="school-message"
          label={copy.message}
          name="message"
          rows={3}
          className="w-full text-base"
        />
        <SubmitButton submitting={status === 'submitting'}>{copy.submit}</SubmitButton>
        <PrivacyNote
          theme={theme}
          sentence={copy.privacyInfo}
          linkText={copy.privacyLinkText}
          href={PAGE_PATHS.privacy[lang]}
        />
      </form>
    </div>
  )
}
