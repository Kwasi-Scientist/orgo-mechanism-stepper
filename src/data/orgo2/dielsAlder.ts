import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const dieneToDienophile = arrow('da-1', 168, 180, 300, 88, 450, 188, 'pi')
const dienophilePi = arrow('da-2', 500, 206, 380, 268, 268, 168, 'pi')
const dieneShift = arrow('da-3', 248, 188, 214, 236, 208, 200, 'pi')
const reverseArrow = arrow('da-rev', 318, 168, 260, 118, 198, 168, 'source')
const stepwise = arrow('da-step', 198, 168, 250, 90, 318, 140, 'source')

const startAtoms = [
  { id: 'c5', x: 208, y: 92, el: 'CH₂' },
  { id: 'c1', x: 158, y: 148, el: 'CH', highlight: 'pi' as const },
  { id: 'c4', x: 258, y: 148, el: 'CH', highlight: 'pi' as const },
  { id: 'c2', x: 178, y: 214, el: 'CH', highlight: 'pi' as const },
  { id: 'c3', x: 238, y: 214, el: 'CH', highlight: 'pi' as const },
  { id: 'ao', x: 500, y: 78, el: 'O', lp: 2 },
  { id: 'ac1', x: 448, y: 128, el: 'C' },
  { id: 'ac2', x: 552, y: 128, el: 'C' },
  { id: 'ao1', x: 408, y: 94, el: 'O', lp: 2 },
  { id: 'ao2', x: 592, y: 94, el: 'O', lp: 2 },
  { id: 'ac3', x: 462, y: 194, el: 'CH', highlight: 'pi' as const },
  { id: 'ac4', x: 538, y: 194, el: 'CH', highlight: 'pi' as const },
]

const startBonds = [
  { a: 'c5', b: 'c1' },
  { a: 'c1', b: 'c2', order: 2 as const },
  { a: 'c2', b: 'c3' },
  { a: 'c3', b: 'c4', order: 2 as const },
  { a: 'c4', b: 'c5' },
  { a: 'ao', b: 'ac1' },
  { a: 'ao', b: 'ac2' },
  { a: 'ac1', b: 'ao1', order: 2 as const },
  { a: 'ac2', b: 'ao2', order: 2 as const },
  { a: 'ac1', b: 'ac3' },
  { a: 'ac2', b: 'ac4' },
  { a: 'ac3', b: 'ac4', order: 2 as const },
]

