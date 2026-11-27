import { useRef, useState, type CSSProperties } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { allCountries, TOP_COUNTRIES, type Country } from '@/components/forms/countries'
import { Field, Honeypot, PrivacyNote, RadioOption, SubmitButton, TextField } from '@/components/forms/FormFields'
import FormError from '@/components/forms/FormError'
import Starfield from '@/components/forms/Starfield'
import { CARD_BUTTER, CARD_PLUM, CTA_CLASS, LEGEND_CLASS, formTheme, type FormSurface } from '@/components/forms/theme'
import { formText, useLeadForm } from '@/components/forms/useLeadForm'
import { WhatsAppIcon } from '@/components/icons'
import type { Lang } from '@/lib/lang'
import { PAGE_PATHS } from '@/i18n/routes'
import { SITE } from '@/lib/site'

export interface ContactFormProps {
  lang: Lang
  /** Where the form is placed; sent with the lead. Defaults to the current path. */
  source?: string
  /** Section background. */
  surface?: FormSurface
  /** Vertical padding of the surrounding section. */
  padding?: 'sm' | 'md' | 'lg'
}

const DEFAULT_CODE = '+34'

const PADDING = {
  sm: 'py-10',
  md: 'py-16',
  lg: 'py-14 md:py-20',
} as const

const COPY = {
  es: {
    title: 'Apúntate',
    parentName: 'Nombre del padre/madre',
    childName: 'Nombre del alumno',
    email: 'Tu email',
    phone: 'Teléfono (opcional)',
    ageLabel: 'Edad de tu hijo o hija',
    ageGroups: ['7–9 años', '9–12 años', '12–14 años'],
    interestLabel: 'Elige tu Lab de IA',
    interestOnline: 'Online',
    interestSemanaSanta: 'Campamento de Semana Santa',
    interestSummer: 'Campamento de verano',
    schoolAside: `¿Quieres llevar ${SITE.name} a tu colegio?`,
    submit: 'Apúntate',
    success: '¡Gracias! Nos pondremos en contacto contigo.',
    addAnotherChild: 'Añadir otro niño/a',
    successWhatsapp: '¿Tienes preguntas? Escríbenos.',
    privacyInfo: 'Usamos tus datos solo para responderte sobre el programa. Más información en la ',
    privacyLinkText: 'política de privacidad',
    countryCode: 'Código de país',
    phoneNumber: 'Número de teléfono',
    phoneTitle: 'Número de teléfono (6-15 dígitos)',
    allCountries: 'Todos los países',
    seeAllCountries: 'Ver todos los países…',
  },
  en: {
    title: 'Sign up',
    parentName: 'Parent name',
    childName: "Child's name",
    email: 'Your email',
    phone: 'Phone (optional)',
    ageLabel: "Child's age",
    ageGroups: ['Ages 7–9', 'Ages 9–12', 'Ages 12–14'],
    interestLabel: 'Choose your AI Lab',
    interestOnline: 'Online',
    interestSemanaSanta: 'Spring Camp',
    interestSummer: 'Summer Camp',
    schoolAside: `Want to bring ${SITE.name} to your school`,
    submit: 'Sign up',
    success: "Thanks! We'll be in touch soon.",
    addAnotherChild: 'Add another child',
    successWhatsapp: 'Have questions? Chat with us.',
    privacyInfo: 'We only use your details to get back to you about the program. Full details in the ',
    privacyLinkText: 'privacy policy',
    countryCode: 'Country code',
    phoneNumber: 'Phone number',
    phoneTitle: 'Phone number (6-15 digits)',
    allCountries: 'All countries',
    seeAllCountries: 'See all countries…',
  },
} as const

const AGE_GROUPS = ['7-9', '9-12', '12-14'] as const

const COHORTS = [
  { value: 'online-labs', key: 'interestOnline' },
  { value: 'camp-semana-santa-2027', key: 'interestSemanaSanta' },
  { value: 'camp-summer-2027', key: 'interestSummer' },
] as const

