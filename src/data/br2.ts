import type { Mechanism } from '../chem/types'
import { arrow, correct, octet, practice, wrong } from './helpers'

const piToBr = arrow('br2-pi', 292, 128, 350, 78, 408, 112, 'pi')
const brbr = arrow('br2-lv', 456, 112, 500, 78, 538, 112, 'lg')
const antiOpen = arrow('br2-anti', 500, 268, 420, 300, 338, 230, 'source')
const synOpen = arrow('br2-syn', 500, 88, 420, 60, 338, 120, 'source')

const ringStart = [
  { id: 'c1', x: 250, y: 140, el: 'C', highlight: 'pi' as const },
  { id: 'c2', x: 330, y: 140, el: 'C', highlight: 'pi' as const },
  { id: 'c3', x: 378, y: 210, el: 'CH₂' },
  { id: 'c4', x: 330, y: 280, el: 'CH₂' },
  { id: 'c5', x: 250, y: 280, el: 'CH₂' },
  { id: 'c6', x: 202, y: 210, el: 'CH₂' },
]

const ringBonds = [
  { a: 'c1', b: 'c2', order: 2 as const },
  { a: 'c2', b: 'c3' },
  { a: 'c3', b: 'c4' },
  { a: 'c4', b: 'c5' },
  { a: 'c5', b: 'c6' },
  { a: 'c6', b: 'c1' },
]

const bromoniumAtoms = [
  { id: 'c1', x: 250, y: 168, el: 'C' },
  { id: 'c2', x: 330, y: 168, el: 'C' },
  { id: 'c3', x: 378, y: 238, el: 'CH₂' },
  { id: 'c4', x: 330, y: 308, el: 'CH₂' },
  { id: 'c5', x: 250, y: 308, el: 'CH₂' },
  { id: 'c6', x: 202, y: 238, el: 'CH₂' },
  { id: 'br1', x: 290, y: 96, el: 'Br', lp: 2, charge: '+' as const, highlight: 'pi' as const },
  { id: 'br2', x: 520, y: 188, el: 'Br', lp: 4, charge: '−' as const },
]

const bromoniumBonds = [
  { a: 'c1', b: 'c2' },
  { a: 'c2', b: 'c3' },
  { a: 'c3', b: 'c4' },
  { a: 'c4', b: 'c5' },
  { a: 'c5', b: 'c6' },
  { a: 'c6', b: 'c1' },
  { a: 'c1', b: 'br1' },
  { a: 'c2', b: 'br1' },
]