export const dielsAlder: Mechanism = {
  id: 'diels-alder',
  family: 'DA',
  title: 'Diels–Alder: cyclopentadiene + maleic anhydride',
  subtitle: 'Concerted [4+2] cycloaddition to the endo bicyclic anhydride',
  conditions: 'heat or room temperature, no acid or base catalyst required',
  rateLaw: 'concerted; one cyclic transition state',
  solventNote: 'Cyclopentadiene is locked s-cis, so it is an especially reactive diene.',
  sharedNote:
    'Endo rule: secondary orbital overlap between the diene and the anhydride carbonyls lowers the endo transition state. The kinetic product places the anhydride under the newly formed bridge.',
  energy: [
    { label: 'diene+phile', energy: 18, kind: 'reactant' },
    { label: 'TS', energy: 78, kind: 'ts' },
    { label: 'endo adduct', energy: 8, kind: 'product' },
  ],
  steps: [
    {
      id: 'da-0',
      title: 's-cis diene and electron-poor dienophile',
      shortLabel: 'Start',
      explanation:
        'Cyclopentadiene is locked in the s-cis geometry required for [4+2] cycloaddition. Maleic anhydride is electron-poor because both carbonyls withdraw density from the alkene. No proton transfer is involved.',
      tutorHint: 'Count four π electrons on the diene and two on the dienophile.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'diene C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'dienophile C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Both partners are closed-shell. The reaction is a concerted reorganization of three π bonds.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: startAtoms,
        bonds: startBonds,
        annotations: [
          { x: 150, y: 56, text: 's-cis diene', tone: 'pi' },
          { x: 460, y: 48, text: 'maleic anhydride', tone: 'lg' },
        ],
      },
      practice: practice('How does this Diels–Alder reaction begin?', [
        correct('a', 'Concerted cyclic flow of three π bonds', [dieneToDienophile, dienophilePi, dieneShift]),
        wrong('b', 'The dienophile is protonated first', [arrow('x', 338, 108, 300, 70, 250, 90, 'source')], 'pH Discipline & Proton Transfer', 'Thermal Diels–Alder is not acid-catalyzed in this stepper. Do not invent H₃O⁺ or HO⁻.'),
        wrong('c', 'A stepwise carbocation forms first', [stepwise], 'Carbocation Stability & Rearrangements', 'The textbook [4+2] path is concerted. A free cation is not the required intermediate.'),
        wrong('d', 'Arrows start on the dienophile and point into the diene only', [reverseArrow], 'Arrow Direction: Source → Sink', 'The electron-rich diene is the nucleophilic partner. Arrows must start in π bonds and point toward the new σ bonds or the new diene π bond.'),
      ]),
    },
    {
      id: 'da-1',
      title: 'Concerted [4+2] transition state',
      shortLabel: 'Cycloadd',
      explanation:
        'Three curved arrows move together: the C1=C2 π bond forms a new σ bond to one alkene carbon of the anhydride, the anhydride π bond forms the second σ bond to C4, and the C3=C4 π bond becomes the new C2=C3 π bond. The endo approach stacks the anhydride carbonyls under the diene so secondary orbital overlap can stabilize the transition state.',
      tutorHint: 'All three arrows are π-bond arrows. There is no intermediate on this path.',
      energyIndex: 1,
      rds: true,
      callout:
        'Endo rule: the carbonyl π systems of maleic anhydride overlap with the developing diene π system. That secondary overlap favors endo over exo, even though endo is often the less stable product.',
      octet: octet(
        [
          { name: 'forming C–C', fc: '0', electrons: 'partial bonds', status: 'watch' },
          { name: 'carbonyl C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The transition state is cyclic and concerted. Formal charges stay zero.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: startAtoms,
        bonds: startBonds,
        arrows: [dieneToDienophile, dienophilePi, dieneShift],
        annotations: [
          { x: 250, y: 300, text: 'endo approach: carbonyls under the bridge', tone: 'pi' },
        ],
      },
      practice: practice('Which arrow set is the concerted Diels–Alder step?', [
        correct('a', 'Three π arrows close the six-membered ring', [dieneToDienophile, dienophilePi, dieneShift]),
        wrong('b', 'Only one σ bond forms, leaving a zwitterion', [dieneToDienophile], 'Octet Rule & Formal Charge', 'A single addition would create a stepwise intermediate. This stepper follows the concerted [4+2] path.'),
        wrong('c', 'The diene attacks a carbonyl carbon', [arrow('x', 198, 168, 280, 90, 378, 142, 'pi')], 'Regioselectivity', 'The dienophile reaction site is the electron-poor C=C, not a carbonyl carbon.'),
        wrong('d', 'HO⁻ adds to the anhydride first', [arrow('x', 560, 250, 500, 230, 468, 208, 'source')], 'pH Discipline & Proton Transfer', 'Diels–Alder does not use hydroxide. Adding HO⁻ would be a different carbonyl reaction.'),
      ]),
    },
    {
      id: 'da-2',
      title: 'Endo bicyclic adduct',
      shortLabel: 'Endo',
      explanation:
        'The product is the endo norbornene-type anhydride. Two new σ bonds have closed a six-membered ring, and the remaining π bond sits between the original C2 and C3. The anhydride carbonyls lie on the same face as the CH₂ bridge, which is the endo stereochemistry.',
      tutorHint: 'Check that the product has two new C–C bonds and one remaining alkene.',
      energyIndex: 2,
      octet: octet(
        [
          { name: 'bridgehead C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'anhydride C=O', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Every atom is octet-complete and uncharged. The cycloaddition conserved the electron count.',
      ),
      scene: {
        width: 720,
        height: 400,
        atoms: [
          { id: 'c5', x: 360, y: 64, el: 'CH₂' },
          { id: 'c1', x: 268, y: 128, el: 'CH' },
          { id: 'c4', x: 452, y: 128, el: 'CH' },
          { id: 'c2', x: 292, y: 196, el: 'CH' },
          { id: 'c3', x: 428, y: 196, el: 'CH' },
          { id: 'ac3', x: 292, y: 268, el: 'CH' },
          { id: 'ac4', x: 428, y: 268, el: 'CH' },
          { id: 'ac1', x: 214, y: 322, el: 'C' },
          { id: 'ac2', x: 506, y: 322, el: 'C' },
          { id: 'ao', x: 360, y: 360, el: 'O', lp: 2 },
          { id: 'ao1', x: 154, y: 300, el: 'O', lp: 2 },
          { id: 'ao2', x: 566, y: 300, el: 'O', lp: 2 },
        ],
        bonds: [
          { a: 'c5', b: 'c1' },
          { a: 'c5', b: 'c4' },
          { a: 'c1', b: 'c2' },
          { a: 'c4', b: 'c3' },
          { a: 'c2', b: 'c3', order: 2 },
          { a: 'c1', b: 'ac3' },
          { a: 'c4', b: 'ac4' },
          { a: 'ac3', b: 'ac4' },
          { a: 'ac3', b: 'ac1' },
          { a: 'ac4', b: 'ac2' },
          { a: 'ac1', b: 'ao1', order: 2 },
          { a: 'ac2', b: 'ao2', order: 2 },
          { a: 'ac1', b: 'ao' },
          { a: 'ac2', b: 'ao' },
        ],
        annotations: [{ x: 250, y: 40, text: 'endo adduct: anhydride under the bridge', tone: 'ink' }],
      },
      practice: practice('Which product description is correct?', [
        correct('a', 'Endo bicyclic anhydride from concerted [4+2]', []),
        wrong('b', 'Exo is the kinetic product because it is less hindered', [], 'Stereochemistry & Geometry', 'Secondary orbital overlap favors the endo transition state, even when exo is thermodynamically more stable.'),
        wrong('c', 'The product is a free carbocation that still needs capture', [], 'Octet Rule & Formal Charge', 'The concerted step already closed the ring. There is no leftover cation.'),
        wrong('d', 'Maleic anhydride added across a carbonyl, not the alkene', [], 'Regioselectivity', 'The dienophile π bond is the C=C between the two carbonyl-bearing carbons.'),
      ]),
    },
  ],
}