const OPTION_GROUP = 'flex flex-wrap gap-2 md:flex-col md:flex-nowrap md:items-stretch'
const OPTION_LABEL = 'flex cursor-pointer text-center md:w-full'
const OUTLINE_LINK =
  'inline-flex min-h-11 w-full items-center justify-center rounded-organic-md px-6 py-3.5 font-bold transition-colors duration-150 md:w-auto'

function countryLabel(country: Country, lang: Lang): string {
  return `${country[lang]} ${country.code}`
}

function chevron(color: string): CSSProperties {
  return {
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='11' height='7' viewBox='0 0 11 7' fill='none'%3E%3Cpath d='M1 1L5.5 5.5L10 1' stroke='${color}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
  }
}

export default function ContactForm({ lang, source, surface = 'plum', padding = 'lg' }: ContactFormProps) {
  const butter = surface === 'butter'
  const theme = formTheme(surface)
  const copy = COPY[lang]
  const { pathname } = useLocation()
  const leadSource = source || pathname || `content-page-${lang}`
  const { status, handleSubmit, reset } = useLeadForm()
  const [showAllCountries, setShowAllCountries] = useState(false)
  const selectRef = useRef<HTMLSelectElement>(null)
  const lastCode = useRef(DEFAULT_CODE)
  const submitting = status === 'submitting'

  const onCodeChange = (select: HTMLSelectElement) => {
    if (select.value !== '') {
      lastCode.current = select.value
      return
    }
    select.value = lastCode.current
    setShowAllCountries(true)
    requestAnimationFrame(() => {
      try {
        selectRef.current?.showPicker()
      } catch {
        /* showPicker is unavailable or blocked; the select stays closed. */
      }
    })
  }

  const onSubmit = handleSubmit((data) => {
    const parentName = formText(data, 'parentName')
    const childName = formText(data, 'childName')
    const email = formText(data, 'email')
    if (!parentName.trim() || !childName.trim() || !email.trim()) return null

    const phone = formText(data, 'phone')
    const fields: Record<string, string> = {
      parentName,
      childName,
      email,
      cohort: formText(data, 'cohort') || 'unspecified',
      ageGroup: formText(data, 'ageGroup') || '7-9',
      source: leadSource,
      lang,
      _target: 'parent',
    }
    if (phone.trim()) fields.phone = `(${formText(data, 'phoneCountryCode') || DEFAULT_CODE}) ${phone}`
    return fields
  })

  const submitLabel = submitting ? copy.submit.toLocaleUpperCase(lang) : copy.submit

  return (
    <section
      id="contact"
      className={`relative ${butter ? '' : 'overflow-hidden'} ${PADDING[padding]} px-5 md:px-6 ${butter ? 'bg-butter text-ink' : 'bg-plum text-paper'}`}
    >
      {!butter && <Starfield />}
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className={`mx-auto max-w-3xl ${butter ? CARD_BUTTER : CARD_PLUM} md:p-9`}>
          {status !== 'success' && (
            <div className="mb-6 text-center">
              <h2 className={`font-display font-normal text-2xl md:text-3xl ${theme.heading}`}>{copy.title}</h2>
            </div>
          )}
          {status === 'error' ? (
            <FormError lang={lang} onRetry={reset} />
          ) : status === 'success' ? (
            <div className="py-12 text-center">
              <div role="status" aria-live="polite">
                <h2 className={`mb-2 font-display font-normal text-2xl md:text-3xl ${theme.heading}`}>
                  {copy.success}
                </h2>
                <p className={`mb-8 ${theme.body}`}>{copy.successWhatsapp}</p>
              </div>
              <div className="flex flex-col items-center justify-center gap-3 md:flex-row">
                <button type="button" onClick={reset} className={CTA_CLASS}>
                  {copy.addAnotherChild}
                </button>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${OUTLINE_LINK} gap-2 ${theme.outlineBtn}`}
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp
                </a>
                <a href={`mailto:${SITE.email}`} className={`${OUTLINE_LINK} ${theme.outlineBtn}`}>
                  Email
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4">
              <Honeypot />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <TextField
                  theme={theme}
                  id="contact-parent-name"
                  label={copy.parentName}
                  name="parentName"
                  type="text"
                  className="w-full"
                  required
                />
                <TextField
                  theme={theme}
                  id="contact-child-name"
                  label={copy.childName}
                  name="childName"
                  type="text"
                  className="w-full"
                  required
                />
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <TextField
                  theme={theme}
                  id="contact-email"
                  label={copy.email}
                  wrapperClassName="min-w-0"
                  name="email"
                  type="email"
                  className="w-full"
                  required
                />
                <Field theme={theme} id="contact-phone" label={copy.phone} wrapperClassName="min-w-0">
                  <div className="flex flex-col gap-3">
                    <select
                      ref={selectRef}
                      name="phoneCountryCode"
                      defaultValue={DEFAULT_CODE}
                      aria-label={copy.countryCode}
                      onChange={(event) => onCodeChange(event.target)}
                      className={`${theme.select} ${theme.input}`}
                      style={chevron(theme.chevron)}
                    >
                      {TOP_COUNTRIES.map((country) => (
                        <option key={`top-${country.iso}`} value={country.code}>
                          {countryLabel(country, lang)}
                        </option>
                      ))}
                      {showAllCountries ? (
                        <optgroup label={copy.allCountries}>
                          {allCountries(lang).map((country) => (
                            <option key={country.iso} value={country.code}>
                              {countryLabel(country, lang)}
                            </option>
                          ))}
                        </optgroup>
                      ) : (
                        <option value="">{copy.seeAllCountries}</option>
                      )}
                    </select>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      pattern="[0-9\s]{6,15}"
                      title={copy.phoneTitle}
                      aria-label={copy.phoneNumber}
                      placeholder={copy.phone}
                      className={`w-full ${theme.input}`}
                    />
                  </div>
                </Field>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-5 border-t border-current/15 pt-6 md:grid-cols-2 md:gap-6">
                <fieldset className="min-w-0">
                  <legend className={`${LEGEND_CLASS} ${theme.heading}`}>{copy.ageLabel}</legend>
                  <div className={OPTION_GROUP}>
                    {AGE_GROUPS.map((value, index) => (
                      <RadioOption
                        key={value}
                        name="ageGroup"
                        value={value}
                        defaultChecked={index === 0}
                        theme={theme}
                        labelClassName={OPTION_LABEL}
                      >
                        {copy.ageGroups[index]}
                      </RadioOption>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="min-w-0">
                  <legend className={`${LEGEND_CLASS} ${theme.heading}`}>{copy.interestLabel}</legend>
                  <div className={OPTION_GROUP}>
                    {COHORTS.map(({ value, key }, index) => (
                      <RadioOption
                        key={value}
                        name="cohort"
                        value={value}
                        defaultChecked={index === 0}
                        theme={theme}
                        labelClassName={OPTION_LABEL}
                      >
                        {copy[key]}
                      </RadioOption>
                    ))}
                  </div>
                </fieldset>
              </div>
              <SubmitButton submitting={submitting}>
                <span
                  className={`inline-flex min-w-[18ch] justify-center ${submitting ? 'font-mono text-xs tracking-[0.14em] uppercase' : ''}`}
                >
                  {submitLabel}
                </span>
              </SubmitButton>
              <PrivacyNote
                theme={theme}
                sentence={copy.privacyInfo}
                linkText={copy.privacyLinkText}
                href={PAGE_PATHS.privacy[lang]}
              />
              <p className={`mt-3 text-center text-sm sm:text-base ${theme.fineText}`}>
                <Link to={PAGE_PATHS.schools[lang]} data-doodle-link className={`${theme.privacyLink} no-underline`}>
                  {copy.schoolAside} →
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
