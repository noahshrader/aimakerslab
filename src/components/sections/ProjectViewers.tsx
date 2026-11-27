import { useEffect, useState } from 'react'
import HalloweenViewer from './projectViewers/HalloweenViewer'
import PixelPalaceViewer from './projectViewers/PixelPalaceViewer'
import ShadowlightViewer from './projectViewers/ShadowlightViewer'

type ViewerId = 'pixel-palace' | 'shadowlight' | 'halloween'

const isViewerId = (value: string | undefined): value is ViewerId =>
  value === 'pixel-palace' || value === 'shadowlight' || value === 'halloween'

/** Opens a full-screen viewer when any element with `data-open-viewer="<id>"` is clicked. */
export default function ProjectViewers() {
  const [open, setOpen] = useState<ViewerId | null>(null)

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return
      const id = e.target.closest<HTMLElement>('[data-open-viewer]')?.dataset.openViewer
      if (isViewerId(id)) setOpen(id)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const close = () => setOpen(null)

  return (
    <>
      {open === 'pixel-palace' && <PixelPalaceViewer onClose={close} />}
      {open === 'shadowlight' && <ShadowlightViewer onClose={close} />}
      {open === 'halloween' && <HalloweenViewer onClose={close} />}
    </>
  )
}
