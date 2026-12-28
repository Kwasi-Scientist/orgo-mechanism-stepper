import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const hydroxideAbs = arrow('al-b', 150, 220, 190, 260, 230, 220, 'source')
const enolatePi = arrow('al-e', 250, 200, 280, 250, 310, 200, 'pi')
const enolateAtk = arrow('al-n', 250, 150, 320, 100, 390, 150, 'source')
const carbonylPi = arrow('al-p', 430, 130, 470, 90, 500, 130, 'pi')
const secondAbs = arrow('al-2', 150, 220, 200, 260, 250, 220, 'source')
const e1cb = arrow('al-x', 310, 150, 350, 110, 390, 150, 'pi')
const ohLeave = arrow('al-l', 430, 200, 480, 250, 520, 200, 'lg')
const acidWrong = arrow('al-a', 500, 140, 450, 100, 400, 140, 'source')

export const aldol: Mechanism = {
  id: 'aldol',
  family: 'Aldol',
  title: 'Aldol addition and condensation of acetaldehyde',
  subtitle: 'Base-catalyzed enolate addition, then E1cb dehydration to crotonaldehyde',
  conditions: 'NaOH, H₂O; heat for condensation',
  rateLaw: 'enolate formation then carbonyl addition; E1cb dehydration',
  solventNote: 'Water protonates the alkoxide after addition. Heat favors dehydration of the β-hydroxyaldehyde.',
  phDiscipline: 'Base-only: use HO⁻ and H₂O. Never draw H₃O⁺ in this aldol mechanism.',
  energy: [
    { label: 'MeCHO', energy: 20, kind: 'reactant' },
    { label: 'enol. TS', energy: 58, kind: 'ts' },
    { label: 'enolate', energy: 42, kind: 'intermediate' },
    { label: 'add TS', energy: 70, kind: 'ts' },
    { label: 'aldol', energy: 24, kind: 'intermediate' },
    { label: 'E1cb TS', energy: 78, kind: 'ts' },
    { label: 'crotonal', energy: 12, kind: 'product' },
  ],
  steps: [
    {
      id: 'al-0',
      title: 'Hydroxide forms the acetaldehyde enolate',
      shortLabel: 'Enolate',
      explanation:
        'HO⁻ removes an α-hydrogen from acetaldehyde. The C–H electrons form the enolate π bond, and the carbonyl π bond breaks onto oxygen. The enolate is the nucleophile for the next step.',
      tutorHint: 'The base arrow starts on HO⁻ and ends at the α-H.',
      energyIndex: 1,
      callout: 'pH discipline: this is a basic aldol. H₃O⁺ would protonate the enolate and is not the catalyst.',
      octet: octet(
        [
          { name: 'HO⁻', fc: '−1', electrons: '8', status: 'ok' },
          { name: 'α-C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Deprotonation creates a resonance-stabilized enolate.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'o', x: 130, y: 220, el: 'O', lp: 3, charge: '−', highlight: 'source' },
          { id: 'oh', x: 130, y: 270, el: 'H' },
          { id: 'ha', x: 230, y: 220, el: 'H', highlight: 'source' },
          { id: 'ca', x: 270, y: 176, el: 'CH₂' },
          { id: 'c', x: 340, y: 176, el: 'C', highlight: 'pi' },
          { id: 'h', x: 340, y: 236, el: 'H' },
          { id: 'co', x: 400, y: 140, el: 'O', lp: 2 },
        ],
        bonds: [
          { a: 'o', b: 'oh' },
          { a: 'ca', b: 'ha' },
          { a: 'ca', b: 'c' },
          { a: 'c', b: 'h' },
          { a: 'c', b: 'co', order: 2 },
        ],
        arrows: [hydroxideAbs, enolatePi, arrow('al-pi', 360, 150, 390, 110, 400, 150, 'pi')],
        annotations: [{ x: 140, y: 56, text: 'base-only enolate', tone: 'source' }],
      },
      practice: practice('Which arrow starts the basic aldol?', [
        correct('a', 'HO⁻ removes an α-H to make the enolate', [hydroxideAbs]),
        wrong('b', 'H₃O⁺ protonates the carbonyl first', [acidWrong], 'pH Discipline & Proton Transfer', 'This aldol is base-catalyzed. Hydronium is the wrong pH.'),
        wrong('c', 'HO⁻ attacks the carbonyl carbon first', [arrow('x', 130, 220, 230, 160, 340, 176, 'source')], 'Regioselectivity', 'Hydroxide can add reversibly, but the productive aldol nucleophile is the enolate.'),
        wrong('d', 'The aldehyde oxygen removes the α-H', [arrow('x', 400, 140, 320, 90, 230, 220, 'source')], 'Arrow Direction: Source → Sink', 'The base is HO⁻, not the carbonyl oxygen.'),
      ]),
    },
    {
      id: 'al-1',
      title: 'Enolate attacks a second acetaldehyde',
      shortLabel: 'Add',
      explanation:
        'The enolate carbon attacks the carbonyl carbon of a second acetaldehyde. The π bond of that carbonyl breaks onto oxygen, giving an alkoxide. Water then protonates the alkoxide to the β-hydroxyaldehyde, the aldol addition product.',
      tutorHint: 'The new C–C bond is between the enolate α-carbon and the second carbonyl carbon.',
      energyIndex: 3,
      rds: true,
      octet: octet(
        [
          { name: 'enolate C', fc: '−1', electrons: '8', status: 'ok' },
          { name: 'acceptor C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Addition forges the β-hydroxyaldehyde skeleton after protonation by water.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'eo', x: 180, y: 120, el: 'O', lp: 3, charge: '−' },
          { id: 'ec', x: 230, y: 156, el: 'CH' },
          { id: 'ca', x: 250, y: 210, el: 'CH₂', charge: '−', highlight: 'source' },
          { id: 'c2', x: 400, y: 176, el: 'C', highlight: 'pi' },
          { id: 'h2', x: 400, y: 236, el: 'H' },
          { id: 'o2', x: 460, y: 140, el: 'O', lp: 2 },
          { id: 'm2', x: 400, y: 116, el: 'CH₃' },
        ],
        bonds: [
          { a: 'eo', b: 'ec', order: 2 },
          { a: 'ec', b: 'ca' },
          { a: 'c2', b: 'h2' },
          { a: 'c2', b: 'o2', order: 2 },
          { a: 'c2', b: 'm2' },
        ],
        arrows: [enolateAtk, carbonylPi],
        annotations: [{ x: 160, y: 56, text: 'aldol addition', tone: 'pi' }],
      },
      practice: practice('How does the new C–C bond form?', [
        correct('a', 'The enolate α-carbon attacks the second carbonyl carbon', [enolateAtk, carbonylPi]),
        wrong('b', 'HO⁻ adds to the second aldehyde as the aldol C–C step', [arrow('x', 130, 250, 260, 220, 400, 176, 'source')], 'Arrow Direction: Source → Sink', 'Hydroxide addition does not create the aldol carbon skeleton.'),
        wrong('c', 'H₃O⁺ is used to protonate the enolate before addition', [acidWrong], 'pH Discipline & Proton Transfer', 'Protonating the enolate would destroy the nucleophile. The medium is basic.'),
        wrong('d', 'The enolate oxygen attacks the second carbonyl', [arrow('x', 180, 120, 290, 80, 400, 140, 'source')], 'Regioselectivity', 'The carbon terminus of the enolate forms the new C–C bond in this aldol.'),
      ]),
    },
    {
      id: 'al-2',
      title: 'E1cb dehydration to crotonaldehyde',
      shortLabel: 'Condense',
      explanation:
        'With heat, HO⁻ removes the remaining α-hydrogen of the β-hydroxyaldehyde. The resulting enolate expels hydroxide and forms the conjugated alkene of crotonaldehyde. This is an E1cb dehydration: the leaving group departs from the conjugate base.',
      tutorHint: 'E1cb means deprotonate first, then lose HO⁻. Stay in base; do not switch to H₃O⁺.',
      energyIndex: 5,
      callout: 'Base-only condensation: HO⁻ removes the α-H. Drawing H₃O⁺ here mixes acid into a basic mechanism.',
      octet: octet(
        [
          { name: 'α-C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'departing HO⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'Dehydration gives the conjugated enal, crotonaldehyde.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'base', x: 130, y: 220, el: 'O', lp: 3, charge: '−', highlight: 'source' },
          { id: 'bh', x: 130, y: 270, el: 'H' },
          { id: 'ha', x: 230, y: 220, el: 'H', highlight: 'source' },
          { id: 'ca', x: 270, y: 176, el: 'CH' },
          { id: 'c', x: 340, y: 176, el: 'C' },
          { id: 'h', x: 340, y: 236, el: 'H' },
          { id: 'co', x: 400, y: 140, el: 'O', lp: 2 },
          { id: 'cb', x: 400, y: 220, el: 'CH' },
          { id: 'oh', x: 460, y: 250, el: 'OH', lp: 2, highlight: 'lg' },
          { id: 'me', x: 400, y: 290, el: 'CH₃' },
        ],
        bonds: [
          { a: 'base', b: 'bh' },
          { a: 'ca', b: 'ha' },
          { a: 'ca', b: 'c' },
          { a: 'c', b: 'h' },
          { a: 'c', b: 'co', order: 2 },
          { a: 'c', b: 'cb' },
          { a: 'cb', b: 'oh' },
          { a: 'cb', b: 'me' },
        ],
        arrows: [secondAbs, e1cb, ohLeave],
        annotations: [{ x: 160, y: 56, text: 'E1cb condensation', tone: 'lg' }],
      },
      practice: practice('How does the aldol condense?', [
        correct('a', 'HO⁻ removes the α-H, then HO⁻ leaves by E1cb', [secondAbs, e1cb, ohLeave]),
        wrong('b', 'H₃O⁺ protonates OH so water can leave', [acidWrong], 'pH Discipline & Proton Transfer', 'Acid-catalyzed dehydration is a different condition. This stepper stays in NaOH.'),
        wrong('c', 'The β-hydroxyaldehyde is always the final product', [], 'Regioselectivity', 'Heat drives condensation to crotonaldehyde.'),
        wrong('d', 'Hydroxide leaves before any deprotonation', [ohLeave], 'Octet Rule & Formal Charge', 'E1cb forms the enolate first. The leaving group departs from that conjugate base.'),
      ]),
    },
    {
      id: 'al-3',
      title: 'Product: crotonaldehyde',
      shortLabel: 'Product',
      explanation:
        'Crotonaldehyde is the conjugated condensation product. The new C=C bond sits between the original α-carbon and the carbon that carried OH.',
      tutorHint: 'Look for the conjugated enal: C=C–C=O.',
      energyIndex: 6,
      octet: octet(
        [
          { name: 'enal C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'carbonyl O', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Crotonaldehyde is neutral and conjugated.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 180, y: 176, el: 'CH₃' },
          { id: 'cb', x: 250, y: 176, el: 'CH' },
          { id: 'ca', x: 320, y: 176, el: 'CH' },
          { id: 'c', x: 390, y: 176, el: 'C' },
          { id: 'h', x: 390, y: 236, el: 'H' },
          { id: 'co', x: 450, y: 140, el: 'O', lp: 2 },
        ],
        bonds: [
          { a: 'me', b: 'cb' },
          { a: 'cb', b: 'ca', order: 2 },
          { a: 'ca', b: 'c' },
          { a: 'c', b: 'h' },
          { a: 'c', b: 'co', order: 2 },
        ],
        annotations: [{ x: 200, y: 56, text: 'crotonaldehyde', tone: 'ink' }],
      },
      practice: practice('Which product description is correct?', [
        correct('a', 'Crotonaldehyde from aldol condensation', []),
        wrong('b', 'The β-hydroxyaldehyde cannot dehydrate in base', [], 'Regioselectivity', 'E1cb dehydration is the condensation path in this stepper.'),
        wrong('c', 'The product is an acetal', [], 'pH Discipline & Proton Transfer', 'Acetals form in acid with alcohols. This reaction is a basic aldol.'),
        wrong('d', 'H₃O⁺ workup is a required mechanism step here', [], 'pH Discipline & Proton Transfer', 'The drawn mechanism stays in base. Acid is not used as a curved-arrow reagent.'),
      ]),
    },
  ],
}
