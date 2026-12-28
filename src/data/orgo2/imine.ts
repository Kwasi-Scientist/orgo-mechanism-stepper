import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const amineAtk = arrow('im-n', 168, 220, 230, 250, 292, 200, 'source')
const carbonylPi = arrow('im-p', 318, 148, 360, 108, 392, 148, 'pi')
const waterLeave = arrow('im-w', 340, 200, 390, 250, 430, 200, 'lg')
const deprotN = arrow('im-d', 500, 220, 450, 260, 390, 220, 'source')
const tooMuchAcid = arrow('im-a', 168, 220, 210, 160, 250, 140, 'source')
const hydroxide = arrow('im-oh', 560, 250, 450, 250, 340, 200, 'source')

export const imine: Mechanism = {
  id: 'imine',
  family: 'Imine',
  title: 'Imine formation: cyclohexanone + CH₃NH₂',
  subtitle: 'Mild-acid carbinolamine, then iminium ion, then imine',
  conditions: 'CH₃NH₂, mild acid, typically pH 4–5',
  rateLaw: 'addition to the carbinolamine, then acid-assisted dehydration',
  solventNote: 'Mild acid speeds dehydration. Strong acid protonates the amine and stops the addition.',
  phDiscipline: 'Mild acid only. Do not use HO⁻, and do not flood the mixture with strong acid that locks CH₃NH₂ as CH₃NH₃⁺.',
  energy: [
    { label: 'ketone', energy: 18, kind: 'reactant' },
    { label: 'add TS', energy: 64, kind: 'ts' },
    { label: 'carbinolamine', energy: 30, kind: 'intermediate' },
    { label: 'dehyd. TS', energy: 74, kind: 'ts' },
    { label: 'iminium', energy: 46, kind: 'intermediate' },
    { label: 'imine', energy: 14, kind: 'product' },
  ],
  steps: [
    {
      id: 'im-0',
      title: 'Methylamine adds to cyclohexanone',
      shortLabel: 'Add',
      explanation:
        'The nitrogen lone pair of methylamine attacks the carbonyl carbon, and the π bond breaks onto oxygen. Proton transfers then give the neutral carbinolamine. The amine must remain unprotonated enough to act as a nucleophile.',
      tutorHint: 'The first arrow starts on nitrogen, not on carbon.',
      energyIndex: 1,
      callout: 'If the solution is too acidic, CH₃NH₂ becomes CH₃NH₃⁺ and the addition stops.',
      octet: octet(
        [
          { name: 'amine N', fc: '0', electrons: '8', status: 'ok' },
          { name: 'carbonyl C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Addition makes a tetrahedral carbinolamine after proton transfer.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'n', x: 150, y: 220, el: 'N', lp: 1, highlight: 'source' },
          { id: 'nh1', x: 110, y: 250, el: 'H' },
          { id: 'nh2', x: 150, y: 280, el: 'H' },
          { id: 'nm', x: 110, y: 190, el: 'CH₃' },
          { id: 'c', x: 320, y: 176, el: 'C', highlight: 'pi' },
          { id: 'o', x: 380, y: 140, el: 'O', lp: 2 },
          { id: 'r1', x: 270, y: 128, el: 'CH₂' },
          { id: 'r2', x: 270, y: 224, el: 'CH₂' },
        ],
        bonds: [
          { a: 'n', b: 'nh1' },
          { a: 'n', b: 'nh2' },
          { a: 'n', b: 'nm' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'r1' },
          { a: 'c', b: 'r2' },
        ],
        arrows: [amineAtk, carbonylPi],
        annotations: [{ x: 140, y: 56, text: 'mild-acid imine formation', tone: 'source' }],
      },
      practice: practice('Which arrow starts imine formation?', [
        correct('a', 'Nitrogen lone pair attacks the carbonyl carbon', [amineAtk, carbonylPi]),
        wrong('b', 'Strong acid protonates the amine first as the productive step', [tooMuchAcid], 'pH Discipline & Proton Transfer', 'A protonated amine is no longer nucleophilic. Imine formation needs mild, not concentrated, acid.'),
        wrong('c', 'HO⁻ deprotonates the ketone first', [hydroxide], 'pH Discipline & Proton Transfer', 'This is not an aldol reaction. The nucleophile is methylamine.'),
        wrong('d', 'The carbonyl oxygen attacks nitrogen', [arrow('x', 380, 140, 260, 90, 150, 220, 'source')], 'Arrow Direction: Source → Sink', 'Nitrogen is the nucleophile. The carbonyl carbon is the electrophile.'),
      ]),
    },
    {
      id: 'im-1',
      title: 'Carbinolamine: tetrahedral intermediate',
      shortLabel: 'Carbinol',
      explanation:
        'The carbinolamine has both OH and NHCH₃ on the former carbonyl carbon. It is the analog of a hemiacetal. Mild acid will protonate the OH so water can leave.',
      tutorHint: 'Find both heteroatoms on the same carbon: OH and NHCH₃.',
      energyIndex: 2,
      octet: octet(
        [
          { name: 'carbinol C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'N', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The carbinolamine is neutral and ready for acid-assisted dehydration.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'c', x: 300, y: 176, el: 'C' },
          { id: 'o', x: 360, y: 140, el: 'OH', lp: 2, highlight: 'lg' },
          { id: 'n', x: 240, y: 176, el: 'NH', lp: 1 },
          { id: 'nm', x: 180, y: 176, el: 'CH₃' },
          { id: 'r1', x: 300, y: 116, el: 'CH₂' },
          { id: 'r2', x: 300, y: 236, el: 'CH₂' },
        ],
        bonds: [
          { a: 'c', b: 'o' },
          { a: 'c', b: 'n' },
          { a: 'n', b: 'nm' },
          { a: 'c', b: 'r1' },
          { a: 'c', b: 'r2' },
        ],
        annotations: [{ x: 220, y: 56, text: 'carbinolamine', tone: 'ink' }],
      },
      practice: practice('What is the carbinolamine?', [
        correct('a', 'The tetrahedral intermediate with OH and NHCH₃ on the same carbon', []),
        wrong('b', 'The iminium ion itself', [], 'Octet Rule & Formal Charge', 'The iminium ion appears after water leaves.'),
        wrong('c', 'An enamine with a C=C bond already formed', [], 'Regioselectivity', 'A 1° amine gives an imine. Enamines come from 2° amines.'),
        wrong('d', 'A base-catalyzed aldol adduct', [], 'pH Discipline & Proton Transfer', 'No enolate is required for imine formation.'),
      ]),
    },
    {
      id: 'im-2',
      title: 'Protonate OH, lose water, form the iminium ion',
      shortLabel: 'Iminium',
      explanation:
        'Mild acid protonates the carbinolamine OH. Water leaves, and the nitrogen lone pair forms the C=N π bond of the iminium ion. The nitrogen now carries a positive charge.',
      tutorHint: 'OH must be protonated before it can leave as water.',
      energyIndex: 3,
      rds: true,
      callout: 'Use H₃O⁺ or HA to protonate OH. HO⁻ cannot create a leaving group here.',
      octet: octet(
        [
          { name: 'iminium C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'iminium N', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'The iminium ion is the nitrogen analog of an oxocarbenium ion.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'c', x: 300, y: 176, el: 'C', highlight: 'pi' },
          { id: 'o', x: 360, y: 140, el: 'OH₂', lp: 1, charge: '+', highlight: 'lg' },
          { id: 'n', x: 240, y: 176, el: 'NH', lp: 1, highlight: 'source' },
          { id: 'nm', x: 180, y: 176, el: 'CH₃' },
          { id: 'r1', x: 300, y: 116, el: 'CH₂' },
          { id: 'r2', x: 300, y: 236, el: 'CH₂' },
        ],
        bonds: [
          { a: 'c', b: 'o' },
          { a: 'c', b: 'n' },
          { a: 'n', b: 'nm' },
          { a: 'c', b: 'r1' },
          { a: 'c', b: 'r2' },
        ],
        arrows: [waterLeave, arrow('im-pi', 250, 160, 270, 120, 290, 160, 'pi')],
      },
      practice: practice('How does the iminium ion form?', [
        correct('a', 'Protonated OH leaves as water while N forms C=N', [waterLeave]),
        wrong('b', 'HO⁻ ejects OH⁻ from the carbinolamine', [hydroxide], 'pH Discipline & Proton Transfer', 'OH⁻ is a poor leaving group, and hydroxide is the wrong pH for this dehydration.'),
        wrong('c', 'The amine leaves and the ketone reforms as the productive path', [arrow('x', 240, 176, 270, 120, 300, 176, 'lg')], 'Arrow Direction: Source → Sink', 'Amine loss would reverse the addition. Dehydration expels water.'),
        wrong('d', 'Strong base removes the N–H first', [deprotN], 'pH Discipline & Proton Transfer', 'The productive dehydration is acid-assisted loss of water.'),
      ]),
    },
    {
      id: 'im-3',
      title: 'Deprotonation gives the imine',
      shortLabel: 'Imine',
      explanation:
        'A weak base such as water or another molecule of methylamine removes the proton from nitrogen. The product is the N-methyl imine of cyclohexanone.',
      tutorHint: 'The last step is deprotonation of the iminium ion, not another addition.',
      energyIndex: 5,
      octet: octet(
        [
          { name: 'imine C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'imine N', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The imine is neutral. Nitrogen has one lone pair.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'c', x: 300, y: 176, el: 'C' },
          { id: 'n', x: 360, y: 140, el: 'N', lp: 1, charge: '+', highlight: 'lg' },
          { id: 'nh', x: 410, y: 112, el: 'H', highlight: 'source' },
          { id: 'nm', x: 410, y: 176, el: 'CH₃' },
          { id: 'r1', x: 250, y: 128, el: 'CH₂' },
          { id: 'r2', x: 250, y: 224, el: 'CH₂' },
          { id: 'base', x: 500, y: 220, el: 'H₂O', lp: 2, highlight: 'source' },
        ],
        bonds: [
          { a: 'c', b: 'n', order: 2 },
          { a: 'n', b: 'nh' },
          { a: 'n', b: 'nm' },
          { a: 'c', b: 'r1' },
          { a: 'c', b: 'r2' },
        ],
        arrows: [deprotN],
        annotations: [{ x: 220, y: 56, text: 'iminium → imine', tone: 'source' }],
      },
      practice: practice('How is the neutral imine obtained?', [
        correct('a', 'Water or amine removes H⁺ from the iminium ion', [deprotN]),
        wrong('b', 'HO⁻ is required to finish the mild-acid reaction', [hydroxide], 'pH Discipline & Proton Transfer', 'A strong base is unnecessary and would fight the acid needed for dehydration.'),
        wrong('c', 'The iminium ion is the isolated product', [], 'Octet Rule & Formal Charge', 'Deprotonation gives the neutral imine.'),
        wrong('d', 'A second amine adds to make a diamine as the usual product', [amineAtk], 'Regioselectivity', 'With a 1° amine the usual product is the imine, not a stable diamine.'),
      ]),
    },
  ],
}
