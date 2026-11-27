export type FormSurface = 'night' | 'butter'

export interface FormTheme {
  heading: string
  label: string
  body: string
  input: string
  option: string
  outlineBtn: string
  fineText: string
  privacyLink: string
  select: string
  chevron: string
}

const SELECT_LAYOUT = 'w-full appearance-none bg-[length:11px_7px] bg-[right_14px_center] bg-no-repeat pr-9'

const butter: FormTheme = {
  heading: 'text-ink',
  label: 'text-ink-2',
  body: 'text-ink-2',
  input:
    'rounded-organic-md bg-white px-[18px] py-3.5 text-ink shadow-[inset_0_0_0_2px_#12171d] outline-none transition-shadow duration-150 placeholder:text-ink-3 focus-visible:shadow-[inset_0_0_0_2px_#FF6B5B]',
  option:
    'text-ink-2 shadow-[inset_0_0_0_2px_rgba(18,23,29,0.3)] peer-not-checked:hover:bg-ink/5 peer-checked:bg-butter peer-checked:text-ink peer-checked:shadow-[inset_0_0_0_2px_#12171d] peer-focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]',
  outlineBtn: 'text-ink shadow-[inset_0_0_0_2.5px_#12171d] hover:bg-ink/5',
  fineText: 'text-ink-3',
  privacyLink:
    'text-ink-2 underline decoration-ink/30 underline-offset-2 transition-colors hover:text-ink hover:decoration-ink/60',
  select: SELECT_LAYOUT,
  chevron: '%2312171d',
}

const night: FormTheme = {
  heading: 'text-paper',
  label: 'text-paper/70',
  body: 'text-paper/70',
  input:
    'rounded-organic-md bg-night-deep px-[18px] py-3.5 text-paper shadow-[inset_0_0_0_2px_rgba(255,253,247,0.28)] outline-none transition-shadow duration-150 placeholder:text-paper/50 hover:bg-night focus-visible:shadow-[inset_0_0_0_2px_#FF6B5B]',
  option:
    'text-paper/70 shadow-[inset_0_0_0_2px_rgba(255,253,247,0.16)] peer-not-checked:hover:bg-paper/10 peer-checked:bg-paper peer-checked:text-ink peer-checked:shadow-none peer-focus-visible:shadow-[inset_0_0_0_2.5px_#FF6B5B]',
  outlineBtn: 'text-paper shadow-[inset_0_0_0_2px_rgba(255,253,247,0.32)] hover:bg-paper/10',
  fineText: 'text-paper/60',
  privacyLink:
    'text-paper/80 underline decoration-paper/30 underline-offset-2 transition-colors hover:text-paper hover:decoration-paper/60',
  select: SELECT_LAYOUT,
  chevron: '%23fffdf7',
}

export function formTheme(surface: FormSurface): FormTheme {
  return surface === 'butter' ? butter : night
}

export const LABEL_CLASS = 'mb-2 block font-mono text-[10px] tracking-[0.18em] uppercase'
export const LEGEND_CLASS = 'mb-3 font-mono text-xs font-semibold tracking-[0.18em] uppercase'
export const OPTION_GEOMETRY =
  'flex w-full min-h-11 items-center justify-center rounded-organic-md px-4 py-2.5 text-sm font-bold transition-colors'
export const CARD_NIGHT =
  'rounded-organic-md bg-night-raised p-6 shadow-[inset_0_0_0_2.5px_rgba(255,253,247,0.5),10px_10px_0_rgba(255,253,247,0.12)]'
export const CARD_BUTTER =
  'rounded-organic-md border-[2.5px] border-ink bg-white p-6 shadow-[10px_10px_0_rgba(18,23,29,0.14)]'
