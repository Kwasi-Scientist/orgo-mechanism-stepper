import type { Mechanism } from '../../chem/types'
import { acetal } from './acetal'
import { aldol } from './aldol'
import { dielsAlder } from './dielsAlder'
import { easDirecting } from './easDirecting'
import { easNitration } from './easNitration'
import { fischer } from './fischer'
import { grignard } from './grignard'
import { imine } from './imine'
import { michael } from './michael'
import { nas } from './nas'

export const orgo2Mechanisms: Mechanism[] = [
  dielsAlder,
  easNitration,
  easDirecting,
  grignard,
  acetal,
  imine,
  fischer,
  nas,
  aldol,
  michael,
]

export { orgo2PredictorScenarios } from './predictor'
export {
  orgo2MechanismNotes,
  orgo2PredictorNotes,
  orgo2ReferenceGroups,
  orgo2ReferencePages,
} from './notes'
