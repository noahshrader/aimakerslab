import { useEffect, useRef, useState } from 'react'
import { shareProject } from '@/components/projects/shareProject'
import type { Lang } from '@/lib/lang'

export interface ProjectShareButtonProps {
  name: string
  creator: string
  lang: Lang
  label: string
  copiedLabel: string
}

const COPIED_MS = 1800

const BUTTON_CLASS =
  'inline-flex items-center justify-center gap-2 font-sans font-extrabold transition-[background-color,transform,box-shadow] duration-150 text-center focus-visible:outline-none focus-visible:ring-[2.5px] focus-visible:ring-cobalt focus-visible:ring-offset-2 px-6 py-3.5 text-base rounded-cut text-paper shadow-[inset_0_0_0_2.5px_rgba(255,253,247,0.55),0_5px_0_rgba(255,253,247,0.32)] hover:bg-paper/10 hover:shadow-[inset_0_0_0_2.5px_rgba(255,253,247,0.55),0_2px_0_rgba(255,253,247,0.32)] active:shadow-[inset_0_0_0_2.5px_rgba(255,253,247,0.55),0_2px_0_rgba(255,253,247,0.32)] hover:translate-y-[3px] active:translate-y-[3px]'

export default function ProjectShareButton({ name, creator, lang, label, copiedLabel }: ProjectShareButtonProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const onCopied = () => {
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), COPIED_MS)
  }

  return (
    <button type="button" className={BUTTON_CLASS} onClick={() => shareProject({ name, creator, lang }, onCopied)}>
      {copied ? copiedLabel : label}
    </button>
  )
}
