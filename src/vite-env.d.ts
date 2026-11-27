/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL that receives contact and enquiry form submissions as urlencoded POSTs. */
  readonly VITE_LEAD_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
