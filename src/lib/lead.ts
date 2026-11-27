const MISSING_ENDPOINT = 'Lead endpoint is not configured: set VITE_LEAD_ENDPOINT.'

/** Posts a form submission to the configured lead endpoint as application/x-www-form-urlencoded. */
export async function submitLead(fields: Record<string, string>): Promise<void> {
  const endpoint = import.meta.env.VITE_LEAD_ENDPOINT

  if (!endpoint) {
    if (import.meta.env.DEV) {
      console.info('[lead] VITE_LEAD_ENDPOINT is not set, payload not sent:', fields)
      return
    }
    throw new Error(MISSING_ENDPOINT)
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(fields),
  })

  if (!response.ok) {
    throw new Error(`Lead endpoint responded with ${response.status}`)
  }
}
