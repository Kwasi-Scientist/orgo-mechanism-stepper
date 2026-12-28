import type { MechStep, Mechanism } from '../chem/types'
import { arrow, correct, octet, practice, wrong } from './helpers'

const betaAbs = arrow('e2-bh', 168, 150, 214, 108, 268, 128, 'source')
const piForm = arrow('e2-pi', 292, 150, 318, 118, 348, 150, 'pi')
const lgLeave = arrow('e2-lg', 392, 176, 438, 128, 484, 168, 'lg')
const alphaAbs = arrow('e2-ah', 168, 176, 240, 176, 312, 176, 'source')
const synAbs = arrow('e2-syn', 430, 96, 390, 70, 348, 120, 'source')

const startScene = {
  width: 860,
  height: 360,
  atoms: [
    { id: 'c1', x: 248, y: 118, el: 'CH₃', highlight: 'source' as const },
    { id: 'hb', x: 196, y: 96, el: 'H', highlight: 'source' as const },
    { id: 'c2', x: 312, y: 176, el: 'C', highlight: 'pi' as const },
    { id: 'h', x: 312, y: 248, el: 'H' },
    { id: 'c3', x: 248, y: 236, el: 'CH₂' },
    { id: 'c4', x: 188, y: 268, el: 'CH₃' },
    { id: 'br', x: 404, y: 176, el: 'Br', lp: 3, highlight: 'lg' as const },
    { id: 'o', x: 132, y: 176, el: 'O', lp: 3, charge: '−' as const, highlight: 'source' as const },
  ],
  bonds: [
    { a: 'c1', b: 'c2' },
    { a: 'c1', b: 'hb', kind: 'dash' as const },
    { a: 'c2', b: 'h' },
    { a: 'c2', b: 'c3' },
    { a: 'c3', b: 'c4' },
    { a: 'c2', b: 'br', kind: 'wedge' as const },
  ],
  annotations: [
    { x: 176, y: 64, text: 'β-H', tone: 'source' as const },
    { x: 392, y: 148, text: 'anti 180°', tone: 'pi' as const },
  ],
  newman: {
    frontLabel: 'C2',
    rearLabel: 'C1',
    front: [
      { angle: 180, label: 'Br', tone: 'lg' as const },
      { angle: 60, label: 'Et' },
      { angle: 300, label: 'H' },
    ],
    rear: [
      { angle: 0, label: 'H', tone: 'source' as const },
      { angle: 120, label: 'H' },
      { angle: 240, label: 'H' },
    ],
    caption: 'β-H anti to Br',
  },
}

