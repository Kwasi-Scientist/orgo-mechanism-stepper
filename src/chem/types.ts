export type Charge = '+' | '−' | 'δ+' | 'δ−'

export type ArrowTone = 'source' | 'lg' | 'pi'

export type CourseId = 'orgo1' | 'orgo2'

export type RuleCategory =
  | 'Arrow Direction: Source → Sink'
  | 'Stereochemistry & Geometry'
  | 'Carbocation Stability & Rearrangements'
  | 'Octet Rule & Formal Charge'
  | 'Regioselectivity'
  | 'pH Discipline & Proton Transfer'

export interface Atom {
  id: string
  x: number
  y: number
  el: string
  charge?: Charge
  lp?: number
  hideLabel?: boolean
  highlight?: ArrowTone | 'focus'
}

export interface Bond {
  a: string
  b: string
  order?: 1 | 2 | 3
  kind?: 'solid' | 'wedge' | 'dash' | 'partial'
}

export interface CurvedArrow {
  id: string
  x1: number
  y1: number
  cx: number
  cy: number
  x2: number
  y2: number
  tone: ArrowTone
}

export interface Annotation {
  x: number
  y: number
  text: string
  tone?: ArrowTone | 'ink' | 'muted'
}

export interface NewmanView {
  frontLabel: string
  rearLabel: string
  front: { angle: number; label: string; tone?: ArrowTone }[]
  rear: { angle: number; label: string; tone?: ArrowTone }[]
  caption: string
}

export interface Scene {
  width: number
  height: number
  atoms: Atom[]
  bonds: Bond[]
  arrows?: CurvedArrow[]
  annotations?: Annotation[]
  newman?: NewmanView
}

export interface OctetAtom {
  name: string
  fc: string
  electrons: string
  status: 'ok' | 'short' | 'exceeded' | 'watch'
}

export interface OctetCallout {
  atoms: OctetAtom[]
  note: string
}

export interface EnergyPoint {
  label: string
  energy: number
  kind: 'reactant' | 'ts' | 'intermediate' | 'product'
}

export interface ArrowOption {
  id: string
  label: string
  arrows: CurvedArrow[]
  correct: boolean
  misconception?: string
  category?: RuleCategory
}

export interface PracticeItem {
  prompt: string
  options: ArrowOption[]
}

export interface MechStep {
  id: string
  title: string
  shortLabel: string
  explanation: string
  tutorHint: string
  scene: Scene
  energyIndex: number
  octet: OctetCallout
  rds?: boolean
  callout?: string
  practice: PracticeItem
}

export type MechanismFamily =
  | 'SN2'
  | 'SN1'
  | 'E2'
  | 'E1'
  | 'EA'
  | 'DA'
  | 'EAS'
  | 'Grignard'
  | 'Acetal'
  | 'Imine'
  | 'Fischer'
  | 'NAS'
  | 'Aldol'
  | 'Michael'

export interface Mechanism {
  id: string
  family: MechanismFamily
  title: string
  subtitle: string
  conditions: string
  rateLaw: string
  solventNote: string
  sharedNote?: string
  phDiscipline?: string
  energy: EnergyPoint[]
  steps: MechStep[]
  variants?: {
    id: string
    label: string
    subtitle: string
    steps: MechStep[]
    energy: EnergyPoint[]
  }[]
}

export interface PredictorScenario {
  id: string
  title: string
  substrate: string
  substrateClass: string
  nucleophile: string
  leavingGroup: string
  solvent: string
  heat?: boolean
  answer: string
  reasoning: string
  whyNot: string
  stepperId: string
  choices?: string[]
  factorLabels?: [string, string, string, string]
  checklistTitle?: string
  checklist?: string[]
  checklistNote?: string
}
