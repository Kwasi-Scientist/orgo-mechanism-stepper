import type { Mechanism } from '../chem/types'
import { arrow, correct, octet, practice, wrong } from './helpers'

const ionize = arrow('e1-ion', 338, 176, 384, 128, 430, 176, 'lg')
const deprot = arrow('e1-dep', 168, 150, 214, 108, 268, 128, 'source')
const piForm = arrow('e1-pi', 286, 150, 300, 118, 318, 150, 'pi')
const alphaH = arrow('e1-alpha', 168, 176, 230, 176, 292, 176, 'source')

export const e1: Mechanism = {
  id: 'e1',
  family: 'E1',
  title: 'E1: stepwise elimination',
  subtitle: 'tert-butyl bromide + H₂O / heat → 2-methylpropene',
  conditions: 'H₂O, heat (Δ), polar protic',
  rateLaw: 'rate = k[R–Br]',
  solventNote: 'Heat favors elimination. Water is a weak base and deprotonates the carbocation.',
  sharedNote: 'E1 shares the exact 3° carbocation intermediate with SN1. Heat and the weak base tilt the product toward the alkene.',
  energy: [
    { label: 'R–Br', energy: 18, kind: 'reactant' },
    { label: 'TS1', energy: 90, kind: 'ts' },
    { label: 'R+', energy: 64, kind: 'intermediate' },
    { label: 'TS2', energy: 76, kind: 'ts' },
    { label: 'alkene', energy: 14, kind: 'product' },
  ],
  steps: [
    {
      id: 'e1-0',
      title: 'tert-Butyl bromide and water, heated',
      shortLabel: 'Start',
      explanation:
        'The substrate is 3°. Water is a weak nucleophile and weak base. Heat makes loss of a β-H competitive with capture, so E1 accompanies SN1.',
      tutorHint: 'Identify the 3° carbon and the β-hydrogens on the methyl groups.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'C–Br C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The alkyl halide is octet-complete. The first step is the same ionization used by SN1.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c', x: 300, y: 176, el: 'C', highlight: 'pi' },
          { id: 'm1', x: 300, y: 96, el: 'CH₃' },
          { id: 'm2', x: 228, y: 220, el: 'CH₃' },
          { id: 'm3', x: 372, y: 220, el: 'CH₃' },
          { id: 'br', x: 400, y: 128, el: 'Br', lp: 3, highlight: 'lg' },
          { id: 'o', x: 132, y: 176, el: 'O', lp: 2 },
          { id: 'h1', x: 96, y: 148, el: 'H' },
          { id: 'h2', x: 96, y: 204, el: 'H' },
        ],
        bonds: [
          { a: 'c', b: 'm1' },
          { a: 'c', b: 'm2' },
          { a: 'c', b: 'm3' },
          { a: 'c', b: 'br', kind: 'wedge' },
          { a: 'o', b: 'h1' },
          { a: 'o', b: 'h2' },
        ],
        annotations: [
          { x: 286, y: 64, text: '3°', tone: 'ink' },
          { x: 430, y: 96, text: 'Δ', tone: 'lg' },
        ],
      },
      practice: practice('What is the first step of E1?', [
        correct('a', 'Ionize C–Br to the 3° carbocation', [ionize]),
        wrong('b', 'Water pulls off a β-H while Br is still attached', [deprot], 'Octet Rule & Formal Charge', 'That concerted path is E2 and needs a strong base. Water is too weak; E1 ionizes first.'),
        wrong('c', 'Water attacks the 3° carbon in one step', [arrow('x', 160, 176, 220, 130, 286, 176, 'source')], 'Stereochemistry & Geometry', 'A 3° carbon cannot undergo SN2. Capture happens only after the carbocation forms.'),
        wrong('d', 'Arrow starts on the carbocation carbon', [arrow('x', 300, 176, 240, 120, 168, 150, 'source')], 'Arrow Direction: Source → Sink', 'There is no carbocation yet, and carbon is not the electron source for ionization.'),
      ]),
    },
    {
      id: 'e1-1',
      title: 'Rate-determining ionization to the 3° cation',
      shortLabel: 'RDS',
      explanation:
        'C–Br heterolysis is the slow step, exactly as in SN1. The rate law is first order. Heat helps the ions separate.',
      tutorHint: 'RDS means the nucleophile or base is absent from the rate law.',
      energyIndex: 1,
      rds: true,
      octet: octet(
        [
          { name: 'C+', fc: 'forming +', electrons: 'sextet forming', status: 'watch' },
          { name: 'Br', fc: 'δ−', electrons: 'leaving', status: 'ok' },
        ],
        'Ionization produces the same electron-deficient carbon that SN1 would capture.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c', x: 300, y: 176, el: 'C', charge: 'δ+', highlight: 'pi' },
          { id: 'm1', x: 300, y: 96, el: 'CH₃' },
          { id: 'm2', x: 228, y: 220, el: 'CH₃' },
          { id: 'm3', x: 372, y: 220, el: 'CH₃' },
          { id: 'br', x: 430, y: 128, el: 'Br', lp: 3, charge: 'δ−', highlight: 'lg' },
        ],
        bonds: [
          { a: 'c', b: 'm1' },
          { a: 'c', b: 'm2' },
          { a: 'c', b: 'm3' },
          { a: 'c', b: 'br', kind: 'partial' },
        ],
        arrows: [ionize],
        annotations: [{ x: 286, y: 64, text: 'RDS ‡', tone: 'lg' }],
      },
      practice: practice('After ionization, which intermediate is present?', [
        correct('a', 'Planar 3° carbocation + Br⁻', []),
        wrong('b', 'A pentacoordinate SN2 transition state', [], 'Stereochemistry & Geometry', 'E1 is stepwise. The 3° carbon does not form a concerted SN2 TS with water.'),
        wrong('c', 'A carbanion after Br leaves', [], 'Octet Rule & Formal Charge', 'Bromine leaves with the bonding pair, so carbon becomes positive, not negative.'),
        wrong('d', 'The alkene forms in the same step as ionization', [piForm], 'Carbocation Stability & Rearrangements', 'E1 deprotonation happens after the carbocation exists. The cation is a true intermediate valley.'),
      ]),
    },
    {
      id: 'e1-2',
      title: 'Shared 3° carbocation intermediate',
      shortLabel: 'R+',
      explanation:
        'The tert-butyl cation is planar and 3°. Water can attack carbon (SN1) or remove a β-H (E1). Heat favors the elimination path drawn here.',
      tutorHint: 'Point out that SN1 and E1 diverge only after this shared cation.',
      energyIndex: 2,
      callout: 'Shared intermediate: this is the exact same 3° carbocation drawn in the SN1 stepper.',
      octet: octet(
        [
          { name: 'C+', fc: '+1', electrons: '6', status: 'short' },
          { name: 'Br⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'The carbocation sextet is the intermediate valley on the energy diagram.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c', x: 320, y: 176, el: 'C', charge: '+', highlight: 'pi' },
          { id: 'm1', x: 320, y: 96, el: 'CH₃' },
          { id: 'm2', x: 248, y: 220, el: 'CH₃', highlight: 'source' },
          { id: 'm3', x: 392, y: 220, el: 'CH₃' },
          { id: 'hb', x: 196, y: 196, el: 'H', highlight: 'source' },
          { id: 'o', x: 132, y: 150, el: 'O', lp: 2, highlight: 'source' },
          { id: 'h1', x: 96, y: 122, el: 'H' },
          { id: 'h2', x: 96, y: 178, el: 'H' },
          { id: 'br', x: 520, y: 176, el: 'Br', lp: 4, charge: '−' },
        ],
        bonds: [
          { a: 'c', b: 'm1' },
          { a: 'c', b: 'm2' },
          { a: 'c', b: 'm3' },
          { a: 'm2', b: 'hb' },
          { a: 'o', b: 'h1' },
          { a: 'o', b: 'h2' },
        ],
        annotations: [{ x: 250, y: 64, text: 'shared SN1 / E1 cation', tone: 'pi' }],
      },
      practice: practice('Water acts as a base. Which hydrogen is removed?', [
        correct('a', 'A β-H on a methyl carbon next to C+', [deprot, piForm]),
        wrong('b', 'A hydrogen on the cationic carbon itself', [alphaH], 'Regioselectivity', 'The cationic carbon has no hydrogen in tert-butyl. Even when an α-H exists, elimination removes a β-H.'),
        wrong('c', 'Arrow starts at C+ toward water', [arrow('x', 320, 176, 240, 120, 160, 150, 'source')], 'Arrow Direction: Source → Sink', 'The positive carbon is electron-poor. Water’s lone pair is the source.'),
        wrong('d', 'Skip the cation and form the alkene in one step', [], 'Carbocation Stability & Rearrangements', 'E1 is stepwise. The carbocation must form before β-deprotonation.'),
      ]),
    },
    {
      id: 'e1-3',
      title: 'β-Deprotonation to 2-methylpropene',
      shortLabel: 'Alkene',
      explanation:
        'Water takes a β-H. The C–H bonding pair becomes the π bond. The product is 2-methylpropene plus H₃O⁺ and Br⁻.',
      tutorHint: 'The π arrow starts in the C–H bond and ends between the two carbons.',
      energyIndex: 4,
      octet: octet(
        [
          { name: 'alkene C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₃O⁺', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Both alkene carbons have full octets. The positive charge moved to the protonated solvent.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 280, y: 176, el: 'C' },
          { id: 'c2', x: 360, y: 176, el: 'C' },
          { id: 'm1', x: 360, y: 104, el: 'CH₃' },
          { id: 'm2', x: 360, y: 248, el: 'CH₃' },
          { id: 'h1', x: 236, y: 140, el: 'H' },
          { id: 'h2', x: 236, y: 212, el: 'H' },
          { id: 'o', x: 132, y: 120, el: 'O', lp: 1, charge: '+' },
          { id: 'oh1', x: 96, y: 96, el: 'H' },
          { id: 'oh2', x: 96, y: 144, el: 'H' },
          { id: 'oh3', x: 168, y: 96, el: 'H' },
        ],
        bonds: [
          { a: 'c1', b: 'c2', order: 2 },
          { a: 'c2', b: 'm1' },
          { a: 'c2', b: 'm2' },
          { a: 'c1', b: 'h1' },
          { a: 'c1', b: 'h2' },
          { a: 'o', b: 'oh1' },
          { a: 'o', b: 'oh2' },
          { a: 'o', b: 'oh3' },
        ],
        annotations: [{ x: 250, y: 64, text: '2-methylpropene', tone: 'pi' }],
      },
      practice: practice('The alkene is formed. Which statement is correct?', [
        correct('a', 'No further arrow: 2-methylpropene + H₃O⁺', []),
        wrong('b', 'Water should add back in a second E1 step', [arrow('x', 160, 150, 220, 150, 280, 176, 'source')], 'Regioselectivity', 'Hydration would be a different reaction and needs acid catalysis. The E1 product is the alkene.'),
        wrong('c', 'The cationic carbon still has a sextet', [], 'Octet Rule & Formal Charge', 'π-bond formation restored the octet on both alkene carbons.'),
        wrong('d', 'Zaitsev vs Hofmann still needs to be chosen', [], 'Regioselectivity', 'tert-Butyl has only one kind of β-H, so a single alkene forms.'),
      ]),
    },
  ],
}
