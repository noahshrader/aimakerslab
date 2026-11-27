import { useState } from 'react'
import type { Project } from '@/content/projects'

interface ProjectThumbProps {
  project: Project
  decorative?: boolean
  imageClassName?: string
  sizes?: string
}

const DEFAULT_IMAGE_CLASS =
  'object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100'
const DEFAULT_SIZES = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

export default function ProjectThumb({
  project,
  decorative = false,
  imageClassName = DEFAULT_IMAGE_CLASS,
  sizes = DEFAULT_SIZES,
}: ProjectThumbProps) {
  const [failed, setFailed] = useState(false)
  const src = project.image || `/p/${project.slug}/thumb.png`

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden bg-night-deep">
        <span className="font-display text-3xl font-normal text-paper/70">{initials(project.name)}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={decorative ? '' : `${project.name} preview`}
      sizes={sizes}
      className={`${imageClassName} h-full w-full`}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  )
}
