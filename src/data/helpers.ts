import type {
  ArrowOption,
  ArrowTone,
  Atom,
  Bond,
  CurvedArrow,
  OctetCallout,
  PracticeItem,
  RuleCategory,
} from '../chem/types'

export function arrow(
  id: string,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  tone: ArrowTone,
): CurvedArrow {
  return { id, x1, y1, cx, cy, x2, y2, tone }
}

export function correct(id: string, label: string, arrows: CurvedArrow[]): ArrowOption {
  return { id, label, arrows, correct: true }
}

export function wrong(
  id: string,
  label: string,
  arrows: CurvedArrow[],
  category: RuleCategory,
  misconception: string,
): ArrowOption {
  return { id, label, arrows, correct: false, category, misconception }
}

export function practice(prompt: string, options: ArrowOption[]): PracticeItem {
  return { prompt, options }
}

export function octet(atoms: OctetCallout['atoms'], note: string): OctetCallout {
  return { atoms, note }
}

export function ringAtoms(
  prefix: string,
  cx: number,
  cy: number,
  r: number,
  labels: string[],
  startAngle = -Math.PI / 2,
): Atom[] {
  const count = labels.length
  return labels.map((el, i) => {
    const angle = startAngle + (i * 2 * Math.PI) / count
    return {
      id: `${prefix}${i + 1}`,
      x: Math.round(cx + r * Math.cos(angle)),
      y: Math.round(cy + r * Math.sin(angle)),
      el,
    }
  })
}

export function ringBonds(prefix: string, count: number, pattern: Array<1 | 2> = [2, 1]): Bond[] {
  return Array.from({ length: count }, (_, i) => ({
    a: `${prefix}${i + 1}`,
    b: `${prefix}${((i + 1) % count) + 1}`,
    order: pattern[i % pattern.length],
  }))
}
