const KEY_PREFIX = 'aikc-entry:'

/** In-app navigation state passed by links between a project's overview and its play page. */
export interface ProjectNavState {
  fromOverview?: boolean
  fromPlay?: boolean
}

export const asProjectNavState = (state: unknown): ProjectNavState =>
  typeof state === 'object' && state !== null ? (state as ProjectNavState) : {}

function historyIndex(): number {
  const state: unknown = window.history.state
  if (typeof state !== 'object' || state === null || !('idx' in state)) return 0
  return typeof state.idx === 'number' ? state.idx : 0
}

/** Remembers that this overview was reached from another in-app page, so closing the player can step back past it. */
export function markOverviewEntry(pathname: string): void {
  try {
    if (historyIndex() > 0) sessionStorage.setItem(KEY_PREFIX + pathname, '1')
    else sessionStorage.removeItem(KEY_PREFIX + pathname)
  } catch {
    // Storage can be unavailable in private mode; closing then falls back to the overview link.
  }
}

export function hasOverviewEntry(pathname: string): boolean {
  try {
    return sessionStorage.getItem(KEY_PREFIX + pathname) !== null
  } catch {
    return false
  }
}
