import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const amineAtk = arrow('na-n', 168, 220, 230, 250, 292, 200, 'source')
const carbonylPi = arrow('na-p', 318, 148, 360, 108, 392, 148, 'pi')
const collapse = arrow('na-c', 360, 150, 330, 110, 300, 160, 'pi')
const chlorideLeave = arrow('na-l', 340, 220, 390, 260, 430, 220, 'lg')
const deprot = arrow('na-d', 500, 220, 450, 260, 390, 220, 'source')
const sn2Wrong = arrow('na-s', 168, 220, 230, 180, 292, 176, 'source')

export const nas: Mechanism = {
  id: 'nas-acyl',
  family: 'NAS',
  title: 'Nucleophilic acyl substitution: acetyl chloride + CH₃NH₂',
  subtitle: 'Addition to a tetrahedral intermediate, Cl⁻ expulsion, then deprotonation',
  conditions: 'CH₃NH₂, often two equivalents or added base',
  rateLaw: 'addition–elimination at the acyl carbon',
  solventNote: 'Acid chlorides are the most reactive common carboxylic acid derivatives.',
  energy: [
    { label: 'AcCl', energy: 22, kind: 'reactant' },
    { label: 'add TS', energy: 68, kind: 'ts' },
    { label: 'tetrahedral', energy: 40, kind: 'intermediate' },
    { label: 'elim. TS', energy: 58, kind: 'ts' },
    { label: 'amide', energy: 8, kind: 'product' },
  ],
  steps: [
    {
      id: 'na-0',
      title: 'Methylamine attacks acetyl chloride',
      shortLabel: 'Add',
      explanation:
        'The nitrogen lone pair attacks the acyl carbon, and the carbonyl π bond breaks onto oxygen. The first intermediate is a tetrahedral zwitterion with O⁻ and NH₂CH₃⁺.',
      tutorHint: 'This is addition–elimination, not SN2 at the carbonyl carbon.',
      energyIndex: 1,
      octet: octet(
        [
          { name: 'amine N', fc: '0', electrons: '8', status: 'ok' },
          { name: 'acyl C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The acid chloride carbonyl is strongly electrophilic because Cl and O both withdraw density.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'n', x: 150, y: 220, el: 'N', lp: 1, highlight: 'source' },
          { id: 'nh1', x: 110, y: 250, el: 'H' },
          { id: 'nh2', x: 150, y: 280, el: 'H' },
          { id: 'nm', x: 110, y: 190, el: 'CH₃' },
          { id: 'me', x: 250, y: 176, el: 'CH₃' },
          { id: 'c', x: 320, y: 176, el: 'C', highlight: 'pi' },
          { id: 'o', x: 380, y: 140, el: 'O', lp: 2 },
          { id: 'cl', x: 380, y: 220, el: 'Cl', lp: 3, highlight: 'lg' },
        ],
        bonds: [
          { a: 'n', b: 'nh1' },
          { a: 'n', b: 'nh2' },
          { a: 'n', b: 'nm' },
          { a: 'me', b: 'c' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'cl' },
        ],
        arrows: [amineAtk, carbonylPi],
        annotations: [{ x: 140, y: 56, text: 'addition to the acyl carbon', tone: 'source' }],
      },
      practice: practice('Which arrow starts NAS of acetyl chloride?', [
        correct('a', 'Nitrogen attacks the acyl carbon as the π bond breaks onto O', [amineAtk, carbonylPi]),
        wrong('b', 'Methylamine does SN2 on the carbonyl carbon and Cl leaves at once', [sn2Wrong], 'Stereochemistry & Geometry', 'Acyl substitution is addition–elimination through a tetrahedral intermediate, not backside SN2.'),
        wrong('c', 'Chloride leaves before the amine adds', [chlorideLeave], 'Octet Rule & Formal Charge', 'An acylium ion can appear in some Friedel–Crafts paths, but the usual amine + acid chloride mechanism adds first.'),
        wrong('d', 'The carbonyl oxygen attacks nitrogen', [arrow('x', 380, 140, 260, 90, 150, 220, 'source')], 'Arrow Direction: Source → Sink', 'Nitrogen is the nucleophile. The acyl carbon is the electrophile.'),
      ]),
    },
    {
      id: 'na-1',
      title: 'Tetrahedral intermediate',
      shortLabel: 'Tetrahedral',
      explanation:
        'The tetrahedral intermediate has a single C–O⁻ bond, a C–Cl bond, and a C–N bond. The carbonyl has not yet reformed. Chloride is still attached and is about to leave.',
      tutorHint: 'Count four attachments on the former carbonyl carbon.',
      energyIndex: 2,
      octet: octet(
        [
          { name: 'tetrahedral C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'O', fc: '−1', electrons: '8', status: 'ok' },
          { name: 'N', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'The zwitterionic tetrahedral intermediate is the hallmark of acyl substitution.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 250, y: 176, el: 'CH₃' },
          { id: 'c', x: 320, y: 176, el: 'C' },
          { id: 'o', x: 380, y: 140, el: 'O', lp: 3, charge: '−', highlight: 'source' },
          { id: 'cl', x: 380, y: 220, el: 'Cl', lp: 3, highlight: 'lg' },
          { id: 'n', x: 260, y: 230, el: 'NH₂', lp: 0, charge: '+' },
          { id: 'nm', x: 200, y: 260, el: 'CH₃' },
        ],
        bonds: [
          { a: 'me', b: 'c' },
          { a: 'c', b: 'o' },
          { a: 'c', b: 'cl' },
          { a: 'c', b: 'n' },
          { a: 'n', b: 'nm' },
        ],
        annotations: [{ x: 220, y: 56, text: 'tetrahedral intermediate', tone: 'ink' }],
      },
      practice: practice('What happens next from the tetrahedral intermediate?', [
        correct('a', 'The carbonyl reforms and Cl⁻ leaves', [collapse, chlorideLeave]),
        wrong('b', 'The amine leaves and acetyl chloride reforms as the productive finish', [arrow('x', 260, 230, 290, 200, 320, 176, 'lg')], 'Regioselectivity', 'Chloride is a much better leaving group than the amine. The amide is the product.'),
        wrong('c', 'HO⁻ must add before chloride can leave', [arrow('x', 500, 250, 430, 220, 380, 220, 'source')], 'pH Discipline & Proton Transfer', 'Chloride leaves when the carbonyl reforms. Hydroxide is not required for this step.'),
        wrong('d', 'The intermediate is already the amide', [], 'Octet Rule & Formal Charge', 'The amide carbonyl appears only after chloride is expelled.'),
      ]),
    },
    {
      id: 'na-2',
      title: 'Collapse expels chloride',
      shortLabel: 'Expel Cl⁻',
      explanation:
        'A lone pair on oxygen reforms the carbonyl π bond, and the C–Cl bond breaks. Chloride leaves, and the nitrogen remains attached. The immediate product is a protonated amide.',
      tutorHint: 'Two arrows: O⁻ lone pair to reform C=O, and C–Cl bond onto Cl.',
      energyIndex: 3,
      rds: false,
      octet: octet(
        [
          { name: 'amide C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Cl⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'Chloride is the leaving group. The C–N bond stays.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 250, y: 176, el: 'CH₃' },
          { id: 'c', x: 320, y: 176, el: 'C', highlight: 'pi' },
          { id: 'o', x: 380, y: 140, el: 'O', lp: 3, charge: '−', highlight: 'source' },
          { id: 'cl', x: 380, y: 220, el: 'Cl', lp: 3, highlight: 'lg' },
          { id: 'n', x: 260, y: 230, el: 'NH₂', charge: '+' },
          { id: 'nm', x: 200, y: 260, el: 'CH₃' },
        ],
        bonds: [
          { a: 'me', b: 'c' },
          { a: 'c', b: 'o' },
          { a: 'c', b: 'cl' },
          { a: 'c', b: 'n' },
          { a: 'n', b: 'nm' },
        ],
        arrows: [collapse, chlorideLeave],
      },
      practice: practice('Which leaving group departs?', [
        correct('a', 'Cl⁻ leaves as the carbonyl reforms', [collapse, chlorideLeave]),
        wrong('b', 'The methyl group leaves', [arrow('x', 250, 176, 200, 120, 160, 160, 'lg')], 'Regioselectivity', 'The acyl methyl is not a leaving group. Chloride leaves.'),
        wrong('c', 'Oxide leaves and an iminium ion forms', [arrow('x', 380, 140, 430, 90, 470, 140, 'lg')], 'Octet Rule & Formal Charge', 'Oxygen stays and becomes the amide carbonyl.'),
        wrong('d', 'The reaction stops at the tetrahedral intermediate', [], 'Octet Rule & Formal Charge', 'Acid chlorides collapse readily because Cl⁻ is an excellent leaving group.'),
      ]),
    },
    {
      id: 'na-3',
      title: 'Deprotonation gives N-methylacetamide',
      shortLabel: 'Amide',
      explanation:
        'A second equivalent of methylamine removes the proton from nitrogen. The products are N-methylacetamide and methylammonium chloride.',
      tutorHint: 'The second amine is a base, not a second nucleophilic addition.',
      energyIndex: 4,
      octet: octet(
        [
          { name: 'amide N', fc: '0', electrons: '8', status: 'ok' },
          { name: 'amide C=O', fc: '0', electrons: '8', status: 'ok' },
        ],
        'N-Methylacetamide is neutral. The C–N bond has partial double-bond character, but the drawing shows the usual amide.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 250, y: 176, el: 'CH₃' },
          { id: 'c', x: 320, y: 176, el: 'C' },
          { id: 'o', x: 380, y: 140, el: 'O', lp: 2 },
          { id: 'n', x: 380, y: 220, el: 'NH', lp: 1, charge: '+', highlight: 'lg' },
          { id: 'nh', x: 430, y: 250, el: 'H', highlight: 'source' },
          { id: 'nm', x: 380, y: 280, el: 'CH₃' },
          { id: 'base', x: 520, y: 220, el: 'CH₃NH₂', lp: 1, highlight: 'source' },
        ],
        bonds: [
          { a: 'me', b: 'c' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'n' },
          { a: 'n', b: 'nh' },
          { a: 'n', b: 'nm' },
        ],
        arrows: [deprot],
        annotations: [{ x: 220, y: 56, text: 'N-methylacetamide', tone: 'ink' }],
      },
      practice: practice('How is the neutral amide obtained?', [
        correct('a', 'A second CH₃NH₂ removes H⁺ from nitrogen', [deprot]),
        wrong('b', 'Chloride adds back to the amide', [arrow('x', 500, 140, 430, 160, 380, 176, 'source')], 'Arrow Direction: Source → Sink', 'Amides are much less reactive than acid chlorides. Chloride does not reverse this step under the reaction conditions.'),
        wrong('c', 'The protonated amide is the isolated product', [], 'Octet Rule & Formal Charge', 'Deprotonation gives neutral N-methylacetamide.'),
        wrong('d', 'The product is an imine', [], 'Regioselectivity', 'Acyl substitution of an acid chloride with a 1° amine gives an amide, not an imine.'),
      ]),
    },
  ],
}
