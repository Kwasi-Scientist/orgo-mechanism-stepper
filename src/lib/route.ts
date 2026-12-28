import type { CourseId } from '../chem/types'

export type AppMode = 'explore' | 'practice' | 'predict' | 'reference'

export interface AppRoute {
  course: CourseId
  mode: AppMode
  target?: string
}

const MODES: AppMode[] = ['explore', 'practice', 'predict', 'reference']

function asCourse(value: string | null | undefined): CourseId | undefined {
  if (value === 'orgo1' || value === 'orgo2') return value
  return undefined
}

function asMode(value: string | null | undefined): AppMode | undefined {
  if (value === 'step' || value === 'stepper') return 'explore'
  if (value && MODES.includes(value as AppMode)) return value as AppMode
  return undefined
}

export function parseRoute(hash: string, search = ''): AppRoute {
  const query = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search)
  const fromQuery: Partial<AppRoute> = {
    course: asCourse(query.get('course')),
    mode: asMode(query.get('mode') ?? query.get('view')),
    target: query.get('mech') ?? query.get('mechanism') ?? query.get('page') ?? undefined,
  }

  const raw = hash.replace(/^#/, '')
  const path = raw.startsWith('/') ? raw : raw ? `/${raw}` : ''
  const parts = path.split('/').filter(Boolean)
  const fromHash: Partial<AppRoute> = {
    course: asCourse(parts[0]),
    mode: asMode(parts[1]),
    target: parts[2],
  }

  return {
    course: fromHash.course ?? fromQuery.course ?? 'orgo1',
    mode: fromHash.mode ?? fromQuery.mode ?? 'explore',
    target: fromHash.target ?? fromQuery.target,
  }
}

export function formatHash(route: AppRoute): string {
  const target = route.target ? `/${route.target}` : ''
  return `#/${route.course}/${route.mode}${target}`
}

export function defaultTarget(course: CourseId, mode: AppMode): string | undefined {
  if (mode === 'predict') return undefined
  if (mode === 'reference') return course === 'orgo2' ? 'orgo2-overview' : 'overview'
  return course === 'orgo2' ? 'diels-alder' : 'sn2'
}
