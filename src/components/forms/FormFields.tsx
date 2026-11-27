import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import Button from '@/components/Button'
import { LABEL_CLASS, OPTION_GEOMETRY, type FormTheme } from './theme'

interface FieldProps {
  id: string
  label: string
  theme: FormTheme
  wrapperClassName?: string
  children: ReactNode
}

export function Field({ id, label, theme, wrapperClassName, children }: FieldProps) {
  return (
    <div className={wrapperClassName}>
      <label htmlFor={id} className={`${LABEL_CLASS} ${theme.label}`}>
        {label}
      </label>
      {children}
    </div>
  )
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
  label: string
  theme: FormTheme
  wrapperClassName?: string
}

export function TextField({ id, label, theme, wrapperClassName, className, ...input }: TextFieldProps) {
  return (
    <Field id={id} label={label} theme={theme} wrapperClassName={wrapperClassName}>
      <input
        id={id}
        placeholder={label}
        {...input}
        className={className ? `${className} ${theme.input}` : theme.input}
      />
    </Field>
  )
}

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string
  label: string
  theme: FormTheme
}

export function TextAreaField({ id, label, theme, className, ...textarea }: TextAreaFieldProps) {
  return (
    <Field id={id} label={label} theme={theme}>
      <textarea
        id={id}
        placeholder={label}
        {...textarea}
        className={className ? `${className} ${theme.input}` : theme.input}
      />
    </Field>
  )
}

interface RadioOptionProps {
  name: string
  value: string
  defaultChecked?: boolean
  theme: FormTheme
  labelClassName: string
  children: ReactNode
}

export function RadioOption({ name, value, defaultChecked, theme, labelClassName, children }: RadioOptionProps) {
  return (
    <label className={labelClassName}>
      <input type="radio" name={name} value={value} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className={`${OPTION_GEOMETRY} ${theme.option}`}>{children}</span>
    </label>
  )
}

interface SubmitButtonProps {
  submitting: boolean
  children: ReactNode
}

export function SubmitButton({ submitting, children }: SubmitButtonProps) {
  return (
    <Button type="submit" block disabled={submitting} aria-busy={submitting}>
      {children}
    </Button>
  )
}

interface PrivacyNoteProps {
  theme: FormTheme
  sentence: string
  linkText: string
  href: string
}

export function PrivacyNote({ theme, sentence, linkText, href }: PrivacyNoteProps) {
  return (
    <p className={`text-xs leading-relaxed ${theme.fineText}`}>
      {sentence}
      <Link to={href} target="_blank" rel="noopener noreferrer" className={theme.privacyLink}>
        {linkText}
      </Link>
      .
    </p>
  )
}

export function Honeypot() {
  return (
    <input
      name="website"
      type="text"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute left-[-9999px]"
    />
  )
}
