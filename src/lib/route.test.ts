import { describe, expect, it } from 'vitest'
import { defaultTarget, formatHash, parseRoute } from './route'

describe('course switcher routing', () => {
  it('defaults to Orgo I step-by-step', () => {
    expect(parseRoute('', '')).toEqual({ course: 'orgo1', mode: 'explore', target: undefined })
  })

  it('parses shareable hash routes for both courses and views', () => {
    expect(parseRoute('#/orgo2/explore/diels-alder')).toEqual({
      course: 'orgo2',
      mode: 'explore',
      target: 'diels-alder',
    })
    expect(parseRoute('#/orgo1/practice/sn2')).toEqual({
      course: 'orgo1',
      mode: 'practice',
      target: 'sn2',
    })
    expect(parseRoute('#/orgo2/predict')).toEqual({
      course: 'orgo2',
      mode: 'predict',
      target: undefined,
    })
    expect(parseRoute('#/orgo2/reference/friedel-crafts')).toEqual({
      course: 'orgo2',
      mode: 'reference',
      target: 'friedel-crafts',
    })
  })

  it('also accepts query routing for static hosting', () => {
    expect(parseRoute('', '?course=orgo2&mode=practice&mech=acetal')).toEqual({
      course: 'orgo2',
      mode: 'practice',
      target: 'acetal',
    })
  })

  it('formats hashes that round-trip', () => {
    const route = { course: 'orgo2' as const, mode: 'explore' as const, target: 'aldol' }
    expect(parseRoute(formatHash(route))).toEqual(route)
  })

  it('supplies course-specific default targets', () => {
    expect(defaultTarget('orgo1', 'explore')).toBe('sn2')
    expect(defaultTarget('orgo2', 'explore')).toBe('diels-alder')
    expect(defaultTarget('orgo2', 'reference')).toBe('orgo2-overview')
  })
})
