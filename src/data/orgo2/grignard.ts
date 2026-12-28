import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const methylAttack = arrow('gr-1', 168, 176, 230, 118, 292, 168, 'source')
const carbonylPi = arrow('gr-2', 318, 148, 360, 108, 392, 148, 'pi')
const waterKill = arrow('gr-w', 500, 220, 430, 250, 360, 210, 'source')
const alkoxideProt = arrow('gr-3', 500, 140, 450, 100, 400, 140, 'source')
const hydroniumBreak = arrow('gr-4', 430, 168, 470, 210, 510, 176, 'lg')

export const grignard: Mechanism = {
  id: 'grignard',
  family: 'Grignard',
  title: 'Grignard addition: acetone + CH₃MgBr',
  subtitle: 'Anhydrous carbonyl addition, then H₃O⁺ workup to tert-butanol',
  conditions: 'Step 1: CH₃MgBr, anhydrous ether. Step 2: H₃O⁺ workup',
  rateLaw: 'nucleophilic addition of the polarized C–Mg bond',
  solventNote: 'The first step must stay dry. Water or alcohol would protonate the Grignard reagent.',
  phDiscipline: 'Step 1 is anhydrous and strongly basic/nucleophilic. Acid appears only in the separate workup.',
  energy: [
    { label: 'acetone', energy: 20, kind: 'reactant' },
    { label: 'add TS', energy: 72, kind: 'ts' },
    { label: 'alkoxide', energy: 28, kind: 'intermediate' },
    { label: 'H₃O⁺', energy: 40, kind: 'ts' },
    { label: 't-BuOH', energy: 10, kind: 'product' },
  ],
  steps: [
    {
      id: 'gr-0',
      title: 'Acetone and methylmagnesium bromide',
      shortLabel: 'Start',
      explanation:
        'The C–Mg bond is polarized with carbon δ− and magnesium δ+. Acetone’s carbonyl carbon is δ+. The methyl group will attack that carbon. The flask must be anhydrous.',
      tutorHint: 'Find the nucleophilic carbon attached to Mg, then the electrophilic carbonyl carbon.',
      energyIndex: 0,
      callout: 'Do not add H₃O⁺ or water in this step. Either one would destroy CH₃MgBr and release methane.',
      octet: octet(
        [
          { name: 'CH₃ of RMgX', fc: 'δ−', electrons: '8', status: 'ok' },
          { name: 'carbonyl C', fc: '0', electrons: '8', status: 'ok' },
        ],
        'The Grignard carbon is the nucleophile. The carbonyl carbon is the electrophile.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'mgc', x: 150, y: 176, el: 'CH₃', charge: 'δ−', highlight: 'source' },
          { id: 'mg', x: 150, y: 236, el: 'MgBr', charge: 'δ+' },
          { id: 'c', x: 320, y: 176, el: 'C', charge: 'δ+', highlight: 'pi' },
          { id: 'o', x: 380, y: 140, el: 'O', lp: 2, charge: 'δ−' },
          { id: 'm1', x: 270, y: 128, el: 'CH₃' },
          { id: 'm2', x: 270, y: 224, el: 'CH₃' },
        ],
        bonds: [
          { a: 'mgc', b: 'mg' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'm1' },
          { a: 'c', b: 'm2' },
        ],
        annotations: [{ x: 140, y: 56, text: 'anhydrous addition', tone: 'source' }],
      },
      practice: practice('Which arrow starts Grignard addition?', [
        correct('a', 'The CH₃–Mg bond attacks the carbonyl carbon', [methylAttack]),
        wrong('b', 'Water protonates acetone first', [waterKill], 'pH Discipline & Proton Transfer', 'The addition is run anhydrous. Water would quench the Grignard reagent.'),
        wrong('c', 'The carbonyl oxygen attacks magnesium only, with no C–C bond', [arrow('x', 380, 140, 260, 90, 150, 200, 'source')], 'Arrow Direction: Source → Sink', 'Oxygen may coordinate Mg, but the product-forming arrow is methyl attack on the carbonyl carbon.'),
        wrong('d', 'Acetone attacks the methyl carbon', [arrow('x', 320, 176, 230, 118, 150, 176, 'pi')], 'Arrow Direction: Source → Sink', 'The Grignard carbon is the nucleophile. Acetone is the electrophile.'),
      ]),
    },
    {
      id: 'gr-1',
      title: 'Addition gives a tetrahedral alkoxide',
      shortLabel: 'Add',
      explanation:
        'The methyl group adds to the carbonyl carbon and the π bond breaks onto oxygen. The first product is a magnesium alkoxide of tert-butanol, still in the anhydrous flask.',
      tutorHint: 'Two arrows: C–Mg bond to carbonyl C, and C=O π bond onto O.',
      energyIndex: 1,
      rds: true,
      octet: octet(
        [
          { name: 'former carbonyl C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'alkoxide O', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'Addition creates a tetrahedral alkoxide. The alcohol appears only after workup.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'mgc', x: 150, y: 176, el: 'CH₃', charge: 'δ−', highlight: 'source' },
          { id: 'mg', x: 150, y: 236, el: 'MgBr', charge: 'δ+' },
          { id: 'c', x: 320, y: 176, el: 'C', charge: 'δ+', highlight: 'pi' },
          { id: 'o', x: 380, y: 140, el: 'O', lp: 2, charge: 'δ−' },
          { id: 'm1', x: 270, y: 128, el: 'CH₃' },
          { id: 'm2', x: 270, y: 224, el: 'CH₃' },
        ],
        bonds: [
          { a: 'mgc', b: 'mg' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'c', b: 'm1' },
          { a: 'c', b: 'm2' },
        ],
        arrows: [methylAttack, carbonylPi],
        annotations: [{ x: 250, y: 300, text: 'tetrahedral alkoxide after addition', tone: 'pi' }],
      },
      practice: practice('What is the immediate addition product?', [
        correct('a', 'A magnesium alkoxide after C–C bond formation', [methylAttack, carbonylPi]),
        wrong('b', 'tert-Butanol is already fully formed before workup', [], 'Octet Rule & Formal Charge', 'The first product is an alkoxide. Acid workup is required to protonate oxygen.'),
        wrong('c', 'The Grignard reagent deprotonates acetone', [arrow('x', 150, 176, 200, 90, 270, 128, 'source')], 'Regioselectivity', 'Acetone has α-hydrogens, but the featured path with CH₃MgBr is carbonyl addition.'),
        wrong('d', 'H₃O⁺ is added together with CH₃MgBr', [alkoxideProt], 'pH Discipline & Proton Transfer', 'Acid and Grignard reagent are incompatible in the same flask.'),
      ]),
    },
    {
      id: 'gr-2',
      title: 'H₃O⁺ workup protonates the alkoxide',
      shortLabel: 'Workup',
      explanation:
        'After the addition is complete, aqueous acid is added. The alkoxide oxygen takes a proton from H₃O⁺, and the O–H bond of hydronium breaks onto oxygen. The product is tert-butanol.',
      tutorHint: 'Workup is a separate step. The arrow starts on the alkoxide lone pair and ends at H of H₃O⁺.',
      energyIndex: 3,
      callout: 'Acid is used only now. Drawing H₃O⁺ on the first step is a common exam error.',
      octet: octet(
        [
          { name: 'alcohol O', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₃O⁺', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Protonation converts the alkoxide into the neutral tertiary alcohol.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'c', x: 300, y: 176, el: 'C' },
          { id: 'o', x: 360, y: 140, el: 'O', lp: 3, charge: '−', highlight: 'source' },
          { id: 'me', x: 240, y: 176, el: 'CH₃' },
          { id: 'm1', x: 300, y: 116, el: 'CH₃' },
          { id: 'm2', x: 300, y: 236, el: 'CH₃' },
          { id: 'hh', x: 430, y: 140, el: 'H', highlight: 'pi' },
          { id: 'oh', x: 490, y: 140, el: 'O', lp: 1, charge: '+' },
          { id: 'hA', x: 530, y: 112, el: 'H' },
          { id: 'hB', x: 530, y: 168, el: 'H' },
        ],
        bonds: [
          { a: 'c', b: 'o' },
          { a: 'c', b: 'me' },
          { a: 'c', b: 'm1' },
          { a: 'c', b: 'm2' },
          { a: 'hh', b: 'oh' },
          { a: 'oh', b: 'hA' },
          { a: 'oh', b: 'hB' },
        ],
        arrows: [alkoxideProt, hydroniumBreak],
        annotations: [{ x: 230, y: 56, text: 'separate H₃O⁺ workup', tone: 'lg' }],
      },
      practice: practice('How is the alcohol liberated?', [
        correct('a', 'H₃O⁺ protonates the alkoxide in a separate workup', [alkoxideProt, hydroniumBreak]),
        wrong('b', 'HO⁻ protonates the alkoxide', [arrow('x', 500, 220, 430, 200, 360, 140, 'source')], 'pH Discipline & Proton Transfer', 'Hydroxide cannot protonate an alkoxide. The workup acid is H₃O⁺.'),
        wrong('c', 'The alkoxide is left as the isolated product', [], 'Octet Rule & Formal Charge', 'The isolated organic product after workup is tert-butanol.'),
        wrong('d', 'Water is added before the Grignard reagent', [waterKill], 'pH Discipline & Proton Transfer', 'Water is added only after addition is complete.'),
      ]),
    },
    {
      id: 'gr-3',
      title: 'Product: tert-butanol',
      shortLabel: 'Product',
      explanation:
        'Acetone plus one methyl group from CH₃MgBr gives a tertiary alcohol after workup. The new carbon–carbon bond is the methyl–carbonyl connection.',
      tutorHint: 'Count three methyl groups on the carbinol carbon.',
      energyIndex: 4,
      octet: octet(
        [
          { name: 'carbinol C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'OH', fc: '0', electrons: '8', status: 'ok' },
        ],
        'tert-Butanol is neutral and octet-complete.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'c', x: 300, y: 176, el: 'C' },
          { id: 'o', x: 360, y: 140, el: 'OH', lp: 2 },
          { id: 'me', x: 240, y: 176, el: 'CH₃' },
          { id: 'm1', x: 300, y: 116, el: 'CH₃' },
          { id: 'm2', x: 300, y: 236, el: 'CH₃' },
        ],
        bonds: [
          { a: 'c', b: 'o' },
          { a: 'c', b: 'me' },
          { a: 'c', b: 'm1' },
          { a: 'c', b: 'm2' },
        ],
        annotations: [{ x: 230, y: 56, text: 'tert-butanol', tone: 'ink' }],
      },
      practice: practice('Which product description is correct?', [
        correct('a', 'tert-Butanol after anhydrous addition and acid workup', []),
        wrong('b', 'The product is methane from premature protonation', [], 'pH Discipline & Proton Transfer', 'Methane would mean the Grignard reagent was quenched before addition.'),
        wrong('c', 'The product is an acetal', [], 'Regioselectivity', 'Acetone plus CH₃MgBr gives a tertiary alcohol, not an acetal.'),
        wrong('d', 'The carbonyl remains and a methyl adds to oxygen', [], 'Arrow Direction: Source → Sink', 'The nucleophile adds to carbon. Oxygen becomes OH after workup.'),
      ]),
    },
  ],
}
