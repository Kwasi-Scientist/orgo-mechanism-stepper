import type { Mechanism, MechStep } from '../chem/types'
import { br2 } from './br2'
import { e1 } from './e1'
import { e2 } from './e2'
import { hbr } from './hbr'
import { hydration } from './hydration'
import { sn1 } from './sn1'
import { sn2 } from './sn2'

export const mechanisms: Mechanism[] = [sn2, sn1, e2, e1, hbr, br2, hydration]

export function getMechanism(id: string): Mechanism {
  return mechanisms.find((item) => item.id === id) ?? mechanisms[0]
}

export function activeSteps(mechanism: Mechanism, variantId?: string): MechStep[] {
  if (!mechanism.variants || !variantId) return mechanism.steps
  return mechanism.variants.find((variant) => variant.id === variantId)?.steps ?? mechanism.steps
}

export function activeEnergy(mechanism: Mechanism, variantId?: string) {
  if (!mechanism.variants || !variantId) return mechanism.energy
  return mechanism.variants.find((variant) => variant.id === variantId)?.energy ?? mechanism.energy
}

export { predictorScenarios } from './predictor'
