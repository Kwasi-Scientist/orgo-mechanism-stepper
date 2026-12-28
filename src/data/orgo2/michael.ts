import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const oneFour = arrow('mi-1', 200, 200, 270, 250, 340, 210, 'source')
const alkenePi = arrow('mi-2', 360, 190, 400, 150, 430, 190, 'pi')
const carbonylPi = arrow('mi-3', 470, 150, 510, 110, 540, 150, 'pi')
const oneTwo = arrow('mi-12', 200, 200, 300, 90, 470, 130, 'source')
const prot = arrow('mi-p', 540, 220, 490, 260, 440, 220, 'source')
const hardNu = arrow('mi-h', 160, 120, 300, 80, 470, 130, 'source')

export const michael: Mechanism = {
  id: 'michael',
  family: 'Michael',
  title: 'Michael addition: diethyl malonate enolate + MVK',
  subtitle: 'Soft 1,4-attack, enolate intermediate, then protonation to a 1,5-dicarbonyl',
  conditions: 'diethyl malonate enolate, methyl vinyl ketone',
  rateLaw: 'conjugate addition of a soft nucleophile',
  solventNote: 'Malonate enolates are soft and prefer the β-carbon of an enone over the carbonyl carbon.',
  energy: [
    { label: 'enolate+MVK', energy: 20, kind: 'reactant' },
    { label: '1,4 TS', energy: 68, kind: 'ts' },
    { label: 'enolate', energy: 36, kind: 'intermediate' },
    { label: 'H⁺', energy: 48, kind: 'ts' },
    { label: '1,5-dione', energy: 10, kind: 'product' },
  ],
  steps: [
    {
      id: 'mi-0',
      title: 'Soft malonate enolate and methyl vinyl ketone',
      shortLabel: 'Start',
      explanation:
        'Diethyl malonate enolate is a soft, stabilized nucleophile. Methyl vinyl ketone is an α,β-unsaturated ketone with an electrophilic β-carbon. The favored path is 1,4-addition, not 1,2-addition to the carbonyl.',
      tutorHint: 'Find the β-carbon of MVK, the carbon farther from the carbonyl.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'malonate C', fc: '−1', electrons: '8', status: 'ok' },
          { name: 'MVK β-C', fc: 'δ+', electrons: '8', status: 'ok' },
        ],
        'The soft nucleophile and the soft electrophilic β-carbon are matched for Michael addition.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'mc', x: 180, y: 200, el: 'CH', charge: '−', highlight: 'source' },
          { id: 'e1', x: 130, y: 160, el: 'CO₂Et' },
          { id: 'e2', x: 130, y: 240, el: 'CO₂Et' },
          { id: 'b', x: 360, y: 210, el: 'CH₂', charge: 'δ+', highlight: 'pi' },
          { id: 'a', x: 420, y: 176, el: 'CH' },
          { id: 'c', x: 480, y: 176, el: 'C' },
          { id: 'o', x: 530, y: 140, el: 'O', lp: 2 },
          { id: 'me', x: 480, y: 236, el: 'CH₃' },
        ],
        bonds: [
          { a: 'mc', b: 'e1' },
          { a: 'mc', b: 'e2' },
          { a: 'b', b: 'a', order: 2 },
          { a: 'a', b: 'c' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'me' },
        ],
        annotations: [
          { x: 140, y: 56, text: 'soft enolate', tone: 'source' },
          { x: 400, y: 56, text: 'MVK β-carbon', tone: 'pi' },
        ],
      },
      practice: practice('Where should the malonate enolate attack?', [
        correct('a', '1,4-attack at the β-carbon of MVK', [oneFour]),
        wrong('b', '1,2-attack at the carbonyl carbon', [oneTwo], 'Regioselectivity', 'A soft malonate enolate prefers conjugate 1,4-addition. Hard nucleophiles such as CH₃Li prefer 1,2-addition.'),
        wrong('c', 'The enolate oxygen attacks the β-carbon', [arrow('x', 130, 160, 240, 120, 360, 210, 'source')], 'Arrow Direction: Source → Sink', 'The nucleophilic atom is the malonate carbon.'),
        wrong('d', 'CH₃Li-style hard addition is the featured path', [hardNu], 'Regioselectivity', 'This stepper uses a soft malonate enolate, which gives the Michael product.'),
      ]),
    },
    {
      id: 'mi-1',
      title: '1,4-Attack gives an enolate intermediate',
      shortLabel: '1,4-add',
      explanation:
        'The malonate carbon bonds to the β-carbon. The alkene π bond moves onto the α-carbon and the carbonyl π bond breaks onto oxygen, producing an enolate. Three arrows show the conjugate addition.',
      tutorHint: 'Follow the electrons: Nu to β-C, C=C to α-C, C=O onto O.',
      energyIndex: 1,
      rds: true,
      octet: octet(
        [
          { name: 'β-C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'enolate O', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'The first Michael intermediate is an enolate, not yet the neutral 1,5-dicarbonyl.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'mc', x: 180, y: 200, el: 'CH', charge: '−', highlight: 'source' },
          { id: 'e1', x: 130, y: 160, el: 'CO₂Et' },
          { id: 'e2', x: 130, y: 240, el: 'CO₂Et' },
          { id: 'b', x: 360, y: 210, el: 'CH₂', charge: 'δ+', highlight: 'pi' },
          { id: 'a', x: 420, y: 176, el: 'CH' },
          { id: 'c', x: 480, y: 176, el: 'C' },
          { id: 'o', x: 530, y: 140, el: 'O', lp: 2 },
          { id: 'me', x: 480, y: 236, el: 'CH₃' },
        ],
        bonds: [
          { a: 'mc', b: 'e1' },
          { a: 'mc', b: 'e2' },
          { a: 'b', b: 'a', order: 2 },
          { a: 'a', b: 'c' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'me' },
        ],
        arrows: [oneFour, alkenePi, carbonylPi],
        annotations: [{ x: 250, y: 300, text: 'conjugate addition', tone: 'pi' }],
      },
      practice: practice('Which arrow set is the Michael addition?', [
        correct('a', '1,4-attack with enolate formation', [oneFour, alkenePi, carbonylPi]),
        wrong('b', 'Direct 1,2-addition to the carbonyl', [oneTwo], 'Regioselectivity', '1,2-addition would give an allylic alkoxide, not the Michael enolate.'),
        wrong('c', 'The nucleophile attacks the carbonyl oxygen', [arrow('x', 180, 200, 350, 80, 530, 140, 'source')], 'Arrow Direction: Source → Sink', 'Oxygen is not the electrophilic site.'),
        wrong('d', 'Protonation happens before the C–C bond forms', [prot], 'Octet Rule & Formal Charge', 'The C–C bond forms first. Protonation finishes the sequence.'),
      ]),
    },
    {
      id: 'mi-2',
      title: 'Protonation gives the 1,5-dicarbonyl',
      shortLabel: 'Protonate',
      explanation:
        'The enolate is protonated on carbon, restoring the ketone. The product is a 1,5-dicarbonyl compound: the original MVK ketone and the two malonate carbonyls, counted as a 1,5-relationship from the new ketone to a malonate carbonyl through the chain.',
      tutorHint: 'Michael products are 1,5-dicarbonyls after protonation.',
      energyIndex: 3,
      octet: octet(
        [
          { name: 'ketone C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'α-C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Protonation gives the neutral Michael adduct.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'mc', x: 180, y: 200, el: 'CH' },
          { id: 'e1', x: 130, y: 160, el: 'CO₂Et' },
          { id: 'e2', x: 130, y: 240, el: 'CO₂Et' },
          { id: 'b', x: 260, y: 200, el: 'CH₂' },
          { id: 'a', x: 330, y: 200, el: 'CH', charge: '−', highlight: 'source' },
          { id: 'c', x: 400, y: 176, el: 'C' },
          { id: 'o', x: 450, y: 140, el: 'O', lp: 3, charge: '−' },
          { id: 'me', x: 400, y: 236, el: 'CH₃' },
          { id: 'hh', x: 520, y: 220, el: 'H', highlight: 'pi' },
          { id: 'w', x: 570, y: 220, el: 'OH', lp: 2 },
        ],
        bonds: [
          { a: 'mc', b: 'e1' },
          { a: 'mc', b: 'e2' },
          { a: 'mc', b: 'b' },
          { a: 'b', b: 'a' },
          { a: 'a', b: 'c', order: 2 },
          { a: 'c', b: 'o' },
          { a: 'c', b: 'me' },
          { a: 'hh', b: 'w' },
        ],
        arrows: [prot, arrow('mi-k', 350, 190, 390, 150, 400, 190, 'pi')],
      },
      practice: practice('How is the Michael adduct finished?', [
        correct('a', 'Protonation of the enolate gives the 1,5-dicarbonyl', [prot]),
        wrong('b', 'The enolate is the isolated product', [], 'Octet Rule & Formal Charge', 'Workup protonates the enolate.'),
        wrong('c', 'The product is a 1,2-adduct alcohol', [], 'Regioselectivity', 'The soft nucleophile gave 1,4-addition, so the ketone remains after protonation.'),
        wrong('d', 'The malonate is lost and MVK polymerizes only', [], 'Arrow Direction: Source → Sink', 'The featured product is the conjugate-addition adduct.'),
      ]),
    },
    {
      id: 'mi-3',
      title: 'Product: 1,5-dicarbonyl Michael adduct',
      shortLabel: 'Product',
      explanation:
        'The isolated product is the neutral 1,5-dicarbonyl compound from conjugate addition of diethyl malonate to methyl vinyl ketone.',
      tutorHint: 'Confirm that the ketone is still present and that the malonate is attached at the former β-carbon.',
      energyIndex: 4,
      octet: octet(
        [
          { name: 'ketone C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'malonate C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The Michael adduct is neutral and ready for later decarboxylation if a synthesis requires it.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'mc', x: 180, y: 200, el: 'CH' },
          { id: 'e1', x: 130, y: 160, el: 'CO₂Et' },
          { id: 'e2', x: 130, y: 240, el: 'CO₂Et' },
          { id: 'b', x: 260, y: 200, el: 'CH₂' },
          { id: 'a', x: 330, y: 200, el: 'CH₂' },
          { id: 'c', x: 400, y: 176, el: 'C' },
          { id: 'o', x: 450, y: 140, el: 'O', lp: 2 },
          { id: 'me', x: 400, y: 236, el: 'CH₃' },
        ],
        bonds: [
          { a: 'mc', b: 'e1' },
          { a: 'mc', b: 'e2' },
          { a: 'mc', b: 'b' },
          { a: 'b', b: 'a' },
          { a: 'a', b: 'c' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'me' },
        ],
        annotations: [{ x: 200, y: 56, text: '1,5-dicarbonyl adduct', tone: 'ink' }],
      },
      practice: practice('Which product description is correct?', [
        correct('a', '1,5-dicarbonyl from 1,4-addition of the malonate enolate', []),
        wrong('b', 'Allylic alcohol from 1,2-addition', [], 'Regioselectivity', '1,2-addition is the hard-nucleophile path, not this Michael reaction.'),
        wrong('c', 'The product is crotonaldehyde', [], 'Regioselectivity', 'Crotonaldehyde is an aldol condensation product, not this Michael adduct.'),
        wrong('d', 'The ketone was reduced to an alcohol', [], 'Octet Rule & Formal Charge', 'Michael addition retains the carbonyl after protonation.'),
      ]),
    },
  ],
}
