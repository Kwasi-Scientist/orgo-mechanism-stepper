import type { Mechanism } from '../chem/types'
import { arrow, correct, octet, practice, wrong } from './helpers'

const backside = arrow('sn2-back', 168, 168, 214, 118, 268, 168, 'source')
const leave = arrow('sn2-leave', 332, 168, 378, 118, 424, 168, 'lg')
const front = arrow('sn2-front', 430, 96, 390, 70, 348, 128, 'source')
const reverse = arrow('sn2-rev', 292, 168, 240, 118, 188, 168, 'source')
const brFirst = arrow('sn2-brfirst', 332, 168, 370, 210, 424, 188, 'lg')

export const sn2: Mechanism = {
  id: 'sn2',
  family: 'SN2',
  title: 'SN2: backside attack and Walden inversion',
  subtitle: '(R)-2-bromobutane + CN⁻ in DMSO → (S)-2-cyanobutane',
  conditions: 'CN⁻, DMSO, polar aprotic',
  rateLaw: 'rate = k[R–Br][CN⁻]',
  solventNote: 'DMSO does not hydrogen-bond to CN⁻, so the nucleophile stays reactive.',
  energy: [
    { label: 'R+Nu', energy: 18, kind: 'reactant' },
    { label: 'TS', energy: 86, kind: 'ts' },
    { label: 'P', energy: 10, kind: 'product' },
  ],
  steps: [
    {
      id: 'sn2-0',
      title: 'Reactants: chiral 2° bromide and cyanide',
      shortLabel: 'Start',
      explanation:
        '(R)-2-bromobutane has Br on a wedge. CN⁻ is a strong nucleophile with a carbon lone pair. In DMSO the ion is poorly solvated and ready to attack.',
      tutorHint: 'Find the carbon bearing Br, then find the electron-rich atom on CN⁻.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'C2', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br', fc: '0', electrons: '8', status: 'ok' },
          { name: 'CN⁻ C', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'Every atom already has a full octet. The reaction still happens because C–Br is polarized δ+ on carbon and δ− on bromine.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 248, y: 108, el: 'CH₃' },
          { id: 'c2', x: 300, y: 176, el: 'C', highlight: 'pi' },
          { id: 'h', x: 300, y: 248, el: 'H' },
          { id: 'c3', x: 248, y: 236, el: 'CH₂' },
          { id: 'c4', x: 188, y: 268, el: 'CH₃' },
          { id: 'br', x: 392, y: 176, el: 'Br', lp: 3, highlight: 'lg' },
          { id: 'cnc', x: 132, y: 176, el: 'C', lp: 1, charge: '−', highlight: 'source' },
          { id: 'cnn', x: 78, y: 176, el: 'N', lp: 1 },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h', kind: 'dash' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4' },
          { a: 'c2', b: 'br', kind: 'wedge' },
          { a: 'cnc', b: 'cnn', order: 3 },
        ],
        annotations: [
          { x: 292, y: 78, text: '(R)', tone: 'ink' },
          { x: 372, y: 148, text: 'δ−', tone: 'lg' },
          { x: 318, y: 148, text: 'δ+', tone: 'pi' },
          { x: 96, y: 214, text: 'CN⁻', tone: 'source' },
        ],
      },
      practice: practice('Which curved arrow starts this SN2 reaction?', [
        correct('a', 'CN⁻ lone pair attacks C2 from the backside', [backside]),
        wrong('b', 'CN⁻ attacks the same face as Br', [front], 'Stereochemistry & Geometry', 'SN2 attack is backside only. Front-side attack would not invert the carbon and is not the concerted path.'),
        wrong('c', 'Arrow starts on carbon and points toward CN⁻', [reverse], 'Arrow Direction: Source → Sink', 'Curved arrows start at an electron source. Carbon is the δ+ sink, so the arrow cannot leave C2 toward cyanide.'),
        wrong('d', 'Bromide leaves before cyanide arrives', [brFirst], 'Octet Rule & Formal Charge', 'If Br⁻ left first, this 2° carbon would become a carbocation. SN2 is concerted: the leaving group departs as the nucleophile bonds.'),
      ]),
    },
    {
      id: 'sn2-1',
      title: 'Backside approach: partial charges develop',
      shortLabel: 'Approach',
      explanation:
        'The CN⁻ lone pair aims at the σ* lobe opposite Br. Carbon becomes more electron-poor in the C–Br bond, and Br begins to carry more δ− character.',
      tutorHint: 'The nucleophile must approach 180° from the leaving group.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'C2', fc: 'δ+', electrons: '8', status: 'ok' },
          { name: 'Br', fc: 'δ−', electrons: '8', status: 'ok' },
          { name: 'CN⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'Partial charges are not formal charges. Carbon still has four bonds and a full octet at this moment.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 268, y: 108, el: 'CH₃' },
          { id: 'c2', x: 312, y: 176, el: 'C', charge: 'δ+', highlight: 'pi' },
          { id: 'h', x: 312, y: 248, el: 'H' },
          { id: 'c3', x: 268, y: 236, el: 'CH₂' },
          { id: 'c4', x: 208, y: 268, el: 'CH₃' },
          { id: 'br', x: 404, y: 176, el: 'Br', lp: 3, charge: 'δ−', highlight: 'lg' },
          { id: 'cnc', x: 168, y: 176, el: 'C', lp: 1, charge: '−', highlight: 'source' },
          { id: 'cnn', x: 114, y: 176, el: 'N', lp: 1 },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h', kind: 'dash' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4' },
          { a: 'c2', b: 'br', kind: 'wedge' },
          { a: 'cnc', b: 'cnn', order: 3 },
        ],
        arrows: [backside],
        annotations: [{ x: 196, y: 118, text: 'backside 180°', tone: 'source' }],
      },
      practice: practice('As CN⁻ approaches, which arrow must occur with C–CN bond formation?', [
        correct('a', 'C–Br bond electrons move onto Br', [leave]),
        wrong('b', 'A second lone pair from CN⁻ attacks Br', [arrow('x', 168, 150, 280, 80, 404, 150, 'source')], 'Arrow Direction: Source → Sink', 'Cyanide attacks the electrophilic carbon, not bromine. Bromine leaves with the C–Br bonding pair.'),
        wrong('c', 'Carbon pushes electrons onto CN⁻', [reverse], 'Arrow Direction: Source → Sink', 'The arrow direction is reversed. Electron-rich CN⁻ is the source; δ+ carbon is the sink.'),
        wrong('d', 'Hold both C–CN and C–Br as full bonds', [], 'Octet Rule & Formal Charge', 'A fifth full bond on carbon would give 10 electrons. The C–Br bond must break as C–CN forms.'),
      ]),
    },
    {
      id: 'sn2-2',
      title: 'Pentacoordinate transition state',
      shortLabel: 'TS ‡',
      explanation:
        'At the transition state, C–CN is forming and C–Br is breaking. The three remaining substituents flatten toward one plane. This is the Walden inversion geometry.',
      tutorHint: 'Count the attachments on carbon. Why can Br not stay?',
      energyIndex: 1,
      rds: true,
      callout:
        'Octet check: if Br stayed while CN bonded, C2 would have 5 bonds and 10 electrons. Br⁻ must depart in the same step.',
      octet: octet(
        [
          { name: 'C2', fc: '0', electrons: '8 in TS', status: 'watch' },
          { name: 'CN', fc: 'δ−', electrons: 'forming bond', status: 'ok' },
          { name: 'Br', fc: 'δ−', electrons: 'leaving', status: 'ok' },
        ],
        'The dashed bonds are partial. Carbon never actually holds five full bonds. Simultaneous departure of Br⁻ keeps the octet intact.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 320, y: 88, el: 'CH₃' },
          { id: 'c2', x: 320, y: 176, el: 'C', highlight: 'focus' },
          { id: 'h', x: 248, y: 248, el: 'H' },
          { id: 'c3', x: 392, y: 248, el: 'CH₂' },
          { id: 'c4', x: 456, y: 292, el: 'CH₃' },
          { id: 'br', x: 456, y: 176, el: 'Br', lp: 3, charge: 'δ−', highlight: 'lg' },
          { id: 'cnc', x: 184, y: 176, el: 'C', charge: 'δ−', highlight: 'source' },
          { id: 'cnn', x: 124, y: 176, el: 'N', lp: 1 },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4' },
          { a: 'c2', b: 'br', kind: 'partial' },
          { a: 'cnc', b: 'c2', kind: 'partial' },
          { a: 'cnc', b: 'cnn', order: 3 },
        ],
        arrows: [arrow('sn2-ts-in', 210, 176, 248, 128, 292, 176, 'source'), arrow('sn2-ts-out', 352, 176, 400, 128, 432, 176, 'lg')],
        annotations: [
          { x: 292, y: 56, text: '[TS]‡', tone: 'lg' },
          { x: 214, y: 318, text: 'trigonal bipyramidal', tone: 'muted' },
        ],
      },
      practice: practice('At the SN2 transition state, which electron flow is required?', [
        correct('a', 'Finish C–CN formation and complete Br departure', [
          arrow('sn2-ts-in', 214, 176, 250, 132, 292, 176, 'source'),
          arrow('sn2-ts-out', 348, 176, 392, 132, 428, 176, 'lg'),
        ]),
        wrong('b', 'Keep Br attached and add CN as a fifth bond', [arrow('bad', 214, 176, 250, 132, 292, 176, 'source')], 'Octet Rule & Formal Charge', 'Five full bonds would place 10 electrons on carbon. The octet rule forbids that intermediate.'),
        wrong('c', 'Push the arrow from Br toward carbon', [arrow('bad2', 428, 176, 392, 132, 348, 176, 'lg')], 'Arrow Direction: Source → Sink', 'The leaving-group arrow starts in the C–Br bond and ends on Br, not the reverse.'),
        wrong('d', 'Invert by rotating the methyl group only', [], 'Stereochemistry & Geometry', 'Inversion comes from backside attack and umbrella flip of all three remaining groups, not from spinning one substituent.'),
      ]),
    },
    {
      id: 'sn2-3',
      title: 'Product: (S)-2-cyanobutane + Br⁻',
      shortLabel: 'Product',
      explanation:
        'CN is now on the opposite side from where Br left. The CIP priority order still ranks CN above ethyl, so the inverted center is (S). Bromide is the leaving group.',
      tutorHint: 'Compare the wedge/dash pattern with the starting alkyl bromide.',
      energyIndex: 2,
      octet: octet(
        [
          { name: 'C2', fc: '0', electrons: '8', status: 'ok' },
          { name: 'CN', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'Carbon is tetrahedral again with four bonds. The negative charge now resides on bromide, which left with the bonding pair.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 352, y: 108, el: 'CH₃' },
          { id: 'c2', x: 300, y: 176, el: 'C', highlight: 'source' },
          { id: 'h', x: 300, y: 248, el: 'H' },
          { id: 'c3', x: 352, y: 236, el: 'CH₂' },
          { id: 'c4', x: 412, y: 268, el: 'CH₃' },
          { id: 'cnc', x: 208, y: 176, el: 'C', highlight: 'source' },
          { id: 'cnn', x: 154, y: 176, el: 'N', lp: 1 },
          { id: 'br', x: 520, y: 176, el: 'Br', lp: 4, charge: '−' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h', kind: 'wedge' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4' },
          { a: 'c2', b: 'cnc', kind: 'dash' },
          { a: 'cnc', b: 'cnn', order: 3 },
        ],
        annotations: [
          { x: 286, y: 78, text: '(S)', tone: 'source' },
          { x: 500, y: 214, text: 'Br⁻', tone: 'lg' },
        ],
      },
      practice: practice('The substitution is finished. Which statement matches the product drawing?', [
        correct('a', 'No further arrow: inverted (S) nitrile and Br⁻', []),
        wrong('b', 'CN⁻ should attack again from the front', [front], 'Stereochemistry & Geometry', 'The carbon is no longer a leaving-group carbon. A second attack is not part of this mechanism.'),
        wrong('c', 'Br⁻ donates a lone pair back to carbon', [arrow('rebond', 500, 176, 430, 120, 330, 176, 'lg')], 'Arrow Direction: Source → Sink', 'Bromide is a weak nucleophile here and has already left. The product is the nitrile, not the alkyl bromide.'),
        wrong('d', 'Carbon still has a δ+ that must be filled', [reverse], 'Octet Rule & Formal Charge', 'C2 already has four bonds and a full octet. There is no open valence left to fill.'),
      ]),
    },
  ],
}
