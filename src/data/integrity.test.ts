import { describe, expect, it } from 'vitest'
import { RULE_CATEGORIES } from '../lib/session'
import { hydration } from './hydration'
import { activeSteps, mechanisms, predictorScenarios } from './index'
import { coveredSlides, mechanismNotes, notesCorpus, referencePages } from './notes'

describe('mechanism data integrity', () => {
  it('includes all seven required mechanisms', () => {
    expect(mechanisms.map((item) => item.id)).toEqual([
      'sn2',
      'sn1',
      'e2',
      'e1',
      'hbr',
      'br2',
      'hydration',
    ])
  })

  it('gives every step a scene, octet callout, energy index, and practice item', () => {
    for (const mechanism of mechanisms) {
      const variants = mechanism.variants ?? [{ id: 'default', steps: mechanism.steps, energy: mechanism.energy }]
      for (const variant of variants) {
        expect(variant.steps.length).toBeGreaterThan(2)
        for (const step of variant.steps) {
          expect(step.scene.atoms.length).toBeGreaterThan(2)
          expect(step.octet.note.length).toBeGreaterThan(12)
          expect(step.octet.atoms.length).toBeGreaterThan(0)
          expect(step.energyIndex).toBeGreaterThanOrEqual(0)
          expect(step.energyIndex).toBeLessThan(variant.energy.length)
          expect(step.practice.options.length).toBeGreaterThanOrEqual(3)
          expect(step.practice.options.length).toBeLessThanOrEqual(4)
          const correct = step.practice.options.filter((option) => option.correct)
          expect(correct).toHaveLength(1)
          for (const option of step.practice.options) {
            if (!option.correct) {
              expect(option.misconception && option.misconception.length).toBeGreaterThan(20)
              expect(option.category).toBeTruthy()
              expect(RULE_CATEGORIES).toContain(option.category)
            }
          }
        }
      }
    }
  })

  it('covers the required misconception themes', () => {
    const text = mechanisms
      .flatMap((mechanism) => activeSteps(mechanism, mechanism.variants?.[1]?.id))
      .flatMap((step) => step.practice.options)
      .map((option) => `${option.label} ${option.misconception ?? ''}`)
      .join(' ')
      .toLowerCase()
    expect(text).toMatch(/front-side|same face|backside/)
    expect(text).toMatch(/α-h|alpha/)
    expect(text).toMatch(/1°/)
    expect(text).toMatch(/hydride shift/)
    expect(text).toMatch(/syn/)
    expect(text).toMatch(/octet|10 electrons|five/)
  })

  it('has 8–10 predictor scenarios with four-factor reasoning', () => {
    expect(predictorScenarios.length).toBeGreaterThanOrEqual(8)
    expect(predictorScenarios.length).toBeLessThanOrEqual(10)
    for (const scenario of predictorScenarios) {
      expect(['SN1', 'SN2', 'E1', 'E2']).toContain(scenario.answer)
      expect(scenario.substrateClass).toBeTruthy()
      expect(scenario.nucleophile.length).toBeGreaterThan(3)
      expect(scenario.leavingGroup.length).toBeGreaterThan(2)
      expect(scenario.solvent.length).toBeGreaterThan(3)
      expect(scenario.reasoning.length).toBeGreaterThan(40)
      expect(mechanisms.some((mechanism) => mechanism.id === scenario.stepperId)).toBe(true)
    }
  })

  it('maps every tutoring-deck slide and keeps companion files unlinked', () => {
    expect(coveredSlides()).toEqual(Array.from({ length: 30 }, (_, index) => index + 1))
    for (const mechanism of mechanisms) {
      expect(mechanismNotes[mechanism.id]?.blocks.length).toBeGreaterThan(2)
    }
    expect(referencePages.map((page) => page.id)).toEqual(
      expect.arrayContaining([
        'alcohol-hx',
        'socl2',
        'tosylation',
        'alcohol-e1',
        'pocl3',
        'oxidation',
        'radical-hbr',
        'hydroboration',
        'hydrogenation',
        'epoxidation',
        'epoxide-opening',
        'alkyne-synthesis',
        'alkyne-mercury',
        'alkyne-borane',
      ]),
    )
    const corpus = notesCorpus().toLowerCase()
    expect(corpus).not.toMatch(/\.html/)
    expect(corpus).toContain('h₃po₄')
    expect(corpus).toContain('walden inversion does not always flip r/s')
  })

  it('draws the hydration hydride shift from the C3–H bond to C2', () => {
    const step = hydration.steps[2]
    const c2 = step.scene.atoms.find((atom) => atom.id === 'c2')
    const c3 = step.scene.atoms.find((atom) => atom.id === 'c3')
    const h3 = step.scene.atoms.find((atom) => atom.id === 'h3')
    const shift = step.scene.arrows?.find((item) => item.id === 'hy-sh')
    expect(step.shortLabel).toBe('Shift')
    expect(c2?.charge).toBe('+')
    expect(c3?.el).toBe('CH')
    expect(c3?.charge).toBeUndefined()
    expect(h3).toBeTruthy()
    expect(shift).toBeTruthy()
    const bondX = ((c3?.x ?? 0) + (h3?.x ?? 0)) / 2
    const bondY = ((c3?.y ?? 0) + (h3?.y ?? 0)) / 2
    const startGap = Math.hypot((shift?.x1 ?? 0) - bondX, (shift?.y1 ?? 0) - bondY)
    const endGap = Math.hypot((shift?.x2 ?? 0) - (c2?.x ?? 0), (shift?.y2 ?? 0) - (c2?.y ?? 0))
    expect(startGap).toBeLessThan(28)
    expect(endGap).toBeLessThan(28)
    expect(shift!.x1).toBeGreaterThan(shift!.x2)
  })
})
