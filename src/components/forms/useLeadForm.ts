import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { submitLead } from '@/lib/lead'

export type LeadFormStatus = 'idle' | 'submitting' | 'success' | 'error'

/** Returns the lead fields for a submission, or null when required values are missing. */
type BuildFields = (data: FormData) => Record<string, string> | null

function newSubmissionId(): string {
  return typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export function formText(data: FormData, name: string): string {
  const value = data.get(name)
  return typeof value === 'string' ? value : ''
}

export function useLeadForm(onStatusChange?: (submitted: boolean) => void) {
  const [status, setStatus] = useState<LeadFormStatus>('idle')
  const submissionId = useRef('')
  const loadedAt = useRef(Date.now())
  const submitted = status === 'success'

  useEffect(() => {
    onStatusChange?.(submitted)
  }, [onStatusChange, submitted])

  const reset = useCallback(() => {
    loadedAt.current = Date.now()
    setStatus('idle')
  }, [])

  const handleSubmit = useCallback(
    (build: BuildFields) => (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      if (status === 'submitting') return

      const data = new FormData(event.currentTarget)
      const fields = build(data)
      if (!fields) return

      const honeypot = formText(data, 'website')
      if (honeypot) {
        setStatus('success')
        return
      }

      submissionId.current ||= newSubmissionId()
      setStatus('submitting')
      submitLead({
        ...fields,
        consent: 'info-shown',
        _hp: honeypot,
        _ts: String(loadedAt.current),
        _id: submissionId.current,
      }).then(
        () => {
          submissionId.current = ''
          setStatus('success')
        },
        () => setStatus('error'),
      )
    },
    [status],
  )

  return { status, handleSubmit, reset }
}