function zaitsevSteps(): MechStep[] {
  return [
    {
      id: 'e2z-0',
      title: '2-Bromobutane with ethoxide: anti-periplanar setup',
      shortLabel: 'Start',
      explanation:
        'EtO⁻ is a small strong base. The reactive conformation places a C3 β-H anti-periplanar (180°) to Br. That geometry leads to the more substituted Zaitsev alkene.',
      tutorHint: 'Find a β-H, not the α-H on the carbon bearing Br. Check the Newman 180° alignment.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'C2', fc: '0', electrons: '8', status: 'ok' },
          { name: 'EtO⁻', fc: '−1', electrons: '8', status: 'ok' },
          { name: 'Br', fc: '0', electrons: '8', status: 'ok' },
        ],
        'All atoms are octet-complete. E2 still proceeds because the base is strong and the C–Br bond can break as the π bond forms.',
      ),
      scene: startScene,
      practice: practice('Ethoxide is ready. Which hydrogen should the base remove?', [
        correct('a', 'Anti-periplanar β-H on C3', [betaAbs]),
        wrong('b', 'The α-H on C2', [alphaAbs], 'Regioselectivity', 'E2 removes a β-H. The hydrogen on the carbon bearing Br is an α-H and does not give the alkene.'),
        wrong('c', 'A syn β-H on the same face as Br', [synAbs], 'Stereochemistry & Geometry', 'E2 requires anti-periplanar geometry, about 180° between β-H and the leaving group.'),
        wrong('d', 'Arrow starts on Br toward the base', [arrow('x', 404, 176, 280, 80, 150, 150, 'lg')], 'Arrow Direction: Source → Sink', 'The base lone pair is the source. Bromine is the leaving-group sink, not the start of the first arrow.'),
      ]),
    },
    {
      id: 'e2z-1',
      title: 'Concerted E2: three arrows at once',
      shortLabel: 'E2 ‡',
      explanation:
        'EtO⁻ abstracts the anti β-H, the C–H pair becomes the π bond, and Br leaves, all in one transition state. No carbocation forms.',
      tutorHint: 'Three arrows: base to H, C–H to π, C–Br onto Br.',
      energyIndex: 1,
      rds: true,
      octet: octet(
        [
          { name: 'C2/C3', fc: '0', electrons: 'π forming', status: 'ok' },
          { name: 'Br', fc: 'δ−', electrons: 'leaving', status: 'ok' },
        ],
        'Because the π bond forms as Br leaves, carbon never becomes a sextet carbocation.',
      ),
      scene: {
        ...startScene,
        arrows: [betaAbs, piForm, lgLeave],
        annotations: [
          { x: 250, y: 64, text: 'concerted E2 ‡', tone: 'lg' },
          { x: 392, y: 148, text: 'anti 180°', tone: 'pi' },
        ],
      },
      practice: practice('Which set of arrows is the concerted E2 step?', [
        correct('a', 'Base to β-H, C–H to π, C–Br onto Br', [betaAbs, piForm, lgLeave]),
        wrong('b', 'Only Br leaves, then the base acts', [lgLeave], 'Carbocation Stability & Rearrangements', 'That stepwise path is E1. E2 has no carbocation intermediate.'),
        wrong('c', 'Base removes the α-H', [alphaAbs, piForm, lgLeave], 'Regioselectivity', 'Removing the α-H does not create the C2–C3 π bond required for 2-butene.'),
        wrong('d', 'π electrons attack the base', [arrow('x', 330, 150, 240, 90, 150, 150, 'pi')], 'Arrow Direction: Source → Sink', 'The alkene is the product. The π bond is formed from the C–H pair, not used as a nucleophile here.'),
      ]),
    },
    {
      id: 'e2z-2',
      title: 'Zaitsev product: trans-2-butene',
      shortLabel: 'Zaitsev',
      explanation:
        'The more substituted alkene is major with a small strong base. Anti-periplanar elimination of 2-bromobutane gives trans-2-butene as the favored stereoisomer, plus EtOH and Br⁻.',
      tutorHint: 'Zaitsev: more substituted alkene. Hofmann appears when the base is bulky.',
      energyIndex: 2,
      octet: octet(
        [
          { name: 'alkene C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'The alkene carbons have full octets. Bromide left with the C–Br pair.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 220, y: 140, el: 'CH₃' },
          { id: 'c2', x: 290, y: 176, el: 'C' },
          { id: 'h2', x: 290, y: 236, el: 'H' },
          { id: 'c3', x: 370, y: 140, el: 'C' },
          { id: 'h3', x: 370, y: 80, el: 'H' },
          { id: 'c4', x: 440, y: 176, el: 'CH₃' },
          { id: 'br', x: 540, y: 176, el: 'Br', lp: 4, charge: '−' },
        ],
        bonds: [
          { a: 'c1', b: 'c2' },
          { a: 'c2', b: 'h2' },
          { a: 'c2', b: 'c3', order: 2 },
          { a: 'c3', b: 'h3' },
          { a: 'c3', b: 'c4' },
        ],
        annotations: [{ x: 250, y: 64, text: 'trans-2-butene (Zaitsev)', tone: 'pi' }],
      },
      practice: practice('Ethoxide was the base. Which product statement is right?', [
        correct('a', 'Major product is trans-2-butene', []),
        wrong('b', 'Major product is 1-butene', [], 'Regioselectivity', '1-Butene is the Hofmann alkene. A small base such as EtO⁻ prefers the more substituted Zaitsev alkene.'),
        wrong('c', 'The product is cis-2-butene only', [], 'Stereochemistry & Geometry', 'Anti-periplanar elimination from the staggered conformation favors trans-2-butene.'),
        wrong('d', 'A carbocation must still be deprotonated', [], 'Carbocation Stability & Rearrangements', 'E2 is concerted. There is no carbocation left to finish.'),
      ]),
    },
  ]
}

