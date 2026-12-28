import type { RuleCategory } from '../chem/types'

const KEY = 'orgo-mechanism-stepper-session'

export interface MistakeRecord {
  mechanismId: string
  stepId: string
  optionId: string
  category: RuleCategory
  at: number
}

export interface SessionState {
  attempts: number
  correct: number
  mistakes: MistakeRecord[]
}

const empty: SessionState = { attempts: 0, correct: 0, mistakes: [] }

export function loadSession(): SessionState {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return empty
    const parsed = JSON.parse(raw) as SessionState
    if (!parsed || !Array.isArray(parsed.mistakes)) return empty
    return parsed
  } catch {
    return empty
  }
}

export function saveSession(state: SessionState) {
  localStorage.setItem(KEY, JSON.stringify(state))
}

export function recordAttempt(
  state: SessionState,
  correct: boolean,
  mistake?: MistakeRecord,
): SessionState {
  const next: SessionState = {
    attempts: state.attempts + 1,
    correct: state.correct + (correct ? 1 : 0),
    mistakes: !correct && mistake ? [...state.mistakes, mistake] : state.mistakes,
  }
  saveSession(next)
  return next
}

export function resetSession(): SessionState {
  saveSession(empty)
  return empty
}

export const RULE_CATEGORIES: RuleCategory[] = [
  'Arrow Direction: Source → Sink',
  'Stereochemistry & Geometry',
  'Carbocation Stability & Rearrangements',
  'Octet Rule & Formal Charge',
  'Regioselectivity',
  'pH Discipline & Proton Transfer',
]
