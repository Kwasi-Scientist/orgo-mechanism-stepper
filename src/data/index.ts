import type { CourseId, Mechanism, MechStep } from '../chem/types'
import { br2 } from './br2'
import { e1 } from './e1'
import { e2 } from './e2'
import { hbr } from './hbr'
import { hydration } from './hydration'
import { mechanismNotes, predictorNotes, referenceGroups, referencePages } from './notes'
import {
  orgo2MechanismNotes,
  orgo2Mechanisms,
  orgo2PredictorNotes,
  orgo2PredictorScenarios,
  orgo2ReferenceGroups,
  orgo2ReferencePages,
} from './orgo2'
import { predictorScenarios } from './predictor'
import { sn1 } from './sn1'
import { sn2 } from './sn2'
import type { StudyPage } from './notes'

export const mechanisms: Mechanism[] = [sn2, sn1, e2, e1, hbr, br2, hydration]

export function mechanismsFor(course: CourseId): Mechanism[] {
  return course === 'orgo2' ? orgo2Mechanisms : mechanisms
}

export function getMechanism(id: string, course: CourseId = 'orgo1'): Mechanism {
  const list = mechanismsFor(course)
  return list.find((item) => item.id === id) ?? list[0]
}

export function courseForMechanism(id: string): CourseId {
  return orgo2Mechanisms.some((item) => item.id === id) ? 'orgo2' : 'orgo1'
}

export function activeSteps(mechanism: Mechanism, variantId?: string): MechStep[] {
  if (!mechanism.variants || !variantId) return mechanism.steps
  return mechanism.variants.find((variant) => variant.id === variantId)?.steps ?? mechanism.steps
}

export function activeEnergy(mechanism: Mechanism, variantId?: string) {
  if (!mechanism.variants || !variantId) return mechanism.energy
  return mechanism.variants.find((variant) => variant.id === variantId)?.energy ?? mechanism.energy
}

export function predictorFor(course: CourseId) {
  return course === 'orgo2' ? orgo2PredictorScenarios : predictorScenarios
}

export function notesFor(course: CourseId) {
  return course === 'orgo2' ? orgo2MechanismNotes : mechanismNotes
}

export function predictorNotesFor(course: CourseId) {
  return course === 'orgo2' ? orgo2PredictorNotes : predictorNotes
}

export function referencePagesFor(course: CourseId): StudyPage[] {
  return course === 'orgo2' ? orgo2ReferencePages : referencePages
}

export function referenceGroupsFor(course: CourseId) {
  return course === 'orgo2' ? orgo2ReferenceGroups : referenceGroups
}

export function getStudyPage(id: string, course: CourseId = 'orgo1'): StudyPage {
  const primary = referencePagesFor(course)
  const secondary = course === 'orgo2' ? referencePages : orgo2ReferencePages
  return primary.find((page) => page.id === id) ?? secondary.find((page) => page.id === id) ?? primary[0]
}

export function courseForPage(id: string): CourseId {
  if (orgo2ReferencePages.some((page) => page.id === id)) return 'orgo2'
  return 'orgo1'
}

export { predictorScenarios } from './predictor'
export { orgo2Mechanisms, orgo2PredictorScenarios } from './orgo2'