export const br2: Mechanism = {
  id: 'br2',
  family: 'EA',
  title: 'Electrophilic addition: Br₂ + cyclohexene',
  subtitle: 'Bromonium ion, then anti ring-opening',
  conditions: 'Br₂, inert solvent',
  rateLaw: 'electrophilic addition via cyclic bromonium ion',
  solventNote: 'The bridged bromonium ion blocks one face, so Br⁻ opens the ring from the backside.',
  energy: [
    { label: 'alkene', energy: 16, kind: 'reactant' },
    { label: 'TS1', energy: 78, kind: 'ts' },
    { label: 'bromonium', energy: 48, kind: 'intermediate' },
    { label: 'TS2', energy: 64, kind: 'ts' },
    { label: 'dibromide', energy: 8, kind: 'product' },
  ],
  steps: [
    {
      id: 'br2-0',
      title: 'Cyclohexene and Br₂',
      shortLabel: 'Start',
      explanation:
        'The π bond polarizes Br₂. The nearer bromine becomes electrophilic. A cyclic bromonium ion will form instead of an open carbocation.',
      tutorHint: 'Watch for the three-membered bromonium ring in the next valley.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'alkene C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br₂', fc: '0', electrons: '8 each', status: 'ok' },
        ],
        'Both reagents are octet-complete. The π bond is the nucleophile.',
      ),
      scene: {
        width: 640,
        height: 360,
        atoms: [
          ...ringStart,
          { id: 'br1', x: 430, y: 112, el: 'Br', lp: 3, charge: 'δ+' },
          { id: 'br2', x: 510, y: 112, el: 'Br', lp: 3, charge: 'δ−', highlight: 'lg' },
        ],
        bonds: [...ringBonds, { a: 'br1', b: 'br2' }],
        annotations: [{ x: 230, y: 48, text: 'cyclohexene + Br₂', tone: 'ink' }],
      },
      practice: practice('Which arrow starts bromination?', [
        correct('a', 'π bond attacks the nearer Br of Br₂', [piToBr]),
        wrong('b', 'Br⁻ attacks the alkene first', [antiOpen], 'Arrow Direction: Source → Sink', 'There is no free Br⁻ yet. The alkene attacks Br₂, and the Br–Br bond breaks.'),
        wrong('c', 'Arrow starts on Br and points into the π bond', [arrow('x', 430, 112, 360, 80, 300, 130, 'source')], 'Arrow Direction: Source → Sink', 'The π electrons are the source. Bromine is the electrophile.'),
        wrong('d', 'Form an open 2° carbocation immediately', [], 'Carbocation Stability & Rearrangements', 'Bromination of a simple alkene goes through a bridged bromonium ion, which explains anti addition.'),
      ]),
    },
    {
      id: 'br2-1',
      title: 'π attack and Br–Br cleavage',
      shortLabel: 'Attack',
      explanation:
        'The π bond attacks the nearer bromine while the Br–Br bond breaks. Both alkene carbons begin bonding to that bromine.',
      tutorHint: 'The blue arrow starts in the C=C π bond, not on bromine.',
      energyIndex: 1,
      rds: true,
      octet: octet(
        [
          { name: 'Br', fc: 'forming +', electrons: 'bridging', status: 'watch' },
          { name: 'Br', fc: 'forming −', electrons: 'leaving', status: 'ok' },
        ],
        'The Br–Br pair leaves onto the far bromine as the bridge forms.',
      ),
      scene: {
        width: 640,
        height: 360,
        atoms: [
          ...ringStart,
          { id: 'br1', x: 430, y: 112, el: 'Br', lp: 3, charge: 'δ+' },
          { id: 'br2', x: 510, y: 112, el: 'Br', lp: 3, charge: 'δ−', highlight: 'lg' },
        ],
        bonds: [...ringBonds, { a: 'br1', b: 'br2' }],
        arrows: [piToBr, brbr],
        annotations: [{ x: 230, y: 48, text: 'π bond attacks Br', tone: 'pi' }],
      },
      practice: practice('The bromonium ion is forming. Which arrows are required?', [
        correct('a', 'π bond to Br, and Br–Br onto the far Br', [piToBr, brbr]),
        wrong('b', 'Br⁻ attacks the alkene first', [antiOpen], 'Arrow Direction: Source → Sink', 'There is no free Br⁻ yet. The alkene attacks Br₂, and the Br–Br bond breaks.'),
        wrong('c', 'Arrow starts on Br and points into the π bond', [arrow('x', 430, 112, 360, 80, 300, 130, 'source')], 'Arrow Direction: Source → Sink', 'The π electrons are the source. Bromine is the electrophile.'),
        wrong('d', 'Form an open 2° carbocation immediately', [], 'Carbocation Stability & Rearrangements', 'Bromination of a simple alkene goes through a bridged bromonium ion, which explains anti addition.'),
      ]),
    },
    {
      id: 'br2-2',
      title: 'Cyclic bromonium ion intermediate',
      shortLabel: 'Bridge',
      explanation:
        'Both alkene carbons bond to the same bromine, giving a cyclic bromonium ion with Br⁺ character. The ring is the intermediate valley.',
      tutorHint: 'The intermediate is a three-membered ring, not a planar carbocation.',
      energyIndex: 2,
      octet: octet(
        [
          { name: 'Br+', fc: '+1', electrons: '8', status: 'ok' },
          { name: 'Br⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'The bridging bromine has a full octet and a positive formal charge. The ring is the intermediate valley.',
      ),
      scene: {
        width: 640,
        height: 380,
        atoms: bromoniumAtoms,
        bonds: bromoniumBonds,
        annotations: [{ x: 214, y: 48, text: 'cyclic bromonium ion', tone: 'pi' }],
      },
      practice: practice('The bromonium ion is formed. How does Br⁻ open it?', [
        correct('a', 'Backside anti attack on one ring carbon', [antiOpen]),
        wrong('b', 'Syn attack on the same face as the bridging Br', [synOpen], 'Stereochemistry & Geometry', 'The bridging bromine blocks that face. Opening is backside and anti.'),
        wrong('c', 'Arrow starts on Br+ toward Br⁻', [arrow('x', 300, 96, 400, 70, 500, 160, 'source')], 'Arrow Direction: Source → Sink', 'Br⁻ is the nucleophile. The arrow starts on a bromide lone pair.'),
        wrong('d', 'Open to a free carbocation, then capture', [], 'Carbocation Stability & Rearrangements', 'A free cation would scramble stereochemistry. The bromonium ion enforces anti addition.'),
      ]),
    },
    {
      id: 'br2-3',
      title: 'Anti ring-opening',
      shortLabel: 'Open',
      explanation:
        'Br⁻ attacks one carbon from the face opposite the bridge. The C–Br+ bond breaks toward the bridging bromine. The two C–Br bonds end up trans.',
      tutorHint: 'Anti opening is the stereochemical signature of bromonium chemistry.',
      energyIndex: 3,
      octet: octet(
        [
          { name: 'C–Br', fc: '0', electrons: '8', status: 'ok' },
          { name: 'bridge Br', fc: 'returning to 0', electrons: '8', status: 'ok' },
        ],
        'Backside attack restores neutral bromine and keeps both carbons octet-complete.',
      ),
      scene: {
        width: 640,
        height: 380,
        atoms: [
          ...bromoniumAtoms.filter((atom) => atom.id !== 'br2'),
          { id: 'br2', x: 520, y: 280, el: 'Br', lp: 4, charge: '−', highlight: 'source' },
        ],
        bonds: bromoniumBonds,
        arrows: [antiOpen, arrow('br2-open', 310, 140, 290, 118, 290, 108, 'lg')],
        annotations: [{ x: 390, y: 348, text: 'backside anti attack', tone: 'source' }],
      },
      practice: practice('Which opening geometry is required?', [
        correct('a', 'Anti attack, giving trans dibromide', [antiOpen]),
        wrong('b', 'Syn attack, giving cis dibromide', [synOpen], 'Stereochemistry & Geometry', 'Syn opening would require attack on the blocked face and is not the bromonium path.'),
        wrong('c', 'Br⁻ attacks the bridging Br+', [arrow('x', 500, 176, 400, 80, 300, 108, 'source')], 'Arrow Direction: Source → Sink', 'The nucleophile attacks carbon, opening the strained ring.'),
        wrong('d', 'Both bromines add from the top face', [synOpen], 'Stereochemistry & Geometry', 'The product is a pair of trans enantiomers, not a cis dibromide.'),
      ]),
    },
    {
      id: 'br2-4',
      title: 'trans-1,2-Dibromocyclohexane enantiomers',
      shortLabel: 'Product',
      explanation:
        'Anti addition gives trans-1,2-dibromocyclohexane. Attack at either ring carbon produces a pair of enantiomers.',
      tutorHint: 'One Br is on a wedge and the other on a dash: trans.',
      energyIndex: 4,
      octet: octet(
        [
          { name: 'C–Br', fc: '0', electrons: '8', status: 'ok' },
          { name: 'C–Br', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Both bromine atoms are neutral. The trans relationship is the stereochemical result of anti opening.',
      ),
      scene: {
        width: 680,
        height: 380,
        atoms: [
          { id: 'c1', x: 170, y: 160, el: 'C' },
          { id: 'c2', x: 250, y: 160, el: 'C' },
          { id: 'c3', x: 298, y: 230, el: 'CH₂' },
          { id: 'c4', x: 250, y: 300, el: 'CH₂' },
          { id: 'c5', x: 170, y: 300, el: 'CH₂' },
          { id: 'c6', x: 122, y: 230, el: 'CH₂' },
          { id: 'brA', x: 170, y: 88, el: 'Br', lp: 3 },
          { id: 'brB', x: 250, y: 88, el: 'Br', lp: 3 },
          { id: 'd1', x: 450, y: 160, el: 'C' },
          { id: 'd2', x: 530, y: 160, el: 'C' },
          { id: 'd3', x: 578, y: 230, el: 'CH₂' },
          { id: 'd4', x: 530, y: 300, el: 'CH₂' },
          { id: 'd5', x: 450, y: 300, el: 'CH₂' },
          { id: 'd6', x: 402, y: 230, el: 'CH₂' },
          { id: 'brC', x: 450, y: 88, el: 'Br', lp: 3 },
          { id: 'brD', x: 530, y: 88, el: 'Br', lp: 3 },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4' },
          { a: 'c4', b: 'c5' },
          { a: 'c5', b: 'c6' },
          { a: 'c6', b: 'c1' },
          { a: 'c1', b: 'brA', kind: 'wedge' },
          { a: 'c2', b: 'brB', kind: 'dash' },
          { a: 'd1', b: 'd2' },
          { a: 'd2', b: 'd3' },
          { a: 'd3', b: 'd4' },
          { a: 'd4', b: 'd5' },
          { a: 'd5', b: 'd6' },
          { a: 'd6', b: 'd1' },
          { a: 'd1', b: 'brC', kind: 'dash' },
          { a: 'd2', b: 'brD', kind: 'wedge' },
        ],
        annotations: [
          { x: 140, y: 48, text: 'enantiomer A', tone: 'ink' },
          { x: 420, y: 48, text: 'enantiomer B', tone: 'ink' },
          { x: 200, y: 356, text: 'trans-1,2-dibromocyclohexane pair', tone: 'pi' },
        ],
      },
      practice: practice('What is the stereochemical result?', [
        correct('a', 'Racemic trans-1,2-dibromocyclohexane', []),
        wrong('b', 'cis-1,2-dibromocyclohexane only', [], 'Stereochemistry & Geometry', 'Anti opening gives trans, not cis, dibromide.'),
        wrong('c', 'A single enantiomer from syn attack', [], 'Stereochemistry & Geometry', 'Both faces of the original alkene can form the bromonium ion, so both enantiomers appear.'),
        wrong('d', 'An open carbocation that racemizes later', [], 'Carbocation Stability & Rearrangements', 'The bridged ion, not a free cation, controls the anti stereochemistry.'),
      ]),
    },
  ],
}
