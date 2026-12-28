import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, ringAtoms, ringBonds, wrong } from '../helpers'

const benzene = ringAtoms('c', 230, 176, 62, ['CH', 'CH', 'CH', 'CH', 'CH', 'CH'])
const benzeneBonds = ringBonds('c', 6, [2, 1])

const protonate = arrow('en-p', 468, 128, 500, 88, 538, 128, 'source')
const nitricLeave = arrow('en-w', 430, 148, 400, 108, 368, 148, 'lg')
const piAttack = arrow('en-pi', 268, 150, 330, 96, 400, 140, 'pi')
const deprotBase = arrow('en-b', 520, 220, 430, 250, 318, 214, 'source')
const restorePi = arrow('en-r', 292, 176, 268, 214, 248, 176, 'pi')
const hydroxide = arrow('en-oh', 560, 250, 450, 250, 318, 214, 'source')

export const easNitration: Mechanism = {
  id: 'eas-nitration',
  family: 'EAS',
  title: 'EAS nitration of benzene',
  subtitle: 'NO₂⁺ generation → arenium ion → re-aromatization',
  conditions: 'HNO₃ / H₂SO₄, mixed acid',
  rateLaw: 'rate-determining attack of benzene on NO₂⁺',
  solventNote: 'Sulfuric acid protonates nitric acid so water can leave and nitronium ion can form.',
  phDiscipline: 'Acid-only: proton transfers use H₂SO₄, HSO₄⁻, or H₃O⁺. Never draw HO⁻ in mixed-acid nitration.',
  energy: [
    { label: 'ArH + HNO₃', energy: 20, kind: 'reactant' },
    { label: 'NO₂⁺ TS', energy: 48, kind: 'ts' },
    { label: 'NO₂⁺', energy: 36, kind: 'intermediate' },
    { label: 'σ TS', energy: 84, kind: 'ts' },
    { label: 'arenium', energy: 58, kind: 'intermediate' },
    { label: 're-arom TS', energy: 66, kind: 'ts' },
    { label: 'PhNO₂', energy: 10, kind: 'product' },
  ],
  steps: [
    {
      id: 'en-0',
      title: 'Mixed acid: generate the nitronium ion',
      shortLabel: 'NO₂⁺',
      explanation:
        'H₂SO₄ protonates nitric acid on the OH oxygen. Water then leaves, and the remaining fragment is the linear nitronium ion, NO₂⁺. Benzene is too weakly nucleophilic to react with neutral HNO₃ at a useful rate.',
      tutorHint: 'Find the OH of nitric acid. That oxygen is protonated, then water leaves.',
      energyIndex: 1,
      callout: 'pH discipline: the acid is H₂SO₄. Do not generate NO₂⁺ with HO⁻.',
      octet: octet(
        [
          { name: 'HNO₃ O', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₂SO₄', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Protonation makes the OH a better leaving group so NO₂⁺ can form.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          ...benzene,
          { id: 'n', x: 430, y: 148, el: 'N', charge: '+' },
          { id: 'o1', x: 392, y: 112, el: 'O', lp: 2 },
          { id: 'o2', x: 468, y: 112, el: 'O', lp: 2 },
          { id: 'oh', x: 468, y: 196, el: 'OH', lp: 2, highlight: 'lg' },
          { id: 'hs', x: 548, y: 148, el: 'H', charge: 'δ+', highlight: 'source' },
          { id: 'sa', x: 600, y: 148, el: 'OSO₃H', lp: 2 },
        ],
        bonds: [
          ...benzeneBonds,
          { a: 'n', b: 'o1', order: 2 },
          { a: 'n', b: 'o2' },
          { a: 'n', b: 'oh' },
          { a: 'hs', b: 'sa' },
        ],
        arrows: [protonate, nitricLeave],
        annotations: [{ x: 400, y: 56, text: 'HNO₃ + H₂SO₄ → NO₂⁺', tone: 'lg' }],
      },
      practice: practice('How is the nitronium electrophile generated?', [
        correct('a', 'H₂SO₄ protonates HNO₃, then water leaves to give NO₂⁺', [protonate, nitricLeave]),
        wrong('b', 'HO⁻ deprotonates HNO₃ to make NO₂⁻', [hydroxide], 'pH Discipline & Proton Transfer', 'Mixed-acid nitration is strongly acidic. Hydroxide is not present, and NO₂⁻ is not the electrophile.'),
        wrong('c', 'Benzene attacks neutral HNO₃ directly', [piAttack], 'Arrow Direction: Source → Sink', 'The reactive electrophile is NO₂⁺, not neutral nitric acid.'),
        wrong('d', 'Nitric acid loses H⁺ from nitrogen', [arrow('x', 430, 148, 470, 90, 520, 120, 'lg')], 'Octet Rule & Formal Charge', 'Nitrogen in HNO₃ has no hydrogen to lose. The OH oxygen is the protonation site.'),
      ]),
    },
    {
      id: 'en-1',
      title: 'Benzene attacks NO₂⁺: the arenium ion',
      shortLabel: 'σ-complex',
      explanation:
        'A benzene π bond attacks the nitrogen of NO₂⁺. One ring carbon becomes tetrahedral and the ring loses aromaticity. The resulting arenium, or σ-complex, is a resonance-stabilized carbocation.',
      tutorHint: 'The arrow starts in a benzene π bond and ends at nitrogen of NO₂⁺.',
      energyIndex: 3,
      rds: true,
      octet: octet(
        [
          { name: 'ipso C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'adjacent C+', fc: '+1', electrons: '6', status: 'short' },
          { name: 'NO₂ N', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'The arenium ion is a carbocation. Draw the resonance forms that place + at the ortho and para carbons.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'c1', x: 230, y: 114, el: 'CH', highlight: 'pi' },
          { id: 'c2', x: 284, y: 145, el: 'C', highlight: 'focus' },
          { id: 'c3', x: 284, y: 207, el: 'CH' },
          { id: 'c4', x: 230, y: 238, el: 'CH' },
          { id: 'c5', x: 176, y: 207, el: 'CH' },
          { id: 'c6', x: 176, y: 145, el: 'CH', charge: '+' },
          { id: 'h2', x: 330, y: 145, el: 'H' },
          { id: 'n', x: 400, y: 145, el: 'N', charge: '+', highlight: 'pi' },
          { id: 'o1', x: 448, y: 112, el: 'O', lp: 2 },
          { id: 'o2', x: 448, y: 178, el: 'O', lp: 2, charge: '−' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4', order: 2 },
          { a: 'c4', b: 'c5' },
          { a: 'c5', b: 'c6', order: 2 },
          { a: 'c6', b: 'c1' },
          { a: 'c2', b: 'h2' },
          { a: 'c2', b: 'n' },
          { a: 'n', b: 'o1', order: 2 },
          { a: 'n', b: 'o2' },
        ],
        arrows: [piAttack],
        annotations: [{ x: 150, y: 56, text: 'arenium / σ-complex', tone: 'pi' }],
      },
      practice: practice('Where does the first benzene arrow go?', [
        correct('a', 'A ring π bond attacks N of NO₂⁺', [piAttack]),
        wrong('b', 'NO₂⁺ attacks a hydrogen of benzene', [arrow('x', 400, 145, 330, 90, 250, 114, 'source')], 'Arrow Direction: Source → Sink', 'Benzene is the nucleophile. The π electrons attack nitrogen.'),
        wrong('c', 'A π bond attacks oxygen of NO₂⁺', [arrow('x', 268, 150, 360, 80, 448, 112, 'pi')], 'Regioselectivity', 'Nitrogen is the electrophilic atom of nitronium ion.'),
        wrong('d', 'HO⁻ adds to benzene first', [hydroxide], 'pH Discipline & Proton Transfer', 'This is an acidic EAS mixture. Hydroxide is not the reagent.'),
      ]),
    },
    {
      id: 'en-2',
      title: 'Deprotonation restores aromaticity',
      shortLabel: 'Re-arom',
      explanation:
        'HSO₄⁻, the conjugate base of sulfuric acid, removes the proton from the tetrahedral carbon. The C–H electrons drop back into the ring and nitrobenzene is restored as an aromatic product. H₂SO₄ is regenerated.',
      tutorHint: 'The base arrow starts on HSO₄⁻ and ends at the leftover ring H. A second arrow restores the π bond.',
      energyIndex: 5,
      callout: 'Use HSO₄⁻ or H₂O as the base. HO⁻ is not compatible with concentrated H₂SO₄.',
      octet: octet(
        [
          { name: 'ipso C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'ring C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Loss of H⁺ returns every ring carbon to an aromatic octet.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'c1', x: 230, y: 114, el: 'CH' },
          { id: 'c2', x: 284, y: 145, el: 'C', highlight: 'pi' },
          { id: 'c3', x: 284, y: 207, el: 'CH' },
          { id: 'c4', x: 230, y: 238, el: 'CH' },
          { id: 'c5', x: 176, y: 207, el: 'CH' },
          { id: 'c6', x: 176, y: 145, el: 'CH', charge: '+' },
          { id: 'h2', x: 330, y: 145, el: 'H', highlight: 'source' },
          { id: 'n', x: 400, y: 145, el: 'N', charge: '+' },
          { id: 'o1', x: 448, y: 112, el: 'O', lp: 2 },
          { id: 'o2', x: 448, y: 178, el: 'O', lp: 2, charge: '−' },
          { id: 'base', x: 540, y: 230, el: 'HSO₄', lp: 3, charge: '−', highlight: 'source' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4', order: 2 },
          { a: 'c4', b: 'c5' },
          { a: 'c5', b: 'c6', order: 2 },
          { a: 'c6', b: 'c1' },
          { a: 'c2', b: 'h2' },
          { a: 'c2', b: 'n' },
          { a: 'n', b: 'o1', order: 2 },
          { a: 'n', b: 'o2' },
        ],
        arrows: [deprotBase, restorePi],
      },
      practice: practice('How is aromaticity restored?', [
        correct('a', 'HSO₄⁻ removes H from the tetrahedral carbon', [deprotBase, restorePi]),
        wrong('b', 'HO⁻ removes the leftover proton', [hydroxide, restorePi], 'pH Discipline & Proton Transfer', 'The mixture is strongly acidic. The available base is HSO₄⁻, not hydroxide.'),
        wrong('c', 'The arenium ion loses NO₂⁺ and returns to benzene', [arrow('x', 360, 145, 330, 90, 284, 145, 'lg')], 'Octet Rule & Formal Charge', 'Nitration is effectively irreversible under these conditions. The productive path is deprotonation.'),
        wrong('d', 'A hydride leaves the ring', [arrow('x', 330, 145, 380, 200, 430, 230, 'lg')], 'Arrow Direction: Source → Sink', 'The leaving group is H⁺, not H⁻. The C–H electrons stay in the ring.'),
      ]),
    },
    {
      id: 'en-3',
      title: 'Product: nitrobenzene',
      shortLabel: 'Product',
      explanation:
        'Nitrobenzene is aromatic again. The nitro group is strongly deactivating and meta-directing for any later EAS reaction.',
      tutorHint: 'Confirm that the ring is aromatic and that nitrogen, not oxygen, is attached to carbon.',
      energyIndex: 6,
      octet: octet(
        [
          { name: 'ipso C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'NO₂ N', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Nitrobenzene keeps the usual nitro resonance: N is + and one O is −.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          ...ringAtoms('c', 250, 176, 62, ['CH', 'C', 'CH', 'CH', 'CH', 'CH']),
          { id: 'n', x: 360, y: 176, el: 'N', charge: '+' },
          { id: 'o1', x: 412, y: 140, el: 'O', lp: 2 },
          { id: 'o2', x: 412, y: 212, el: 'O', lp: 2, charge: '−' },
        ],
        bonds: [
          ...ringBonds('c', 6, [2, 1]),
          { a: 'c2', b: 'n' },
          { a: 'n', b: 'o1', order: 2 },
          { a: 'n', b: 'o2' },
        ],
        annotations: [{ x: 200, y: 56, text: 'nitrobenzene', tone: 'ink' }],
      },
      practice: practice('What is true of the nitrobenzene product?', [
        correct('a', 'The ring is aromatic and NO₂ is attached through nitrogen', []),
        wrong('b', 'The ring is still a non-aromatic arenium ion', [], 'Octet Rule & Formal Charge', 'Deprotonation restored aromaticity.'),
        wrong('c', 'The product is aniline after this step', [], 'Regioselectivity', 'Nitration installs NO₂. Reduction would be a later, separate reaction.'),
        wrong('d', 'HO⁻ must neutralize the ring before isolation', [], 'pH Discipline & Proton Transfer', 'The organic product is already nitrobenzene. Workup is not a hydroxide mechanism step.'),
      ]),
    },
  ],
}
