import type { Mechanism } from '../chem/types'
import { arrow, correct, octet, practice, wrong } from './helpers'

const ionize = arrow('sn1-ion', 338, 176, 384, 128, 430, 176, 'lg')
const frontAtk = arrow('sn1-front', 168, 118, 220, 96, 286, 150, 'source')
const backAtk = arrow('sn1-back', 168, 234, 220, 256, 286, 202, 'source')
const pt = arrow('sn1-pt', 392, 118, 430, 86, 478, 118, 'source')
const fromPlus = arrow('sn1-plus', 300, 176, 250, 120, 188, 150, 'source')

export const sn1: Mechanism = {
  id: 'sn1',
  family: 'SN1',
  title: 'SN1: carbocation and racemization',
  subtitle: '(R)-3-bromo-3-methylhexane + H₂O → racemic 3-methylhexan-3-ol',
  conditions: 'H₂O, polar protic, no strong base',
  rateLaw: 'rate = k[R–Br]',
  solventNote: 'Water hydrogen-bonds to Br⁻ and stabilizes the developing ions.',
  sharedNote: 'The 3° carbocation formed here is the same intermediate used by E1.',
  energy: [
    { label: 'R–Br', energy: 16, kind: 'reactant' },
    { label: 'TS1', energy: 90, kind: 'ts' },
    { label: 'R+', energy: 62, kind: 'intermediate' },
    { label: 'TS2', energy: 74, kind: 'ts' },
    { label: 'ROH₂+', energy: 28, kind: 'intermediate' },
    { label: 'ROH', energy: 12, kind: 'product' },
  ],
  steps: [
    {
      id: 'sn1-0',
      title: 'Chiral 3° bromide in water',
      shortLabel: 'Start',
      explanation:
        '(R)-3-bromo-3-methylhexane is tertiary, so backside SN2 is sterically blocked. Water is a weak nucleophile and a polar protic solvent.',
      tutorHint: 'Classify the carbon bearing Br before choosing SN1 or SN2.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'C3', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₂O', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The substrate is neutral and octet-complete. Ionization will create a sextet carbocation.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c2', x: 236, y: 118, el: 'CH₂' },
          { id: 'c1', x: 176, y: 86, el: 'CH₃' },
          { id: 'c3', x: 300, y: 176, el: 'C', highlight: 'pi' },
          { id: 'me', x: 300, y: 96, el: 'CH₃' },
          { id: 'c4', x: 236, y: 236, el: 'CH₂' },
          { id: 'c5', x: 176, y: 268, el: 'CH₂CH₃' },
          { id: 'br', x: 392, y: 176, el: 'Br', lp: 3, highlight: 'lg' },
          { id: 'o', x: 132, y: 176, el: 'O', lp: 2 },
          { id: 'h1', x: 96, y: 148, el: 'H' },
          { id: 'h2', x: 96, y: 204, el: 'H' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'me', kind: 'dash' },
          { a: 'c3', b: 'c4' },
          { a: 'c4', b: 'c5' },
          { a: 'c3', b: 'br', kind: 'wedge' },
          { a: 'o', b: 'h1' },
          { a: 'o', b: 'h2' },
        ],
        annotations: [
          { x: 292, y: 64, text: '(R) 3°', tone: 'ink' },
          { x: 108, y: 230, text: 'H₂O', tone: 'source' },
        ],
      },
      practice: practice('What is the first mechanistic event for this 3° halide in water?', [
        correct('a', 'C–Br bond electrons leave onto Br', [ionize]),
        wrong('b', 'Water attacks C3 while Br is still attached', [frontAtk], 'Octet Rule & Formal Charge', 'A concerted SN2 path is blocked at a 3° carbon. Water also cannot form a fifth bond on carbon.'),
        wrong('c', 'Arrow starts on the C–Br carbon toward water', [fromPlus], 'Arrow Direction: Source → Sink', 'The first arrow must start at the C–Br bond or a lone pair, not at the electrophilic carbon.'),
        wrong('d', 'Bromide attacks water first', [arrow('x', 430, 176, 300, 80, 150, 150, 'lg')], 'Arrow Direction: Source → Sink', 'Bromide is the leaving group. Water is the nucleophile after the carbocation forms.'),
      ]),
    },
    {
      id: 'sn1-1',
      title: 'Rate-determining ionization',
      shortLabel: 'RDS',
      explanation:
        'The C–Br bond breaks heterolytically. This is the slow step: the rate depends only on the alkyl halide. Polar protic solvent helps the ions separate.',
      tutorHint: 'This step does not involve the nucleophile.',
      energyIndex: 1,
      rds: true,
      octet: octet(
        [
          { name: 'C3', fc: 'forming +', electrons: 'losing octet', status: 'watch' },
          { name: 'Br', fc: 'forming −', electrons: 'gaining lone pair', status: 'ok' },
        ],
        'As the bond breaks, carbon is left with only six electrons. That sextet is the carbocation intermediate.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c2', x: 236, y: 118, el: 'CH₂' },
          { id: 'c1', x: 176, y: 86, el: 'CH₃' },
          { id: 'c3', x: 300, y: 176, el: 'C', charge: 'δ+', highlight: 'pi' },
          { id: 'me', x: 300, y: 96, el: 'CH₃' },
          { id: 'c4', x: 236, y: 236, el: 'CH₂' },
          { id: 'c5', x: 176, y: 268, el: 'CH₂CH₃' },
          { id: 'br', x: 420, y: 176, el: 'Br', lp: 3, charge: 'δ−', highlight: 'lg' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'me' },
          { a: 'c3', b: 'c4' },
          { a: 'c4', b: 'c5' },
          { a: 'c3', b: 'br', kind: 'partial' },
        ],
        arrows: [ionize],
        annotations: [{ x: 300, y: 64, text: 'RDS ‡', tone: 'lg' }],
      },
      practice: practice('Ionization is underway. Where does the C–Br bonding pair go?', [
        correct('a', 'Onto bromine, forming Br⁻', [ionize]),
        wrong('b', 'Onto carbon, making a carbanion', [arrow('x', 420, 176, 370, 128, 320, 176, 'lg')], 'Arrow Direction: Source → Sink', 'Heterolysis of C–Br sends the pair to the more electronegative bromine, not to carbon.'),
        wrong('c', 'Water pulls the pair off bromine', [arrow('x', 430, 150, 300, 70, 150, 140, 'source')], 'Arrow Direction: Source → Sink', 'Water does not break C–Br in SN1. The bond ionizes on its own in the polar solvent.'),
        wrong('d', 'The pair stays and carbon keeps Br', [], 'Octet Rule & Formal Charge', 'Without ionization there is no carbocation and no SN1 pathway.'),
      ]),
    },
    {
      id: 'sn1-2',
      title: 'Planar sp² carbocation intermediate',
      shortLabel: 'R+',
      explanation:
        'C3 is now sp² and planar. The empty p orbital sits above and below the plane, so a nucleophile can attack either face. The original (R) configuration is lost.',
      tutorHint: 'Look at the empty p orbital, not a lone pair, on the carbocation.',
      energyIndex: 2,
      callout: 'Same 3° carbocation intermediate as E1. Capture by water gives SN1; loss of a β-H would give E1.',
      octet: octet(
        [
          { name: 'C3+', fc: '+1', electrons: '6', status: 'short' },
          { name: 'Br⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'The carbocation carbon has a sextet. That is why it is a high-energy intermediate, not a transition state.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c2', x: 236, y: 118, el: 'CH₂' },
          { id: 'c1', x: 176, y: 86, el: 'CH₃' },
          { id: 'c3', x: 300, y: 176, el: 'C', charge: '+', highlight: 'pi' },
          { id: 'me', x: 300, y: 96, el: 'CH₃' },
          { id: 'c4', x: 236, y: 236, el: 'CH₂' },
          { id: 'c5', x: 176, y: 268, el: 'CH₂CH₃' },
          { id: 'br', x: 500, y: 176, el: 'Br', lp: 4, charge: '−' },
          { id: 'o', x: 132, y: 176, el: 'O', lp: 2, highlight: 'source' },
          { id: 'h1', x: 96, y: 148, el: 'H' },
          { id: 'h2', x: 96, y: 204, el: 'H' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'me' },
          { a: 'c3', b: 'c4' },
          { a: 'c4', b: 'c5' },
          { a: 'o', b: 'h1' },
          { a: 'o', b: 'h2' },
        ],
        annotations: [
          { x: 318, y: 150, text: 'empty p', tone: 'pi' },
          { x: 276, y: 64, text: 'planar sp²', tone: 'pi' },
        ],
      },
      practice: practice('The carbocation is planar. Which attack pattern is correct?', [
        correct('a', 'Water lone pair attacks either face of C+', [frontAtk, backAtk]),
        wrong('b', 'Arrow starts at C+ and points toward water', [fromPlus], 'Arrow Direction: Source → Sink', 'The carbocation is the sink. The arrow must start on an oxygen lone pair.'),
        wrong('c', 'Only backside attack, as in SN2', [backAtk], 'Stereochemistry & Geometry', 'The leaving group is already gone and the carbon is planar. Both faces are open, which racemizes the center.'),
        wrong('d', 'Br⁻ re-forms the C–Br bond as the only path', [arrow('x', 480, 176, 400, 120, 330, 176, 'lg')], 'Carbocation Stability & Rearrangements', 'Ion pairing can return some starting material, but the productive SN1 step is capture by water.'),
      ]),
    },
    {
      id: 'sn1-3',
      title: 'Front and back capture: 50:50 oxonium ions',
      shortLabel: 'Capture',
      explanation:
        'Water attacks the top face and the bottom face with equal probability. Each capture produces a protonated alcohol with opposite configuration.',
      tutorHint: 'Racemization is a stereochemical result of the planar intermediate.',
      energyIndex: 3,
      octet: octet(
        [
          { name: 'C3', fc: '0', electrons: '8', status: 'ok' },
          { name: 'O', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'After capture, carbon has a full octet again. Oxygen donated a lone pair and now carries the positive formal charge.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c3a', x: 200, y: 150, el: 'C' },
          { id: 'oa', x: 200, y: 78, el: 'O', lp: 1, charge: '+', highlight: 'source' },
          { id: 'ha1', x: 164, y: 56, el: 'H' },
          { id: 'ha2', x: 236, y: 56, el: 'H' },
          { id: 'c3b', x: 430, y: 190, el: 'C' },
          { id: 'ob', x: 430, y: 262, el: 'O', lp: 1, charge: '+', highlight: 'source' },
          { id: 'hb1', x: 394, y: 286, el: 'H' },
          { id: 'hb2', x: 466, y: 286, el: 'H' },
        ],
        bonds: [
          { a: 'c3a', b: 'oa', kind: 'wedge' },
          { a: 'oa', b: 'ha1' },
          { a: 'oa', b: 'ha2' },
          { a: 'c3b', b: 'ob', kind: 'dash' },
          { a: 'ob', b: 'hb1' },
          { a: 'ob', b: 'hb2' },
        ],
        arrows: [frontAtk, backAtk],
        annotations: [
          { x: 148, y: 200, text: '(R) oxonium', tone: 'ink' },
          { x: 378, y: 150, text: '(S) oxonium', tone: 'ink' },
          { x: 250, y: 320, text: '50 : 50 racemic mixture', tone: 'pi' },
        ],
      },
      practice: practice('Both oxonium ions are protonated. What happens next?', [
        correct('a', 'Water removes H from O–H, neutralizing oxygen', [pt]),
        wrong('b', 'The carbocation reforms by pushing O back out', [arrow('x', 200, 110, 200, 90, 200, 78, 'lg')], 'Carbocation Stability & Rearrangements', 'The oxonium ion can lose water, but the productive last step of solvolysis is deprotonation to the alcohol.'),
        wrong('c', 'Arrow starts on O+ toward a neighboring C–H', [arrow('x', 200, 78, 240, 110, 200, 150, 'source')], 'Arrow Direction: Source → Sink', 'A positive atom is not an electron source. A base lone pair must attack the acidic hydrogen.'),
        wrong('d', 'Skip deprotonation; the oxonium is the isolated product', [], 'Octet Rule & Formal Charge', 'The charged oxonium is an intermediate. Neutral 3-methylhexan-3-ol is the product after proton transfer.'),
      ]),
    },
    {
      id: 'sn1-4',
      title: 'Proton transfer to racemic alcohol',
      shortLabel: 'ROH',
      explanation:
        'A second water molecule deprotonates each oxonium ion. The products are (R)- and (S)-3-methylhexan-3-ol in equal amounts, plus H₃O⁺.',
      tutorHint: 'Proton transfer restores a neutral oxygen with two lone pairs.',
      energyIndex: 5,
      octet: octet(
        [
          { name: 'alcohol O', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₃O⁺', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Deprotonation moves the positive charge onto the solvent. The alcohol oxygen is neutral and octet-complete.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c3a', x: 200, y: 160, el: 'C' },
          { id: 'oa', x: 200, y: 88, el: 'O', lp: 2 },
          { id: 'ha', x: 236, y: 64, el: 'H' },
          { id: 'c3b', x: 430, y: 180, el: 'C' },
          { id: 'ob', x: 430, y: 252, el: 'O', lp: 2 },
          { id: 'hb', x: 466, y: 276, el: 'H' },
        ],
        bonds: [
          { a: 'c3a', b: 'oa', kind: 'wedge' },
          { a: 'oa', b: 'ha' },
          { a: 'c3b', b: 'ob', kind: 'dash' },
          { a: 'ob', b: 'hb' },
        ],
        annotations: [
          { x: 128, y: 210, text: '(R)-alcohol', tone: 'source' },
          { x: 368, y: 140, text: '(S)-alcohol', tone: 'source' },
          { x: 230, y: 320, text: 'racemic 3-methylhexan-3-ol', tone: 'ink' },
        ],
      },
      practice: practice('The racemic alcohol is drawn. Which description is accurate?', [
        correct('a', 'No further arrow: 50:50 (R) and (S) alcohols', []),
        wrong('b', 'Only the inverted alcohol forms', [backAtk], 'Stereochemistry & Geometry', 'Unlike SN2, SN1 does not give a single inverted product. Both faces of the planar cation are attacked.'),
        wrong('c', 'The alcohol oxygen still has a positive charge', [], 'Octet Rule & Formal Charge', 'After proton transfer the alcohol oxygen is neutral with two lone pairs.'),
        wrong('d', 'Water should add again to carbon', [frontAtk], 'Octet Rule & Formal Charge', 'C3 already has four bonds. A second addition would violate the octet rule.'),
      ]),
    },
  ],
}
