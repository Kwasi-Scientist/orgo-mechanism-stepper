import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const protonate = arrow('ac-p', 250, 150, 310, 100, 368, 140, 'pi')
const hydronium = arrow('ac-h', 400, 140, 440, 100, 478, 140, 'lg')
const meohAtk = arrow('ac-n', 168, 220, 230, 250, 292, 200, 'source')
const waterLeave = arrow('ac-w', 340, 200, 390, 250, 430, 200, 'lg')
const secondMeoh = arrow('ac-2', 168, 220, 240, 250, 310, 200, 'source')
const hydroxide = arrow('ac-oh', 560, 250, 450, 250, 340, 200, 'source')

export const acetal: Mechanism = {
  id: 'acetal',
  family: 'Acetal',
  title: 'Acetal formation: benzaldehyde + 2 CH₃OH',
  subtitle: 'Acid-catalyzed hemiacetal, oxocarbenium ion, then dimethyl acetal',
  conditions: 'CH₃OH, catalytic H₂SO₄ or dry HCl; remove water',
  rateLaw: 'acid-catalyzed addition–elimination–addition',
  solventNote: 'Excess methanol and removal of water push the equilibrium toward the acetal.',
  phDiscipline: 'Acid-only: every proton transfer uses HA, H₃O⁺, A⁻, or ROH. Never draw HO⁻ in acetal formation.',
  energy: [
    { label: 'aldehyde', energy: 18, kind: 'reactant' },
    { label: 'prot. TS', energy: 46, kind: 'ts' },
    { label: 'C=OH+', energy: 32, kind: 'intermediate' },
    { label: 'add TS', energy: 58, kind: 'ts' },
    { label: 'hemiacetal', energy: 28, kind: 'intermediate' },
    { label: 'oxo TS', energy: 70, kind: 'ts' },
    { label: 'oxocarbenium', energy: 50, kind: 'intermediate' },
    { label: 'acetal', energy: 12, kind: 'product' },
  ],
  steps: [
    {
      id: 'ac-0',
      title: 'Protonate the carbonyl',
      shortLabel: 'Protonate',
      explanation:
        'Acid protonates the carbonyl oxygen of benzaldehyde. The protonated carbonyl is a stronger electrophile, so methanol can add. This is an acid-catalyzed mechanism from the first arrow.',
      tutorHint: 'The carbonyl π bond takes H from H₃O⁺. Do not start with methoxide.',
      energyIndex: 1,
      callout: 'pH discipline: the catalyst is acid. HO⁻ would deprotonate methanol and is the wrong medium for acetal formation.',
      octet: octet(
        [
          { name: 'carbonyl O', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₃O⁺', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Protonation places + on oxygen and makes the carbonyl carbon more electrophilic.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'ph', x: 170, y: 176, el: 'Ph' },
          { id: 'c', x: 250, y: 176, el: 'C', highlight: 'pi' },
          { id: 'h', x: 250, y: 236, el: 'H' },
          { id: 'o', x: 310, y: 140, el: 'O', lp: 2, highlight: 'pi' },
          { id: 'hh', x: 400, y: 140, el: 'H', highlight: 'source' },
          { id: 'oh', x: 460, y: 140, el: 'O', lp: 1, charge: '+' },
          { id: 'hA', x: 500, y: 112, el: 'H' },
          { id: 'hB', x: 500, y: 168, el: 'H' },
        ],
        bonds: [
          { a: 'ph', b: 'c' },
          { a: 'c', b: 'h' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'hh', b: 'oh' },
          { a: 'oh', b: 'hA' },
          { a: 'oh', b: 'hB' },
        ],
        arrows: [protonate, hydronium],
        annotations: [{ x: 160, y: 56, text: 'acid catalyst first', tone: 'lg' }],
      },
      practice: practice('Which arrow starts acetal formation?', [
        correct('a', 'Carbonyl π bond takes H from H₃O⁺', [protonate, hydronium]),
        wrong('b', 'HO⁻ deprotonates methanol to make CH₃O⁻', [hydroxide], 'pH Discipline & Proton Transfer', 'Acetal formation is acid-catalyzed. Hydroxide is incompatible with the required protonated intermediates.'),
        wrong('c', 'Neutral methanol attacks before protonation', [meohAtk], 'Arrow Direction: Source → Sink', 'Aldehydes can add alcohols slowly, but this stepper follows the acid-catalyzed path that protonates first.'),
        wrong('d', 'The acid removes the aldehyde hydrogen', [arrow('x', 250, 236, 300, 280, 360, 250, 'lg')], 'Regioselectivity', 'The aldehyde C–H is not the first site of acid catalysis. The carbonyl oxygen is protonated.'),
      ]),
    },
    {
      id: 'ac-1',
      title: 'Methanol adds to the protonated carbonyl',
      shortLabel: 'Hemiacetal',
      explanation:
        'Methanol’s oxygen lone pair attacks the protonated carbonyl carbon. After proton transfer, the first tetrahedral product is the hemiacetal.',
      tutorHint: 'The nucleophile arrow starts on methanol oxygen and ends at the carbonyl carbon.',
      energyIndex: 3,
      octet: octet(
        [
          { name: 'carbonyl C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'MeOH O', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Addition gives a protonated hemiacetal. A later proton transfer neutralizes that oxygen.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'ph', x: 170, y: 176, el: 'Ph' },
          { id: 'c', x: 250, y: 176, el: 'C', charge: 'δ+', highlight: 'pi' },
          { id: 'h', x: 250, y: 236, el: 'H' },
          { id: 'o', x: 310, y: 140, el: 'OH', lp: 2, charge: '+' },
          { id: 'mo', x: 150, y: 250, el: 'O', lp: 2, highlight: 'source' },
          { id: 'mh', x: 110, y: 280, el: 'H' },
          { id: 'mm', x: 150, y: 300, el: 'CH₃' },
        ],
        bonds: [
          { a: 'ph', b: 'c' },
          { a: 'c', b: 'h' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'mo', b: 'mh' },
          { a: 'mo', b: 'mm' },
        ],
        arrows: [meohAtk],
      },
      practice: practice('How does the hemiacetal form?', [
        correct('a', 'Methanol attacks the protonated carbonyl carbon', [meohAtk]),
        wrong('b', 'Methoxide attacks a neutral carbonyl in base', [hydroxide], 'pH Discipline & Proton Transfer', 'Base-promoted hemiacetal formation is a different condition set. This stepper is acid-catalyzed.'),
        wrong('c', 'Methanol attacks oxygen of the carbonyl', [arrow('x', 150, 250, 230, 180, 310, 140, 'source')], 'Arrow Direction: Source → Sink', 'The electrophilic atom is the carbonyl carbon.'),
        wrong('d', 'Water leaves before methanol adds', [waterLeave], 'Octet Rule & Formal Charge', 'The aldehyde has no leaving group yet. Addition comes before the later elimination of water.'),
      ]),
    },
    {
      id: 'ac-2',
      title: 'Proton transfer, then water leaves: oxocarbenium ion',
      shortLabel: 'Oxocarbenium',
      explanation:
        'The hemiacetal OH is protonated by acid, turning it into a good leaving group. Water leaves and the methoxy lone pair stabilizes the resulting oxocarbenium ion. Every proton transfer stays in acid: H₃O⁺ protonates, and a weak base such as methanol or water deprotonates.',
      tutorHint: 'Never draw HO⁻ removing a proton from the protonated hemiacetal.',
      energyIndex: 5,
      rds: true,
      callout: 'If a mechanism shows HO⁻ taking H⁺ off a cationic acetal intermediate, that arrow fails pH discipline.',
      octet: octet(
        [
          { name: 'oxocarbenium C', fc: '+1', electrons: '6', status: 'short' },
          { name: 'OMe O', fc: '+1 / 0', electrons: '8', status: 'ok' },
        ],
        'The oxocarbenium ion is resonance-stabilized by the methoxy lone pair.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'ph', x: 170, y: 176, el: 'Ph' },
          { id: 'c', x: 250, y: 176, el: 'C', highlight: 'pi' },
          { id: 'h', x: 250, y: 236, el: 'H' },
          { id: 'o', x: 310, y: 140, el: 'OH₂', lp: 1, charge: '+', highlight: 'lg' },
          { id: 'mo', x: 250, y: 116, el: 'OCH₃', lp: 2, highlight: 'source' },
          { id: 'base', x: 430, y: 250, el: 'CH₃OH', lp: 2, highlight: 'source' },
        ],
        bonds: [
          { a: 'ph', b: 'c' },
          { a: 'c', b: 'h' },
          { a: 'c', b: 'o' },
          { a: 'c', b: 'mo' },
        ],
        arrows: [waterLeave, arrow('ac-ox', 250, 130, 250, 90, 250, 150, 'pi')],
        annotations: [{ x: 160, y: 56, text: 'oxocarbenium after water leaves', tone: 'pi' }],
      },
      practice: practice('How does the oxocarbenium ion form?', [
        correct('a', 'Acid protonates OH, then water leaves', [waterLeave]),
        wrong('b', 'HO⁻ pulls off the hemiacetal proton', [hydroxide], 'pH Discipline & Proton Transfer', 'HO⁻ is a strong base and is not present in the acidic acetal mixture.'),
        wrong('c', 'Methoxide leaves instead of water', [arrow('x', 250, 130, 200, 80, 160, 120, 'lg')], 'Regioselectivity', 'After the correct proton transfer, water is the leaving group. The methoxy group stays.'),
        wrong('d', 'The aldehyde reforms by losing methanol with no protonation', [arrow('x', 250, 176, 200, 120, 170, 176, 'lg')], 'Octet Rule & Formal Charge', 'OH⁻ is a poor leaving group. Acid must protonate it first.'),
      ]),
    },
    {
      id: 'ac-3',
      title: 'Second methanol adds, then deprotonation gives the acetal',
      shortLabel: 'Acetal',
      explanation:
        'A second methanol attacks the oxocarbenium carbon. Methanol or water then removes the leftover proton from that oxygen. The product is benzaldehyde dimethyl acetal. Acid is regenerated.',
      tutorHint: 'The last deprotonation uses a weak base already present in the acidic solvent, not HO⁻.',
      energyIndex: 7,
      callout: 'Acid-only finish: CH₃OH or H₂O removes H⁺. HO⁻ would be a pH-discipline error.',
      octet: octet(
        [
          { name: 'acetal C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'both OMe', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The dimethyl acetal is neutral. The carbonyl has been replaced by two OCH₃ groups.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'ph', x: 170, y: 176, el: 'Ph' },
          { id: 'c', x: 250, y: 176, el: 'C', charge: '+', highlight: 'pi' },
          { id: 'h', x: 250, y: 236, el: 'H' },
          { id: 'mo', x: 310, y: 140, el: 'OCH₃', lp: 2 },
          { id: 'm2', x: 150, y: 250, el: 'O', lp: 2, highlight: 'source' },
          { id: 'mh', x: 110, y: 280, el: 'H' },
          { id: 'mm', x: 150, y: 300, el: 'CH₃' },
        ],
        bonds: [
          { a: 'ph', b: 'c' },
          { a: 'c', b: 'h' },
          { a: 'c', b: 'mo', order: 2 },
          { a: 'm2', b: 'mh' },
          { a: 'm2', b: 'mm' },
        ],
        arrows: [secondMeoh],
        annotations: [{ x: 160, y: 56, text: 'then deprotonate to the acetal', tone: 'source' }],
      },
      practice: practice('How is the acetal completed?', [
        correct('a', 'Second MeOH attacks, then a weak base removes H⁺', [secondMeoh]),
        wrong('b', 'HO⁻ deprotonates the cationic intermediate', [hydroxide], 'pH Discipline & Proton Transfer', 'The medium is acidic. Use methanol or water, not hydroxide.'),
        wrong('c', 'The hemiacetal is the final product', [], 'Regioselectivity', 'With excess alcohol and acid, the hemiacetal continues to the acetal.'),
        wrong('d', 'Water adds back to remake the aldehyde immediately', [arrow('x', 430, 220, 340, 200, 250, 176, 'source')], 'pH Discipline & Proton Transfer', 'Removing water drives acetal formation. Hydrolysis is the reverse reaction under aqueous acid.'),
      ]),
    },
  ],
}
