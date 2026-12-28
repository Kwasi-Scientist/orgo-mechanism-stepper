import type { Mechanism } from '../../chem/types'
import { arrow, correct, octet, practice, wrong } from '../helpers'

const protonate = arrow('fi-p', 250, 150, 310, 100, 368, 140, 'pi')
const hydronium = arrow('fi-h', 400, 140, 440, 100, 478, 140, 'lg')
const etohAtk = arrow('fi-n', 168, 220, 230, 250, 292, 200, 'source')
const waterLeave = arrow('fi-w', 340, 200, 390, 250, 430, 200, 'lg')
const deprot = arrow('fi-d', 500, 140, 450, 90, 400, 140, 'source')
const hydroxide = arrow('fi-oh', 560, 250, 450, 250, 340, 200, 'source')
const saponify = arrow('fi-s', 500, 220, 400, 200, 310, 176, 'source')

export const fischer: Mechanism = {
  id: 'fischer',
  family: 'Fischer',
  title: 'Fischer esterification: acetic acid + ethanol',
  subtitle: 'Acid-catalyzed addition to a tetrahedral intermediate, then loss of water',
  conditions: 'EtOH, catalytic H₂SO₄, heat; remove water',
  rateLaw: 'acid-catalyzed acyl substitution equilibrium',
  solventNote: 'Excess alcohol or removal of water drives the equilibrium toward ethyl acetate.',
  phDiscipline: 'Acid-only PADPED: protonate, add, deprotonate, protonate, eliminate, deprotonate. Never draw HO⁻.',
  energy: [
    { label: 'AcOH', energy: 18, kind: 'reactant' },
    { label: 'prot. TS', energy: 48, kind: 'ts' },
    { label: 'C=OH+', energy: 34, kind: 'intermediate' },
    { label: 'add TS', energy: 70, kind: 'ts' },
    { label: 'tetrahedral', energy: 42, kind: 'intermediate' },
    { label: 'elim. TS', energy: 68, kind: 'ts' },
    { label: 'EtOAc', energy: 12, kind: 'product' },
  ],
  steps: [
    {
      id: 'fi-0',
      title: 'Protonate the carboxylic acid carbonyl',
      shortLabel: 'Protonate',
      explanation:
        'Sulfuric acid or H₃O⁺ protonates the carbonyl oxygen of acetic acid. The protonated acid is electrophilic enough for ethanol to add. Fischer esterification is acid-catalyzed from the first step.',
      tutorHint: 'PADPED starts with Protonate. Do not start with ethoxide.',
      energyIndex: 1,
      callout: 'pH discipline: HO⁻ would deprotonate acetic acid and stop Fischer esterification. Saponification is a different, basic reaction.',
      octet: octet(
        [
          { name: 'carbonyl O', fc: '0', electrons: '8', status: 'ok' },
          { name: 'H₃O⁺', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Protonation activates the carbonyl toward alcohol addition.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 170, y: 176, el: 'CH₃' },
          { id: 'c', x: 250, y: 176, el: 'C', highlight: 'pi' },
          { id: 'oh', x: 250, y: 236, el: 'OH', lp: 2 },
          { id: 'o', x: 310, y: 140, el: 'O', lp: 2, highlight: 'pi' },
          { id: 'hh', x: 400, y: 140, el: 'H', highlight: 'source' },
          { id: 'w', x: 460, y: 140, el: 'O', lp: 1, charge: '+' },
          { id: 'hA', x: 500, y: 112, el: 'H' },
          { id: 'hB', x: 500, y: 168, el: 'H' },
        ],
        bonds: [
          { a: 'me', b: 'c' },
          { a: 'c', b: 'oh' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'hh', b: 'w' },
          { a: 'w', b: 'hA' },
          { a: 'w', b: 'hB' },
        ],
        arrows: [protonate, hydronium],
        annotations: [{ x: 160, y: 56, text: 'PADPED: protonate first', tone: 'lg' }],
      },
      practice: practice('Which arrow starts Fischer esterification?', [
        correct('a', 'Carbonyl π bond takes H from H₃O⁺', [protonate, hydronium]),
        wrong('b', 'HO⁻ deprotonates acetic acid', [hydroxide], 'pH Discipline & Proton Transfer', 'Hydroxide makes acetate, which is not electrophilic enough for Fischer esterification.'),
        wrong('c', 'Ethoxide attacks the neutral acid', [saponify], 'pH Discipline & Proton Transfer', 'Alkoxide plus a carboxylic acid is an acid–base reaction, not Fischer esterification.'),
        wrong('d', 'Ethanol attacks before any protonation', [etohAtk], 'Arrow Direction: Source → Sink', 'This stepper follows the acid-catalyzed path that protonates the carbonyl first.'),
      ]),
    },
    {
      id: 'fi-1',
      title: 'Ethanol adds: tetrahedral intermediate',
      shortLabel: 'Add',
      explanation:
        'Ethanol attacks the protonated carbonyl carbon. After proton transfer, the key tetrahedral intermediate has OH, OH, and OEt on the former carbonyl carbon. This is the Add step of PADPED.',
      tutorHint: 'The nucleophile is neutral ethanol, not ethoxide.',
      energyIndex: 3,
      rds: true,
      octet: octet(
        [
          { name: 'tetrahedral C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'EtOH O', fc: '+1', electrons: '8', status: 'ok' },
        ],
        'Addition creates the tetrahedral intermediate. Later proton transfers decide which oxygen leaves.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 170, y: 176, el: 'CH₃' },
          { id: 'c', x: 250, y: 176, el: 'C', charge: 'δ+', highlight: 'pi' },
          { id: 'oh', x: 250, y: 236, el: 'OH', lp: 2 },
          { id: 'o', x: 310, y: 140, el: 'OH', lp: 2, charge: '+' },
          { id: 'eo', x: 150, y: 250, el: 'O', lp: 2, highlight: 'source' },
          { id: 'eh', x: 110, y: 280, el: 'H' },
          { id: 'et', x: 150, y: 300, el: 'Et' },
        ],
        bonds: [
          { a: 'me', b: 'c' },
          { a: 'c', b: 'oh' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'eo', b: 'eh' },
          { a: 'eo', b: 'et' },
        ],
        arrows: [etohAtk],
      },
      practice: practice('How does the tetrahedral intermediate form?', [
        correct('a', 'Ethanol attacks the protonated carbonyl carbon', [etohAtk]),
        wrong('b', 'HO⁻ attacks the carbonyl', [saponify], 'pH Discipline & Proton Transfer', 'Hydroxide is the nucleophile in saponification, not Fischer esterification.'),
        wrong('c', 'Ethanol attacks the OH oxygen', [arrow('x', 150, 250, 200, 260, 250, 236, 'source')], 'Arrow Direction: Source → Sink', 'The electrophilic atom is the carbonyl carbon.'),
        wrong('d', 'Water leaves before ethanol adds', [waterLeave], 'Octet Rule & Formal Charge', 'The carboxylic acid must add the alcohol first. Water leaves from the tetrahedral intermediate.'),
      ]),
    },
    {
      id: 'fi-2',
      title: 'Protonate OH and eliminate water',
      shortLabel: 'Eliminate',
      explanation:
        'One OH of the tetrahedral intermediate is protonated, becoming H₂O⁺. Water then leaves and the carbonyl reforms as a protonated ester. Acid, not hydroxide, creates the leaving group.',
      tutorHint: 'The leaving group is water after protonation. Ethoxide is not expelled.',
      energyIndex: 5,
      callout: 'If HO⁻ is drawn removing H⁺ from the cationic tetrahedral intermediate, the mechanism has left acidic pH.',
      octet: octet(
        [
          { name: 'leaving O', fc: '+1', electrons: '8', status: 'ok' },
          { name: 'carbonyl C', fc: '0', electrons: '8', status: 'watch' },
        ],
        'Loss of water restores the carbonyl π bond of the protonated ester.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 170, y: 176, el: 'CH₃' },
          { id: 'c', x: 250, y: 176, el: 'C', highlight: 'pi' },
          { id: 'oh', x: 250, y: 236, el: 'OH', lp: 2 },
          { id: 'oet', x: 310, y: 140, el: 'OEt', lp: 2 },
          { id: 'w', x: 250, y: 116, el: 'OH₂', lp: 1, charge: '+', highlight: 'lg' },
        ],
        bonds: [
          { a: 'me', b: 'c' },
          { a: 'c', b: 'oh' },
          { a: 'c', b: 'oet' },
          { a: 'c', b: 'w' },
        ],
        arrows: [waterLeave, arrow('fi-pi', 250, 150, 280, 110, 300, 150, 'pi')],
      },
      practice: practice('Which group leaves the tetrahedral intermediate?', [
        correct('a', 'Water leaves after an OH is protonated', [waterLeave]),
        wrong('b', 'HO⁻ leaves from the unprotonated intermediate', [hydroxide], 'pH Discipline & Proton Transfer', 'Hydroxide is a poor leaving group. Acid protonates OH so water can leave.'),
        wrong('c', 'Ethanol leaves and acetic acid reforms as the productive finish', [arrow('x', 310, 140, 360, 90, 400, 140, 'lg')], 'Regioselectivity', 'Loss of ethanol is the reverse reaction. Removing water favors the ester.'),
        wrong('d', 'HO⁻ deprotonates the cationic intermediate', [deprot], 'pH Discipline & Proton Transfer', 'Use water or ethanol as the weak base, not hydroxide.'),
      ]),
    },
    {
      id: 'fi-3',
      title: 'Deprotonation gives ethyl acetate',
      shortLabel: 'Ester',
      explanation:
        'Water or ethanol removes the proton from the ester carbonyl oxygen. The product is ethyl acetate, and the acid catalyst is regenerated. The last PADPED step is Deprotonate.',
      tutorHint: 'The catalyst is not consumed. H₃O⁺ returns after the last deprotonation.',
      energyIndex: 6,
      callout: 'Acid-only finish: H₂O or EtOH removes H⁺. HO⁻ is a saponification reagent, not the Fischer workup of this step.',
      octet: octet(
        [
          { name: 'ester C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'ester O', fc: '0', electrons: '8', status: 'ok' },
        ],
        'Ethyl acetate is neutral and ready for isolation.',
      ),
      scene: {
        width: 720,
        height: 340,
        atoms: [
          { id: 'me', x: 170, y: 176, el: 'CH₃' },
          { id: 'c', x: 250, y: 176, el: 'C' },
          { id: 'o', x: 310, y: 140, el: 'O', lp: 2, charge: '+', highlight: 'lg' },
          { id: 'hh', x: 360, y: 112, el: 'H', highlight: 'source' },
          { id: 'oet', x: 250, y: 236, el: 'OEt', lp: 2 },
          { id: 'base', x: 470, y: 176, el: 'H₂O', lp: 2, highlight: 'source' },
        ],
        bonds: [
          { a: 'me', b: 'c' },
          { a: 'c', b: 'o', order: 2 },
          { a: 'o', b: 'hh' },
          { a: 'c', b: 'oet' },
        ],
        arrows: [deprot],
        annotations: [{ x: 160, y: 56, text: 'ethyl acetate after deprotonation', tone: 'ink' }],
      },
      practice: practice('How is the neutral ester obtained?', [
        correct('a', 'Water removes H⁺ from the protonated ester', [deprot]),
        wrong('b', 'HO⁻ is added to neutralize the mixture as a mechanism step', [hydroxide], 'pH Discipline & Proton Transfer', 'Hydroxide would saponify the ester. The mechanism finishes with a weak base already present.'),
        wrong('c', 'The tetrahedral intermediate is the isolated product', [], 'Octet Rule & Formal Charge', 'Loss of water and deprotonation give the ester.'),
        wrong('d', 'The product is acetate from saponification', [], 'pH Discipline & Proton Transfer', 'Fischer conditions are acidic. Acetate is the basic-hydrolysis product.'),
      ]),
    },
  ],
}
