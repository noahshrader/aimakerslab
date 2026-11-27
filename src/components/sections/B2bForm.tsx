import { useCallback } from 'react'
import B2bPartnerForm from '@/components/forms/B2bPartnerForm'
import B2bSchoolForm from '@/components/forms/B2bSchoolForm'
import type { Lang } from '@/lib/lang'

interface B2bFormProps {
  form: 'school' | 'partner'
  lang: Lang
}

/** Renders the partner or school form in place and hides the page's intro block (#b2b-form-intro) once it is submitted. */
export default function B2bForm({ form, lang }: B2bFormProps) {
  const onSubmittedChange = useCallback((submitted: boolean) => {
    const intro = document.getElementById('b2b-form-intro')
    if (intro) intro.hidden = submitted
  }, [])
  const Form = form === 'school' ? B2bSchoolForm : B2bPartnerForm
  return <Form lang={lang} onSubmittedChange={onSubmittedChange} />
}
