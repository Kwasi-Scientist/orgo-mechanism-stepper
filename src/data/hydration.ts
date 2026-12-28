import type { Mechanism } from '../chem/types'
import { arrow, correct, octet, practice, wrong } from './helpers'

const piToH = arrow('hy-pi', 250, 150, 300, 108, 352, 140, 'pi')
const hydronium = arrow('hy-oh', 400, 140, 440, 108, 478, 140, 'lg')
const shift = arrow('hy-sh', 346, 208, 318, 252, 298, 188, 'pi')
const waterAtk = arrow('hy-w', 168, 176, 230, 120, 300, 176, 'source')
const skip = arrow('hy-skip', 168, 176, 230, 120, 280, 176, 'source')
const deprot = arrow('hy-pt', 392, 118, 430, 86, 478, 118, 'source')

export const hydration: Mechanism = {
  id: 'hydration',
  family: 'EA',
  title: 'Acid-catalyzed hydration with 1,2-hydride shift',
  subtitle: '3-methyl-1-butene → 2-methyl-2-butanol',
  conditions: 'H₃O⁺, H₂O',
  rateLaw: 'protonation then rearrangement then capture',
  solventNote: 'Water is the nucleophile after the more stable 3° cation forms.',
  energy: [
    { label: 'alkene', energy: 16, kind: 'reactant' },
    { label: 'TS1', energy: 80, kind: 'ts' },
    { label: '2° R+', energy: 58, kind: 'intermediate' },
    { label: 'shift', energy: 70, kind: 'ts' },
    { label: '3° R+', energy: 42, kind: 'intermediate' },
    { label: 'ROH₂+', energy: 24, kind: 'intermediate' },
    { label: 'ROH', energy: 10, kind: 'product' },
  ],
  steps: [
    {
      id: 'hy-0',
      title: '3-Methyl-1-butene and hydronium',
      shortLabel: 'Start',
      explanation:
        'The terminal alkene is protonated by H₃O⁺. Markovnikov protonation places H on C1 and leaves a 2° cation at C2.',
      tutorHint: 'Find C3: it already has a hydrogen that can shift.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'alkene C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₃O⁺', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Hydronium is the acid. The π bond will take a proton.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 210, y: 176, el: 'CH₂' },
          { id: 'c2', x: 280, y: 176, el: 'C', highlight: 'pi' },
          { id: 'h2', x: 280, y: 236, el: 'H' },
          { id: 'c3', x: 350, y: 176, el: 'CH', highlight: 'source' },
          { id: 'h3', x: 350, y: 236, el: 'H', highlight: 'pi' },
          { id: 'm1', x: 410, y: 128, el: 'CH₃' },
          { id: 'm2', x: 410, y: 224, el: 'CH₃' },
          { id: 'o', x: 500, y: 120, el: 'O', lp: 1, charge: '+' },
          { id: 'hh', x: 456, y: 120, el: 'H' },
          { id: 'hA', x: 536, y: 96, el: 'H' },
          { id: 'hB', x: 536, y: 144, el: 'H' },
        ],
        bonds: [
          { a: 'c1', b: 'c2', order: 2 },
          { a: 'c2', b: 'h2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'h3' },
          { a: 'c3', b: 'm1' },
          { a: 'c3', b: 'm2' },
          { a: 'o', b: 'hh' },
          { a: 'o', b: 'hA' },
          { a: 'o', b: 'hB' },
        ],
        annotations: [{ x: 230, y: 64, text: '3-methyl-1-butene', tone: 'ink' }],
      },
      practice: practice('Which arrow starts acid-catalyzed hydration?', [
        correct('a', 'π bond attacks H of H₃O⁺', [piToH]),
        wrong('b', 'Water attacks the alkene first', [waterAtk], 'Arrow Direction: Source → Sink', 'The alkene is protonated first. Neutral water is not electrophilic enough to add without acid.'),
        wrong('c', 'Hydride shifts before protonation', [shift], 'Carbocation Stability & Rearrangements', 'The 1,2-hydride shift happens only after the 2° carbocation exists.'),
        wrong('d', 'Arrow starts on H₃O⁺ toward the alkene', [arrow('x', 456, 120, 360, 80, 280, 150, 'source')], 'Arrow Direction: Source → Sink', 'The π electrons are the source. Hydronium is the electrophile.'),
      ]),
    },
    {
      id: 'hy-1',
      title: 'Protonation to the 2° carbocation',
      shortLabel: '2° R+',
      explanation:
        'H adds to C1. The 2° cation at C2 is better than a 1° cation at C1, but it is still less stable than the 3° cation that a hydride shift can make.',
      tutorHint: 'Do not capture yet if a more stable cation is one shift away.',
      energyIndex: 2,
      callout: 'The 2° cation is real, but it is not the last cationic intermediate. C3–H is poised for a 1,2-hydride shift.',
      octet: octet(
        [
          { name: 'C2+', fc: '+1', electrons: '6', status: 'short' },
          { name: 'H₂O', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The 2° carbocation has a sextet. Rearrangement will move that sextet to C3.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 210, y: 176, el: 'CH₃' },
          { id: 'c2', x: 280, y: 176, el: 'C', charge: '+', highlight: 'pi' },
          { id: 'h2', x: 280, y: 236, el: 'H' },
          { id: 'c3', x: 350, y: 176, el: 'CH' },
          { id: 'h3', x: 350, y: 236, el: 'H', highlight: 'pi' },
          { id: 'm1', x: 410, y: 128, el: 'CH₃' },
          { id: 'm2', x: 410, y: 224, el: 'CH₃' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'h3' },
          { a: 'c3', b: 'm1' },
          { a: 'c3', b: 'm2' },
        ],
        arrows: [piToH, hydronium],
        annotations: [{ x: 230, y: 64, text: '2° carbocation', tone: 'pi' }],
      },
      practice: practice('The 2° cation has formed. What is the next arrow?', [
        correct('a', '1,2-hydride shift from C3 to C2', [shift]),
        wrong('b', 'Water captures the 2° cation immediately', [skip], 'Carbocation Stability & Rearrangements', 'Capture can happen, but the major path first rearranges to the more stable 3° cation.'),
        wrong('c', 'A methyl shift instead of hydride', [arrow('x', 410, 128, 360, 90, 300, 150, 'pi')], 'Carbocation Stability & Rearrangements', 'Hydride shift from C3 already produces a 3° cation. A methyl shift is not required here.'),
        wrong('d', 'Arrow starts at C2+ toward the C3–H bond', [arrow('x', 280, 176, 310, 210, 350, 220, 'source')], 'Arrow Direction: Source → Sink', 'The shift arrow starts in the C–H bond and ends at the cationic carbon.'),
      ]),
    },
    {
      id: 'hy-2',
      title: '1,2-Hydride shift to the 3° carbocation',
      shortLabel: 'Shift',
      explanation:
        'The C3–H bonding pair moves to C2. Hydrogen travels with that pair. C2 becomes neutral and C3 becomes a 3° carbocation.',
      tutorHint: 'The blue arrow is the hydride shift: C–H bond → C+.',
      energyIndex: 3,
      octet: octet(
        [
          { name: 'C2+', fc: '+1', electrons: '6', status: 'short' },
          { name: 'C3–H', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The drawing is still the 2° cation. The C3–H pair is the source, and C2 is the sink.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 210, y: 176, el: 'CH₃' },
          { id: 'c2', x: 280, y: 176, el: 'C', charge: '+', highlight: 'pi' },
          { id: 'h2', x: 280, y: 236, el: 'H' },
          { id: 'c3', x: 350, y: 176, el: 'CH', highlight: 'source' },
          { id: 'h3', x: 350, y: 236, el: 'H', highlight: 'pi' },
          { id: 'm1', x: 410, y: 128, el: 'CH₃' },
          { id: 'm2', x: 410, y: 224, el: 'CH₃' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'h3' },
          { a: 'c3', b: 'm1' },
          { a: 'c3', b: 'm2' },
        ],
        arrows: [shift],
        annotations: [{ x: 210, y: 64, text: 'hydride shift from C3–H to C2', tone: 'pi' }],
      },
      practice: practice('The shift arrow is on the 2° cation. Where does it start and end?', [
        correct('a', 'From the C3–H bond to C2', [shift]),
        wrong('b', 'From C2+ toward the C3–H bond', [arrow('x', 280, 176, 314, 214, 346, 220, 'source')], 'Arrow Direction: Source → Sink', 'The bonding pair in C3–H is the source. C2+ is the sink.'),
        wrong('c', 'Water captures C2 before any shift', [skip], 'Carbocation Stability & Rearrangements', 'The major path shifts first, then water captures the 3° cation.'),
        wrong('d', 'A methyl group shifts from C3 to C2', [arrow('x', 410, 128, 360, 90, 300, 150, 'pi')], 'Carbocation Stability & Rearrangements', 'The hydrogen on C3 is the group that migrates.'),
      ]),
    },
    {
      id: 'hy-3',
      title: 'Water capture and oxonium ion',
      shortLabel: 'Oxonium',
      explanation:
        'Water bonds to C3 and oxygen becomes positively charged. A proton transfer will give the neutral tertiary alcohol.',
      tutorHint: 'The oxonium ion is an intermediate valley, not the final product.',
      energyIndex: 5,
      octet: octet(
        [
          { name: 'C3', fc: '0', electrons: '8', status: 'ok' },
          { name: 'O', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Capture filled the carbocation sextet. Oxygen now carries the formal positive charge.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 210, y: 176, el: 'CH₃' },
          { id: 'c2', x: 280, y: 176, el: 'CH₂' },
          { id: 'c3', x: 350, y: 176, el: 'C' },
          { id: 'm1', x: 410, y: 128, el: 'CH₃' },
          { id: 'm2', x: 410, y: 224, el: 'CH₃' },
          { id: 'o', x: 350, y: 96, el: 'O', lp: 1, charge: '+', highlight: 'source' },
          { id: 'h1', x: 314, y: 72, el: 'H' },
          { id: 'h2', x: 386, y: 72, el: 'H' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'm1' },
          { a: 'c3', b: 'm2' },
          { a: 'c3', b: 'o' },
          { a: 'o', b: 'h1' },
          { a: 'o', b: 'h2' },
        ],
        arrows: [waterAtk],
        annotations: [{ x: 250, y: 64, text: 'oxonium intermediate', tone: 'source' }],
      },
      practice: practice('How is the oxonium ion finished?', [
        correct('a', 'Water removes H from O–H', [deprot]),
        wrong('b', 'Leave the oxonium as the isolated product', [], 'Octet Rule & Formal Charge', 'The isolated product is the neutral alcohol after deprotonation.'),
        wrong('c', 'Arrow starts on O+ toward water', [arrow('x', 350, 96, 300, 70, 250, 96, 'source')], 'Arrow Direction: Source → Sink', 'A base lone pair attacks the acidic hydrogen. The positive oxygen is not the source.'),
        wrong('d', 'Hydride shifts back to C2', [shift], 'Carbocation Stability & Rearrangements', 'The cation has already been captured. The last step is proton transfer.'),
      ]),
    },
    {
      id: 'hy-4',
      title: 'Product: 2-methyl-2-butanol',
      shortLabel: 'Alcohol',
      explanation:
        'Deprotonation gives 2-methyl-2-butanol, the tertiary alcohol expected after the hydride shift. H₃O⁺ is regenerated.',
      tutorHint: 'The OH is on C3, the carbon that became 3° after the shift.',
      energyIndex: 6,
      octet: octet(
        [
          { name: 'alcohol O', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₃O⁺', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'The acid catalyst is regenerated. The alcohol oxygen is neutral with two lone pairs.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 210, y: 176, el: 'CH₃' },
          { id: 'c2', x: 280, y: 176, el: 'CH₂' },
          { id: 'c3', x: 350, y: 176, el: 'C' },
          { id: 'm1', x: 410, y: 128, el: 'CH₃' },
          { id: 'm2', x: 410, y: 224, el: 'CH₃' },
          { id: 'o', x: 350, y: 96, el: 'O', lp: 2 },
          { id: 'h', x: 386, y: 72, el: 'H' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'm1' },
          { a: 'c3', b: 'm2' },
          { a: 'c3', b: 'o' },
          { a: 'o', b: 'h' },
        ],
        annotations: [{ x: 230, y: 64, text: '2-methyl-2-butanol', tone: 'source' }],
      },
      practice: practice('Which product statement is correct?', [
        correct('a', '2-methyl-2-butanol after the hydride shift', []),
        wrong('b', '3-methyl-2-butanol from capture of the 2° cation', [], 'Carbocation Stability & Rearrangements', 'That unrearranged alcohol is minor. The major product follows the 3° cation.'),
        wrong('c', 'The alcohol oxygen remains protonated', [], 'Octet Rule & Formal Charge', 'Deprotonation neutralized the oxonium ion.'),
        wrong('d', 'Anti addition of Br₂ occurred', [], 'Stereochemistry & Geometry', 'This is acid-catalyzed hydration, not halogenation.'),
      ]),
    },
  ],
}