function hofmannSteps(): MechStep[] {
  const hofStart = {
    ...startScene,
    atoms: startScene.atoms.map((atom) =>
      atom.id === 'o' ? { ...atom, el: 'O', charge: '−' as const } : atom,
    ),
    annotations: [
      { x: 168, y: 64, text: 't-BuO⁻ bulky', tone: 'source' as const },
      { x: 132, y: 318, text: 'C1 β-H more open', tone: 'pi' as const },
    ],
    newman: {
      frontLabel: 'C2',
      rearLabel: 'C1',
      front: [
        { angle: 180, label: 'Br', tone: 'lg' as const },
        { angle: 60, label: 'Et' },
        { angle: 300, label: 'H' },
      ],
      rear: [
        { angle: 0, label: 'H', tone: 'source' as const },
        { angle: 120, label: 'H' },
        { angle: 240, label: 'H' },
      ],
      caption: 'less hindered β-H',
    },
  }
  return [
    {
      id: 'e2h-0',
      title: '2-Bromobutane with tert-butoxide',
      shortLabel: 'Start',
      explanation:
        't-BuO⁻ is a bulky strong base. It still needs anti-periplanar geometry, but it reaches the less hindered C1 β-H more easily than a C3 β-H.',
      tutorHint: 'Bulk changes regioselectivity, not the anti-periplanar rule.',
      energyIndex: 0,
      octet: octet(
        [
          { name: 'C2', fc: '0', electrons: '8', status: 'ok' },
          { name: 't-BuO⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        'The bulky base is still octet-complete. Steric hindrance steers it toward the Hofmann hydrogen.',
      ),
      scene: hofStart,
      practice: practice('tert-Butoxide is the base. Which β-H is preferred?', [
        correct('a', 'Less hindered C1 β-H, still anti to Br', [betaAbs]),
        wrong('b', 'The more substituted C3 β-H, as with EtO⁻', [arrow('x', 168, 230, 210, 250, 248, 236, 'source')], 'Regioselectivity', 'A bulky base has trouble reaching the internal β-H. Hofmann 1-butene becomes major.'),
        wrong('c', 'The α-H on C2', [alphaAbs], 'Regioselectivity', 'Even a bulky base removes a β-H, not the α-H.'),
        wrong('d', 'Any syn hydrogen on the Br face', [synAbs], 'Stereochemistry & Geometry', 'The 180° anti-periplanar requirement still holds with t-BuO⁻.'),
      ]),
    },
    {
      id: 'e2h-1',
      title: 'Concerted Hofmann E2',
      shortLabel: 'E2 ‡',
      explanation:
        'The same three-arrow E2 pattern operates. The difference is which β-H is removed: C1 rather than C3.',
      tutorHint: 'Concerted arrows stay the same; only the hydrogen choice changes.',
      energyIndex: 1,
      rds: true,
      octet: octet(
        [
          { name: 'C1/C2', fc: '0', electrons: 'π forming', status: 'ok' },
          { name: 'Br', fc: 'δ−', electrons: 'leaving', status: 'ok' },
        ],
        'Concerted departure of Br keeps both carbons within the octet rule.',
      ),
      scene: {
        ...hofStart,
        arrows: [betaAbs, piForm, lgLeave],
      },
      practice: practice('Which arrows complete Hofmann E2?', [
        correct('a', 't-BuO⁻ to C1 β-H, π forms, Br leaves', [betaAbs, piForm, lgLeave]),
        wrong('b', 'Ionize first to a carbocation', [lgLeave], 'Carbocation Stability & Rearrangements', 'A strong bulky base still does E2, not E1.'),
        wrong('c', 'Remove the α-H with t-BuO⁻', [alphaAbs], 'Regioselectivity', 'Hofmann vs Zaitsev is a choice among β-hydrogens.'),
        wrong('d', 'Front-side abstraction on the Br face', [synAbs], 'Stereochemistry & Geometry', 'Syn elimination is not the E2 path for this acyclic bromide.'),
      ]),
    },
    {
      id: 'e2h-2',
      title: 'Hofmann product: 1-butene',
      shortLabel: 'Hofmann',
      explanation:
        'Removing a C1 β-H gives the less substituted alkene, 1-butene, as the major product with t-BuO⁻.',
      tutorHint: 'Hofmann: less substituted alkene when the base is bulky.',
      energyIndex: 2,
      octet: octet(
        [
          { name: 'alkene C', fc: '0', electrons: '8', status: 'ok' },
          { name: 'Br⁻', fc: '−1', electrons: '8', status: 'ok' },
        ],
        '1-Butene is neutral and octet-complete.',
      ),
      scene: {
        width: 640,
        height: 340,
        atoms: [
          { id: 'c1', x: 230, y: 140, el: 'CH₂' },
          { id: 'h1', x: 186, y: 112, el: 'H' },
          { id: 'h2', x: 186, y: 168, el: 'H' },
          { id: 'c2', x: 300, y: 176, el: 'C' },
          { id: 'h3', x: 300, y: 236, el: 'H' },
          { id: 'c3', x: 370, y: 140, el: 'CH₂' },
          { id: 'c4', x: 430, y: 176, el: 'CH₃' },
          { id: 'br', x: 530, y: 176, el: 'Br', lp: 4, charge: '−' },
        ],
        bonds: [
          { a: 'c1', b: 'h1' },
          { a: 'c1', b: 'h2' },
          { a: 'c1', b: 'c2', order: 2 },
          { a: 'c2', b: 'h3' },
          { a: 'c2', b: 'c3' },
          { a: 'c3', b: 'c4' },
        ],
        annotations: [{ x: 250, y: 64, text: '1-butene (Hofmann)', tone: 'pi' }],
      },
      practice: practice('tert-Butoxide was used. Which product is major?', [
        correct('a', '1-butene, the Hofmann alkene', []),
        wrong('b', 'trans-2-butene, as with ethoxide', [], 'Regioselectivity', 'That Zaitsev outcome is major with a small base, not with bulky t-BuO⁻.'),
        wrong('c', 'A racemic alcohol from SN1', [], 'Stereochemistry & Geometry', 'A strong base in this setting gives elimination, not SN1 solvolysis.'),
        wrong('d', 'cis-2-butene from syn elimination', [], 'Stereochemistry & Geometry', 'The mechanism remains anti E2; the regioisomer changes, not the stereochemical rule.'),
      ]),
    },
  ]
}

const energy = [
  { label: 'R–Br', energy: 16, kind: 'reactant' as const },
  { label: 'TS', energy: 84, kind: 'ts' as const },
  { label: 'alkene', energy: 12, kind: 'product' as const },
]

export const e2: Mechanism = {
  id: 'e2',
  family: 'E2',
  title: 'E2: anti-periplanar elimination',
  subtitle: '2-bromobutane + strong base → Zaitsev or Hofmann alkene',
  conditions: 'EtO⁻ or t-BuO⁻, concerted',
  rateLaw: 'rate = k[R–Br][base]',
  solventNote: 'A strong base is required. The β-H and leaving group must be anti-periplanar.',
  energy,
  steps: zaitsevSteps(),
  variants: [
    {
      id: 'eto',
      label: 'EtO⁻ small base',
      subtitle: 'Zaitsev major: trans-2-butene',
      steps: zaitsevSteps(),
      energy,
    },
    {
      id: 'tbu',
      label: 't-BuO⁻ bulky base',
      subtitle: 'Hofmann major: 1-butene',
      steps: hofmannSteps(),
      energy,
    },
  ],
}
