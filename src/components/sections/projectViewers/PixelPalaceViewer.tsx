import { PixelClose } from './icons'

interface ViewerProps {
  onClose: () => void
}

export default function PixelPalaceViewer({ onClose }: ViewerProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-night">
      <div className="flex items-center justify-between bg-night-raised px-4 py-3">
        <div className="font-medium text-paper">Pixel Palace</div>
        <button onClick={onClose} aria-label="Close" className="p-2 text-paper/70 hover:text-paper">
          <PixelClose className="h-6 w-6" />
        </button>
      </div>
      <iframe src="https://arcade-pixel-quest.lovable.app" className="flex-1 w-full" title="Pixel Palace" />
    </div>
  )
}
