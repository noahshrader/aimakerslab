import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import DrawnUnderline from './DrawnUnderline'

export interface UnderlineTarget {
  /** Value of the heading's `data-underline-host` attribute. */
  host: string
  signature: string
}

interface DrawnUnderlinesProps {
  targets: UnderlineTarget[]
}

interface Mounted {
  el: Element
  target: UnderlineTarget
}

export default function DrawnUnderlines({ targets }: DrawnUnderlinesProps) {
  const [mounted, setMounted] = useState<Mounted[]>([])
  const key = targets.map((t) => `${t.host}|${t.signature}`).join('\0')

  useEffect(() => {
    const found: Mounted[] = []
    for (const target of targets) {
      const el = document.querySelector(`[data-underline-host="${target.host}"]`)
      if (el) found.push({ el, target })
    }
    setMounted(found)
  }, [key])

  return (
    <>
      {mounted.map(({ el, target }) =>
        createPortal(
          <DrawnUnderline hostSelector={`[data-underline-host="${target.host}"]`} signature={target.signature} />,
          el,
          target.host,
        ),
      )}
    </>
  )
}
