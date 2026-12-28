import { describe, expect, it } from 'vitest'
import { RULE_CATEGORIES } from '../../lib/session'
import { activeSteps, getStudyPage, orgo2Mechanisms, orgo2PredictorScenarios } from '../index'
import { orgo2MechanismNotes, orgo2ReferenceGroups, orgo2ReferencePages } from './notes'

describe('Orgo II mechanism data', () => {
  it('includes the ten required Orgo II steppers', () => {
    expect(orgo2Mechanisms.map((item) => item.id)).toEqual([
      'diels-alder',
      'eas-nitration',
      'eas-directing',
      'grignard',
      'acetal',
      'imine',
      'fischer',
      'nas-acyl',
      'aldol',
      'michael',
    ])
  })

  it('gives every Orgo II step a scene, octet callout, energy index, and practice item', () => {
    for (const mechanism of orgo2Mechanisms) {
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

  it('keeps acid-catalyzed and base-catalyzed mechanisms on the correct pH', () => {
    const acidIds = ['eas-nitration', 'eas-directing', 'acetal', 'imine', 'fischer']
    const acidText = orgo2Mechanisms
      .filter((item) => acidIds.includes(item.id))
      .flatMap((mechanism) => [
        mechanism.phDiscipline ?? '',
        ...activeSteps(mechanism, mechanism.variants?.[0]?.id).flatMap((step) => [
          step.explanation,
          step.callout ?? '',
          ...step.practice.options.map((option) => `${option.label} ${option.misconception ?? ''}`),
        ]),
      ])
      .join(' ')
    expect(acidText).toMatch(/HO⁻/)
    expect(acidText.toLowerCase()).toMatch(/acid/)

    const aldol = orgo2Mechanisms.find((item) => item.id === 'aldol')
    const aldolText = [
      aldol?.phDiscipline ?? '',
      ...(aldol?.steps.flatMap((step) => [step.explanation, step.callout ?? '', ...step.practice.options.map((option) => option.misconception ?? '')]) ?? []),
    ].join(' ')
    expect(aldolText).toMatch(/H₃O⁺/)
    expect(aldolText.toLowerCase()).toMatch(/base/)
  })

  it('has ten Orgo II predictor scenarios with matching steppers', () => {
    expect(orgo2PredictorScenarios).toHaveLength(10)
    for (const scenario of orgo2PredictorScenarios) {
      expect(scenario.choices?.length).toBeGreaterThanOrEqual(3)
      expect(scenario.choices).toContain(scenario.answer)
      expect(scenario.reasoning.length).toBeGreaterThan(40)
      expect(orgo2Mechanisms.some((mechanism) => mechanism.id === scenario.stepperId)).toBe(true)
    }
    const titles = orgo2PredictorScenarios.map((item) => item.title.toLowerCase()).join(' ')
    expect(titles).toMatch(/toluene/)
    expect(titles).toMatch(/nitrobenzene/)
    expect(titles).toMatch(/aniline/)
    expect(titles).toMatch(/reactivity ladder/)
    expect(titles).toMatch(/acetyl chloride/)
    expect(titles).toMatch(/lda/)
    expect(titles).toMatch(/cuprate|ch₃li/)
    expect(titles).toMatch(/nabh₄/)
    expect(titles).toMatch(/ester enolate/)
    expect(titles).toMatch(/ph discipline/)
  })

  it('covers the Orgo II reference families and cross-links Orgo I alcohol pages', () => {
    expect(orgo2ReferenceGroups.map((group) => group.title)).toEqual(
      expect.arrayContaining([
        'Conjugated & Pericyclic',
        'Aromatic',
        'Carbonyls',
        'Acyl Substitution',
        'Enolates',
        'Amines',
      ]),
    )
    expect(orgo2ReferencePages.map((page) => page.id)).toEqual(
      expect.arrayContaining([
        'pericyclic-overview',
        'cope-claisen',
        'photocycloaddition',
        'nas-aromatic',
        'benzyne',
        'friedel-crafts',
        'wittig',
        'ester-hydrolysis',
        'robinson',
        'diazonium',
      ]),
    )
    expect(getStudyPage('alcohol-matrix', 'orgo2').id).toBe('alcohol-matrix')
    expect(getStudyPage('epoxide-opening', 'orgo2').id).toBe('epoxide-opening')
    for (const mechanism of orgo2Mechanisms) {
      expect(orgo2MechanismNotes[mechanism.id]?.blocks.length).toBeGreaterThan(2)
    }
  })
})
