import type { Mechanism } from '../chem/types'
import { arrow, correct, octet, practice, wrong } from './helpers'

const piToH = arrow('hbr-pi', 268, 150, 310, 108, 352, 140, 'pi')
const hbrBreak = arrow('hbr-br', 392, 140, 430, 108, 468, 140, 'lg')
const brAttack = arrow('hbr-atk', 500, 176, 430, 120, 348, 176, 'source')
const antiMark = arrow('hbr-am', 268, 176, 230, 130, 196, 176, 'pi')

export const hbr: Mechanism = {
  id: 'hbr',
  family: 'EA',
  title: 'Electrophilic addition: HBr + propene',
  subtitle: 'Markovnikov addition through the 2° carbocation',
  conditions: 'HBr, no peroxide',
  rateLaw: 'rate-determining protonation of the alkene',
  solventNote: 'The π bond is the nucleophile. The more stable carbocation controls regiochemistry.',
  energy: [
    { label: 'alkene', energy: 16, kind: 'reactant' },
    { label: 'TS1', energy: 82, kind: 'ts' },
    { label: '2° R+', energy: 54, kind: 'intermediate' },
    { label: 'TS2', energy: 66, kind: 'ts' },
    { label: 'R–Br', energy: 10, kind: 'product' },
  ],
  steps: [
    {
      id: 'hbr-0',
      title: 'Propene and HBr',
      shortLabel: 'Start',
      explanation:
        'Propene is electron-rich at the π bond. H–Br is polarized δ+ on H and δ− on Br. The alkene will attack hydrogen, not bromine.',
      tutorHint: 'The π bond is the nucleophile. HBr is the electrophile.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'alkene C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H–Br', fc: '0', electrons: '8 on Br', status: 'ok' },
        ],
        'The π bond supplies the electrons that will form the new C–H bond.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 220, y: 176, el: 'CH₂' },
          { id: 'c2', x: 300, y: 176, el: 'C', highlight: 'pi' },
          { id: 'h', x: 300, y: 236, el: 'H' },
          { id: 'c3', x: 360, y: 128, el: 'CH₃' },
          { id: 'hh', x: 430, y: 140, el: 'H', charge: 'δ+', highlight: 'pi' },
          { id: 'br', x: 490, y: 140, el: 'Br', lp: 3, charge: 'δ−', highlight: 'lg' },
        ],
        bonds: [
          { a: 'c1', b: 'c2', order: 2 },
          { a: 'c2', b: 'h' },
          { a: 'c2', b: 'c3' },
          { a: 'hh', b: 'br' },
        ],
        annotations: [{ x: 250, y: 64, text: 'π nucleophile', tone: 'pi' }],
      },
      practice: practice('Which arrow starts HBr addition?', [
        correct('a', 'π bond attacks H of H–Br', [piToH]),
        wrong('b', 'π bond attacks Br', [arrow('x', 268, 150, 360, 90, 470, 140, 'pi')], 'Arrow Direction: Source → Sink', 'Bromine is the δ− end of HBr. The electrophilic atom is hydrogen.'),
        wrong('c', 'H⁺ attacks first as a free proton with no H–Br arrow', [], 'Octet Rule & Formal Charge', 'In the usual Orgo I drawing, the π bond attacks H while the H–Br bond breaks onto Br.'),
        wrong('d', 'Arrow starts on H and points into the alkene', [arrow('x', 430, 140, 360, 100, 300, 150, 'source')], 'Arrow Direction: Source → Sink', 'Hydrogen has no lone pair to donate. The alkene π electrons are the source.'),
      ]),
    },
    {
      id: 'hbr-1',
      title: 'Protonation: Markovnikov vs anti-Markovnikov',
      shortLabel: 'Protonate',
      explanation:
        'Adding H to C1 gives a 2° carbocation at C2. Adding H to C2 would give a less stable 1° carbocation at C1. Markovnikov orientation follows carbocation stability.',
      tutorHint: 'Put H on the carbon that already has more hydrogens, so the cation lands on the more substituted carbon.',
      energyIndex: 1,
      rds: true,
      callout: 'Disfavored path: protonation at C2 would form a 1° carbocation. That valley is higher in energy and is not the major route.',
      octet: octet(
        [
          { name: 'C2+', fc: '+1', electrons: '6', status: 'short' },
          { name: 'Br⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'Protonation creates a carbocation sextet. The 2° cation is the intermediate valley.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 220, y: 176, el: 'CH₃' },
          { id: 'c2', x: 300, y: 176, el: 'C', charge: '+', highlight: 'pi' },
          { id: 'h', x: 300, y: 236, el: 'H' },
          { id: 'c3', x: 360, y: 128, el: 'CH₃' },
          { id: 'br', x: 500, y: 176, el: 'Br', lp: 4, charge: '−' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h' },
          { a: 'c2', b: 'c3' },
        ],
        arrows: [piToH, hbrBreak],
        annotations: [
          { x: 250, y: 64, text: '2° carbocation favored', tone: 'pi' },
          { x: 250, y: 300, text: '1° anti-Markovnikov cation disfavored', tone: 'lg' },
        ],
      },
      practice: practice('Where should the new C–H bond form?', [
        correct('a', 'H adds to C1, leaving a 2° cation at C2', [piToH, hbrBreak]),
        wrong('b', 'H adds to C2, leaving a 1° cation at C1', [antiMark, hbrBreak], 'Regioselectivity', 'That anti-Markovnikov protonation makes the less stable 1° carbocation.'),
        wrong('c', 'Skip the cation and add Br and H in one step', [brAttack], 'Carbocation Stability & Rearrangements', 'Ionic HBr addition goes through a carbocation intermediate.'),
        wrong('d', 'Arrow starts on the 2° carbon toward HBr', [arrow('x', 300, 176, 360, 120, 430, 140, 'source')], 'Arrow Direction: Source → Sink', 'The alkene π bond is the source. The cationic carbon is not an electron donor.'),
      ]),
    },
    {
      id: 'hbr-2',
      title: 'Bromide captures the 2° carbocation',
      shortLabel: 'Capture',
      explanation:
        'Br⁻ attacks the empty p orbital of the 2° carbocation. This restores the octet on carbon and gives 2-bromopropane.',
      tutorHint: 'The nucleophile arrow starts on a Br⁻ lone pair and ends at C+.',
      energyIndex: 3,
      octet: octet(
        [
          { name: 'C2', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Capture fills the carbocation sextet. Carbon is tetrahedral again.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 220, y: 176, el: 'CH₃' },
          { id: 'c2', x: 300, y: 176, el: 'C', charge: '+', highlight: 'pi' },
          { id: 'h', x: 300, y: 236, el: 'H' },
          { id: 'c3', x: 360, y: 128, el: 'CH₃' },
          { id: 'br', x: 500, y: 176, el: 'Br', lp: 4, charge: '−', highlight: 'source' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h' },
          { a: 'c2', b: 'c3' },
        ],
        arrows: [brAttack],
      },
      practice: practice('How does Br⁻ finish the addition?', [
        correct('a', 'Br⁻ lone pair attacks the 2° carbocation', [brAttack]),
        wrong('b', 'Br⁻ attacks the 1° carbon instead', [arrow('x', 500, 176, 360, 250, 220, 176, 'source')], 'Regioselectivity', 'The major cation is 2°. Bromide captures that carbon, giving 2-bromopropane.'),
        wrong('c', 'Arrow starts at C+ toward Br⁻', [arrow('x', 320, 176, 400, 120, 480, 176, 'source')], 'Arrow Direction: Source → Sink', 'The carbocation is the sink. Bromide’s lone pair is the source.'),
        wrong('d', 'A hydride shifts before capture', [arrow('x', 300, 210, 260, 250, 230, 200, 'pi')], 'Carbocation Stability & Rearrangements', 'A 1,2-hydride shift would not produce a more stable cation here. Capture occurs directly.'),
      ]),
    },
    {
      id: 'hbr-3',
      title: 'Product: 2-bromopropane',
      shortLabel: 'Product',
      explanation:
        'Markovnikov addition places Br on the more substituted carbon. The product is 2-bromopropane.',
      tutorHint: 'Check that Br is on C2, not C1.',
      energyIndex: 4,
      octet: octet(
        [
          { name: 'C2', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The alkyl bromide is neutral and octet-complete.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 220, y: 176, el: 'CH₃' },
          { id: 'c2', x: 300, y: 176, el: 'C' },
          { id: 'h', x: 300, y: 236, el: 'H' },
          { id: 'c3', x: 360, y: 128, el: 'CH₃' },
          { id: 'br', x: 392, y: 176, el: 'Br', lp: 3 },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h' },
          { a: 'c2', b: 'c3' },
          { a: 'c2', b: 'br', kind: 'wedge' },
        ],
        annotations: [{ x: 250, y: 64, text: '2-bromopropane', tone: 'ink' }],
      },
      practice: practice('Which product description is correct?', [
        correct('a', '2-bromopropane from the 2° cation', []),
        wrong('b', '1-bromopropane is the major ionic product', [], 'Regioselectivity', '1-Bromopropane would come from the disfavored 1° cation, or from peroxide radical addition, which is not this mechanism.'),
        wrong('c', 'The carbocation is still present', [], 'Octet Rule & Formal Charge', 'Bromide capture filled the sextet. The product is neutral.'),
        wrong('d', 'H and Br added syn on a bromonium ion', [], 'Stereochemistry & Geometry', 'HBr addition to propene is not a bromonium mechanism. The intermediate is a carbocation.'),
      ]),
    },
  ],
}
