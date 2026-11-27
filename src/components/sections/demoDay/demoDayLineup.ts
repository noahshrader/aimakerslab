import { findProject, type Project } from '@/content/projects'

/** July Summer Camp 2026 projects, in the order the old site listed them. */
const CAMP_SLUGS = [
  'master-chef-jr',
  'pixel-craft-survival',
  '3d-city-explorer',
  'crazycat',
  'city-builder-quest',
  '3d-car-dodger',
  'touchdown-run',
  'make-your-dream-team',
  'sprout',
  'schlangen-snack',
  'plane-dodger',
  'elemental-card-battle',
  'football-game',
] as const

const STORY_SLUGS = ['july-camp-story-showcase', 'homemade-encyclopedia-floating-isles'] as const

/** Projects with a manual position in the showcase grid; everything else sorts by name after position 0. */
const DEMO_DAY_ORDER: Record<string, number> = { 'football-game': 1 }

const resolve = (slugs: readonly string[]): Project[] =>
  slugs.flatMap((slug) => {
    const project = findProject(slug)
    return project ? [project] : []
  })

export const CAMP_PROJECTS = resolve(CAMP_SLUGS)

export const STORY_PROJECTS = resolve(STORY_SLUGS)

export const SHOWCASE_PROJECTS = [...CAMP_PROJECTS].sort(
  (a, b) =>
    (DEMO_DAY_ORDER[a.slug] ?? 0) - (DEMO_DAY_ORDER[b.slug] ?? 0) ||
    a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }),
)
