import type {
  ArrowOption,
  ArrowTone,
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
