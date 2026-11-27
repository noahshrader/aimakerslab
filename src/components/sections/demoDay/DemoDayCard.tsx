import { Link } from 'react-router-dom'
import type { Project } from '@/content/projects'
import { projectPath } from '@/content/projects'
import type { Lang } from '@/lib/lang'
import ProjectThumb from './ProjectThumb'

interface DemoDayCardProps {
  project: Project
  lang: Lang
  showLabel?: boolean
}

export const DEMO_DAY_SCROLL_KEY = 'demo-day-scroll'

function rememberScroll() {
  try {
    sessionStorage.setItem(DEMO_DAY_SCROLL_KEY, String(window.scrollY))
  } catch {
    // storage unavailable: the page just won't restore its scroll position
  }
}

export default function DemoDayCard({ project, lang, showLabel = true }: DemoDayCardProps) {
  return (
    <Link
      to={`${projectPath(lang, project.slug)}?from=demo-day`}
      onClick={rememberScroll}
      className="group relative block aspect-[4/3] rounded-organic-lg overflow-hidden shadow-[inset_0_0_0_2px_rgba(22,17,14,0.42)] transition-transform duration-150 hover:-translate-y-1"
    >
      <ProjectThumb project={project} />
      {showLabel && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
            <h3 className="text-xl font-bold mb-1">{project.name}</h3>
            {project.creator && <p className="text-white/90 text-sm">{project.creator}</p>}
          </div>
        </>
      )}
    </Link>
  )
}
