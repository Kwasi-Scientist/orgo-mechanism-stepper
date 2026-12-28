export type NoteCategory = 'teaching' | 'trends' | 'traps' | 'practice' | 'speaker' | 'comparison'

export interface NoteBlock {
  category: NoteCategory
  items: string[]
}

export interface ComparisonTable {
  caption: string
  headers: string[]
  rows: string[][]
}

export interface RelatedLink {
  label: string
  mechanismId?: string
  pageId?: string
  courseId?: 'orgo1' | 'orgo2'
}

export interface StudyPage {
  id: string
  title: string
  slides: number[]
  summary: string
  blocks: NoteBlock[]
  table?: ComparisonTable
  related?: RelatedLink[]
}

export const CATEGORY_LABEL: Record<NoteCategory, string> = {
  teaching: 'Teaching moment',
  trends: 'Governing trends',
  traps: 'Exam traps & watch-outs',
  practice: 'Practice reference',
  speaker: 'Speaker notes',
  comparison: 'Comparison',
}

export const mechanismNotes: Record<string, StudyPage> = {
  sn2: {
    id: 'sn2-notes',
    title: 'SN2 tutoring notes',
    slides: [3, 4],
    summary:
      'This stepper uses (R)-2-bromobutane + CN⁻ in DMSO → (S)-2-cyanobutane. The deck diagram uses the opposite enantiomer pair, (S)-2-bromobutane + HO⁻ → (R)-2-butanol. Both are Walden inversions.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Steric hindrance is the gatekeeper: the nucleophile must approach 180° opposite the leaving group.',
          'A concerted single step inverts configuration. The CIP label flips from R to S, or S to R, only when the incoming nucleophile and the departing leaving group have the same priority rank.',
          'Three classic “no SN2” substrates appear constantly: 3° alkyl halides, vinylic halides, and aryl halides.',
          'Check carbon hybridization before drawing a backside attack. SN2 needs an sp³ carbon.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Sterics: methyl > 1° > 2° >> 3° (blocked).',
          'Leaving group: tosylate (–OTs) > I⁻ > Br⁻ > Cl⁻.',
          'Polar aprotic solvents (DMSO, DMF, acetone) leave an anionic nucleophile unsolvated and reactive.',
          '3° alkyl halides: three bulky groups physically block the 180° backside trajectory.',
          'Vinylic and aryl halides: the sp² carbon has a stronger C–X bond, and the electron-rich π cloud repels an incoming Nu⁻.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not draw a carbocation intermediate or expect rearrangements.',
          'Check CIP priorities. Walden inversion does not always flip R/S if the priority order changes.',
          'Do not force SN2 on chlorobenzene or chloroethene, even with a strong nucleophile in DMSO.',
          'On a 3° substrate with a strong base or nucleophile, pivot to E2 instead of SN2.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 11, Problem 11-2: SN2 stereochemistry of (R)-2-bromobutane + OH⁻ → (S)-2-butanol + Br⁻.',
          'McMurry Ch. 11, Problem 11-6, slowest to fastest: (CH₃)₃CCl (3°) < (CH₃)₂CHCl (2°) < CH₃Br (methyl, good leaving group) < CH₃OTs (methyl, best leaving group). tert-Butyl chloride is the slowest SN2 substrate in that ranking.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'The deck walkthrough shows (S)-2-bromobutane + HO⁻ → (R)-2-butanol through a trigonal-bipyramidal transition state. Use that as a second inversion example beside this stepper’s (R) → (S) cyanide reaction.',
          'Show the failure-mode notes right after the SN2 mechanism so trap substrates are spotted before a mechanism is drawn.',
        ],
      },
    ],
    related: [
      { label: 'Tosylate leaving groups', pageId: 'tosylation' },
      { label: 'SOCl₂ / PBr₃ inversion', pageId: 'socl2' },
      { label: 'Alcohol + HX on 1° alcohols', pageId: 'alcohol-hx' },
    ],
  },
  sn1: {
    id: 'sn1-notes',
    title: 'SN1 tutoring notes',
    slides: [5, 6],
    summary:
      'This stepper is SN1 of a 3° alkyl bromide with water. The deck’s SN1 walkthrough is the related 3° alcohol + HX reaction, which needs protonation before water can leave. Shared ideas: carbocation stability, planar attack, and why a simple 1° cation does not form.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'For a 3° alcohol + HX, protonation is mandatory: OH⁻ is a terrible leaving group, and neutral H₂O leaves readily. That alcohol pathway is on the reference page linked below.',
          'Once the leaving group is ready, C⁺ formation is rate-limiting, so halide identity does not set the rate of the 3° alcohol reaction.',
          'Hammond’s postulate: an unstable 1° carbocation means a prohibitively high transition-state barrier.',
          'Spontaneous ionization of a simple 1° alkyl halide such as bromoethane is effectively zero.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Carbocation stability: 3° ≈ benzylic ≈ allylic > 2° >> 1°. Reactivity follows cation stability.',
          'A planar sp² carbocation can be attacked from either face, so a chiral center racemizes.',
          'Alkyl-halide SN1 rate = k[RX]. For the protonated 3° alcohol, rate = k[R₃COH₂⁺].',
          'A 1° cation has one alkyl group and only three adjacent C–H σ bonds, versus nine in a 3° cation. Induction and hyperconjugation are both weak.',
          'Resonance exception: 1° allylic or benzylic halides can undergo SN1 because resonance delocalizes the positive charge.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not use SN1 for 1° alcohols + HX. Those proceed by protonation followed by SN2, and HBr or HI reacts faster than HCl.',
          'Watch for hydride or methyl shifts on 2° substrates.',
          'Never draw an unstabilized 1° carbocation intermediate on an exam.',
          'If a 1° substrate sits in polar protic solvent with a weak nucleophile, expect very slow SN2, not SN1.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 9, Problem 9-57: rank carbocation stability for allylic, 3°, 2°, and vinylic cations.',
          'Notebook Day 3 list: alcohol + HCl/HBr/HI, mechanism and rate prediction. The interactive HTML companion named in the deck is a local file and is not linked here.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Contrast the 1° and 3° energy curves: the 1° barrier is high because the hypothetical cation is too unstable to form.',
          'For 1° and 2° alcohols, HBr and HI react much faster than HCl, which often needs a ZnCl₂ catalyst, because Br⁻ and I⁻ are stronger nucleophiles in the SN2 step.',
        ],
      },
    ],
    related: [
      { label: '3° alcohol + HX (SN1)', pageId: 'alcohol-hx' },
      { label: 'E1 shares this carbocation', mechanismId: 'e1' },
      { label: 'Why SN2 fails on 3° substrates', mechanismId: 'sn2' },
    ],
  },
  e2: {
    id: 'e2-notes',
    title: 'E2 tutoring notes',
    slides: [7],
    summary:
      'E2 is a concerted elimination. The β-H and the leaving group must be anti-periplanar, and the base chooses Zaitsev or Hofmann regiochemistry.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Geometry is non-negotiable: the β-H and leaving group X must be 180° anti-periplanar, which is trans-diaxial in cyclohexanes.',
          'A significant deuterium isotope effect (kH/kD) shows that C–H cleavage occurs in the rate-limiting step.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Kinetics: second order, rate = k[RX][base]. Favored by strong bases such as HO⁻, RO⁻, and t-BuO⁻.',
          'Small strong bases give the Zaitsev (more substituted) alkene. Bulky bases give the Hofmann (less substituted) alkene.',
          'Substrates: 3° > 2° > 1°, faster as the alkene product becomes more substituted.',
        ],
      },
      {
        category: 'traps',
        items: [
          'In a cyclohexane ring, do not eliminate an equatorial leaving group. Flip the chair first so X is axial.',
          'If the more substituted carbon has no trans-diaxial β-H, Zaitsev’s rule is overridden.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 11: Worked Example 11.3; Problems 11-15, 11-16, and 11-19 (cis vs trans-1-bromo-4-tert-butylcyclohexane).',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Problem 11-19: cis-1-bromo-4-tert-butylcyclohexane undergoes E2 much faster than the trans isomer. The tert-butyl group locks the ring equatorial. In the cis isomer, Br is locked axial and ready for trans-diaxial E2. In the trans isomer, Br is locked equatorial.',
        ],
      },
    ],
    related: [
      { label: 'POCl₃ dehydration is also E2', pageId: 'pocl3' },
      { label: 'Alkyne synthesis uses double E2', pageId: 'alkyne-synthesis' },
    ],
  },
  e1: {
    id: 'e1-notes',
    title: 'E1 tutoring notes',
    slides: [8],
    summary:
      'This stepper uses tert-butyl bromide. The deck diagram uses 2-chloro-2-methylpropane. Both lose halide in the slow step and then lose a β-proton to give the Zaitsev alkene.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'E1 shares the same rate-limiting carbocation step as SN1, so E1 and SN1 almost always compete in the lab.',
          'There is no anti-periplanar requirement and no deuterium isotope effect, because the C–H bond breaks after the rate-determining step.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Kinetics: first order, rate = k[RX], independent of base concentration.',
          'Substrates: 3° ≈ benzylic ≈ allylic. Simple 1° and methyl substrates do not react by E1.',
          'Regiochemistry: Zaitsev’s rule dominates, giving the most substituted, most stable alkene.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not expect pure E1 from alkyl halides in polar protic solvents. SN1 is usually the major competing product; the deck cites about 64:36 SN1:E1.',
          'Watch for carbocation rearrangements before β-proton loss.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 11, Section 11.10, Figure 11.22: 2-chloro-2-methylpropane in 80% aqueous ethanol.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'E1 is rarely synthetically clean for alkyl halides because SN1 competes. E1 becomes useful in acid-catalyzed alcohol dehydration, where no good nucleophile is present.',
        ],
      },
    ],
    related: [
      { label: 'SN1 competitor', mechanismId: 'sn1' },
      { label: 'Alcohol dehydration by E1', pageId: 'alcohol-e1' },
    ],
  },
  hbr: {
    id: 'hbr-notes',
    title: 'HBr addition tutoring notes',
    slides: [18],
    summary:
      'Polar hydrohalogenation of propene. The π bond attacks H of H–Br, the more stable carbocation forms, and halide captures it.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The alkene π bond acts as a nucleophile and attacks the electrophilic Hδ⁺ of H–Br in the slow, rate-limiting step.',
          'Markovnikov’s rule is carbocation stability: H adds to the less substituted carbon so the more stable cation forms.',
        ],
      },
      {
        category: 'trends',
        items: [
          'The polarized Hδ⁺–Brδ⁻ bond drives the initial protonation.',
          'Carbocation stability, 3° > 2° >> 1°, dictates regioselectivity.',
          'HCl and HI follow the same polar mechanism.',
        ],
      },
      {
        category: 'traps',
        items: [
          'A planar carbocation gives a racemic mixture if a new stereocenter is created. There is no syn or anti stereospecificity.',
          'Always check for a 1,2-hydride or 1,2-methyl shift to a more stable carbocation.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: alkene + HCl/HBr/HI, mechanism required.',
          'McMurry Ch. 9, Worked Example 9.1: 1-pentene + HBr → 2-bromopentane.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Step 1, slow: the π bond of propene takes H from HBr and forms a 2° carbocation. Step 2, fast: Br⁻ attacks that cation and gives 2-bromopropane, the Markovnikov product.',
        ],
      },
    ],
    related: [
      { label: 'HBr + peroxides reverses the regiochemistry', pageId: 'radical-hbr' },
      { label: 'Hydration also goes through a cation', mechanismId: 'hydration' },
    ],
  },
  br2: {
    id: 'br2-notes',
    title: 'Bromination tutoring notes',
    slides: [27],
    summary:
      'Br₂ adds anti through a bromonium ion. That vicinal dibromide is also the first stage of the deck’s alkene-to-alkyne synthesis.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Bromination forms a three-membered bromonium ion. One π bond supplies a pair to Br, and a bromine lone pair closes the ring as the Br–Br bond breaks.',
          'Bromide opens the ring from the opposite face, so the two bromines add anti.',
        ],
      },
      {
        category: 'trends',
        items: [
          'The bridged bromonium ion blocks one face. Backside attack is what produces anti addition.',
          'Each adjacent carbon of the product bears one Br, which is the vicinal dibromide used for double elimination.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not draw a free carbocation for ordinary Br₂ addition. The bromonium bridge is the intermediate.',
          'Anti opening is required. Syn addition of both bromines is the wrong stereochemical picture.',
        ],
      },
      {
        category: 'practice',
        items: [
          'The alkyne-synthesis reference continues from this dibromide: excess NaNH₂ performs two E2 eliminations.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Deck example: stilbene + Br₂ → bromonium ion → PhCHBr–CHBrPh. This stepper uses cyclohexene; the bromonium and anti-opening ideas are the same.',
        ],
      },
    ],
    related: [{ label: 'Alkene → alkyne after bromination', pageId: 'alkyne-synthesis' }],
  },
  hydration: {
    id: 'hydration-notes',
    title: 'Hydration tutoring notes',
    slides: [20],
    summary:
      'This stepper hydrates 3-methyl-1-butene and rearranges the 2° cation. The deck walkthrough hydrates propene to 2-propanol with no shift. Both are acid-catalyzed Markovnikov hydrations.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Acid-catalyzed hydration is the microscopic reverse of E1 alcohol dehydration. Excess water pushes the equilibrium toward the Markovnikov alcohol.',
          'H₃O⁺ is a true catalyst: it is consumed in the protonation step and regenerated in the final deprotonation.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Protonation forms the more stable 2° or 3° carbocation, which is Markovnikov regioselectivity.',
          'Neutral water attacks the cation and forms a protonated alcohol. That oxonium ion must be deprotonated.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not stop at the protonated alcohol. Include the deprotonation by a second water molecule.',
          'Carbocation rearrangements are common. Use oxymercuration or hydroboration–oxidation when a rearrangement must be avoided.',
          'On this stepper, the hydride-shift arrow starts in the C3–H bond of the 2° cation and points to C2.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: alkene + H₃O⁺/H₂O, mechanism required. The deck notes that the current Ch. 9/11 packet has no standalone numbered problem for this reaction.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Deck walkthrough: propene + H₃O⁺ → 2° carbocation → water attack → oxonium ion → deprotonation → 2-propanol + H₃O⁺.',
          'On 3-methyl-1-butene, capture the 2° cation only after checking whether a hydride shift can make the more stable 3° cation.',
        ],
      },
    ],
    related: [
      { label: 'Reverse reaction: alcohol dehydration', pageId: 'alcohol-e1' },
      { label: 'Hydroboration avoids the rearrangement', pageId: 'hydroboration' },
      { label: 'HBr addition uses the same cation idea', mechanismId: 'hbr' },
    ],
  },
}

export const predictorNotes: StudyPage = {
  id: 'predictor-matrix',
  title: 'SN2 vs SN1 vs E2 vs E1',
  slides: [2, 4, 6, 9],
  summary:
    'Use the matrix as a four-step decision tree: classify the substrate, classify the reagent, check the solvent, then check stereochemistry and rearrangements.',
  blocks: [
    {
      category: 'teaching',
      items: [
        'Module 1 covers SN2, SN1, E2, and E1 for alkyl halides, tosylates, and 3° alcohols, plus the steric and electronic failure modes.',
        'Before choosing SN2, confirm an sp³ carbon and an open backside. 3°, vinylic, and aryl halides fail that test.',
        'Before choosing SN1, confirm that the cation would be stabilized. A simple 1° cation is not a real intermediate.',
      ],
    },
    {
      category: 'speaker',
      items: [
        'Tutoring cue: (1) substrate class, (2) strong base vs strong nucleophile vs weak reagent, (3) solvent, (4) stereochemistry and rearrangements.',
      ],
    },
    {
      category: 'practice',
      items: [
        'McMurry Ch. 11 synthesis and review: Problems 11-2, 11-6, 11-15, 11-16, and 11-19.',
      ],
    },
  ],
  table: {
    caption: 'Slide 9 pathway matrix',
    headers: ['Feature', 'SN2', 'SN1', 'E2', 'E1'],
    rows: [
      ['Steps & intermediate', '1 step, concerted, no intermediate', '2+ steps, planar carbocation', '1 step, concerted, no intermediate', '2 steps, planar carbocation'],
      ['Rate law', 'k[RX][Nu⁻], bimolecular', 'k[RX], unimolecular', 'k[RX][base], bimolecular', 'k[RX], unimolecular'],
      ['Best substrates', 'Methyl > 1° > 2°; 3° blocked', '3° ≈ benzylic ≈ allylic; 1° fails', '3° > 2° > 1°', '3° ≈ benzylic ≈ allylic; 1° fails'],
      ['Reagent', 'Strong Nu⁻, weak base', 'Weak or neutral Nu, solvolysis', 'Strong base: HO⁻, RO⁻, t-BuO⁻', 'Weak base, often solvent + heat'],
      ['Solvent', 'Polar aprotic: DMSO, DMF, acetone', 'Polar protic: H₂O, ROH', 'Polar protic or aprotic', 'Polar protic, stabilizes C⁺'],
      ['Stereochemistry', 'Inversion, 180° backside attack', 'Racemization, attack from both faces', 'Anti-periplanar; trans-diaxial in rings', 'No geometric requirement; Zaitsev major'],
    ],
  },
}

export const referencePages: StudyPage[] = [
  {
    id: 'overview',
    title: 'Deck overview',
    slides: [1, 2, 10, 17, 26],
    summary:
      'Kwasi’s mechanism and synthesis deck: substitution and elimination, alcohol conversions, alkene additions and epoxides, then alkyne synthesis and hydration.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Module 1: SN2, SN1, E2, E1, and failure modes for alkyl halides, tosylates, and 3° alcohols.',
          'Module 2: alcohol activation, dehydration, and oxidation — SOCl₂/PBr₃, TsCl, E1/E2 dehydration, and PCC vs Jones.',
          'Module 3: alkene additions and epoxides — HX, radical HBr, hydration, hydroboration, hydrogenation, mCPBA, and epoxide opening.',
          'Module 4: alkyne synthesis from an alkene, then Markovnikov and anti-Markovnikov alkyne hydration with tautomerization.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'The seven interactive steppers stay the core practice path. Reactions that are not drawn step-by-step live in this reference section, with links from the related stepper.',
        ],
      },
    ],
    related: [
      { label: 'Alcohol conversions', pageId: 'alcohol-matrix' },
      { label: 'Alkene and epoxide matrix', pageId: 'alkene-matrix' },
      { label: 'Alkyne matrix', pageId: 'alkyne-matrix' },
    ],
  },
  {
    id: 'alcohol-hx',
    title: '3° alcohol + HX → alkyl halide',
    slides: [5],
    summary: 'SN1 after the alcohol is protonated. Water is the leaving group, and the planar cation is captured by halide.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Protonation is mandatory. OH⁻ is a terrible leaving group; H₂O leaves readily.',
          'Dissociation to the carbocation is rate-limiting, so Cl⁻, Br⁻, and I⁻ do not change the rate for a 3° alcohol.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Carbocation stability: 3° ≈ benzylic ≈ allylic > 2° >> 1°.',
          'Planar attack gives racemization at a chiral center.',
          'Rate = k[R₃COH₂⁺].',
        ],
      },
      {
        category: 'traps',
        items: [
          '1° alcohols + HX do not use SN1. They use protonation followed by SN2.',
          '2° alcohols can rearrange by hydride or methyl shifts.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: alcohol + HCl/HBr/HI. The deck’s local HTML companion is not linked from this app.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Three stages: protonation (fast equilibrium), dissociation (slow), halide attack (fast). The energy diagram has three humps, and the highest barrier is loss of water.',
          'HBr and HI outrun HCl on 1° and 2° alcohols because the later SN2 step depends on nucleophile strength.',
        ],
      },
    ],
    related: [
      { label: 'Alkyl-halide SN1 stepper', mechanismId: 'sn1' },
      { label: 'Alcohol pathway matrix', pageId: 'alcohol-matrix' },
    ],
  },
  {
    id: 'socl2',
    title: 'Alcohols to alkyl chlorides or bromides',
    slides: [11],
    summary: 'SOCl₂ or PBr₃ converts 1° and 2° alcohols to alkyl halides by SN2 inversion, with no carbocation.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'This is the clean upgrade over HX for 1° and 2° alcohols: R–Cl from SOCl₂ or R–Br from PBr₃, with no carbocation rearrangements.',
          'SO₂ gas leaves, which drives the reaction forward.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Pure SN2 displacement works best on 1° and 2° alcohols. 3° alcohols are too hindered.',
          'Backside attack by Cl⁻ or Br⁻ gives complete Walden inversion.',
          'PBr₃ in ether follows the same SN2 inversion through an –OPBr₂ leaving group.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not draw a carbocation or predict rearrangements.',
          'Do not confuse this with TsCl. Tosylation retains configuration because the C–O bond never breaks.',
        ],
      },
      {
        category: 'practice',
        items: ['Notebook Day 3 list: alcohol + SOCl₂ and alcohol + PBr₃.'],
      },
      {
        category: 'speaker',
        items: [
          'Contrast three outcomes: SOCl₂ or PBr₃ inverts, TsCl retains, and HX on a 3° alcohol follows SN1.',
        ],
      },
    ],
    related: [
      { label: 'SN2 stepper', mechanismId: 'sn2' },
      { label: 'Tosylation retains configuration', pageId: 'tosylation' },
    ],
  },
  {
    id: 'tosylation',
    title: 'Tosylation with TsCl in pyridine',
    slides: [12],
    summary: 'TsCl turns –OH into –OTs. Only the O–H bond breaks, so a chiral alcohol keeps its configuration.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The C–O bond is never broken during tosylation. Only O–H breaks, so configuration is retained.',
          'Walden cycle: TsCl retention, then SN2 displacement with inversion.',
        ],
      },
      {
        category: 'trends',
        items: [
          '–OTs is an elite leaving group, comparable to or better than I⁻ and Br⁻.',
          'Bulky TsCl reacts faster with 1° alcohols than with 2° alcohols. 3° alcohols are generally too hindered for clean tosylation.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not invert the stereocenter during the TsCl step. Save inversion for the later SN2 reaction.',
          'Pyridine scavenges HCl and prevents acid-catalyzed side reactions.',
          'The nucleophile attacks sulfur, not carbon.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: alcohol + TsCl.',
          'McMurry Ch. 11, Problem 11-6: CH₃OTs is the fastest substrate in that SN2 ranking.',
        ],
      },
      {
        category: 'speaker',
        items: ['Because carbon is untouched, the wedge and dash at the chiral center stay put.'],
      },
    ],
    related: [
      { label: 'SN2 after tosylation', mechanismId: 'sn2' },
      { label: 'SOCl₂ inverts instead', pageId: 'socl2' },
    ],
  },
  {
    id: 'alcohol-e1',
    title: 'E1 dehydration of an alcohol',
    slides: [13],
    summary: 'Concentrated H₂SO₄ or H₃PO₄ and heat dehydrate 2° and 3° alcohols through a carbocation to the Zaitsev alkene.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'This is the reverse of acid-catalyzed alkene hydration. Concentrated acid and heat drive the equilibrium toward the alkene.',
          'HSO₄⁻ and H₂PO₄⁻ are terrible nucleophiles, so E1 proceeds without useful SN1 competition.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Reactivity: 3° > 2° >> 1° alcohols. 1° alcohols dehydrate slowly, and the deck treats that slow path as E2.',
          'The major product is the most substituted Zaitsev alkene.',
          'Concentrated H₃PO₄ + heat follows the same E1 pathway as H₂SO₄.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Watch for 1,2-hydride or 1,2-methyl shifts on 2° alcohols.',
          '“H₃PO₃” in some study lists is a typo for phosphoric acid, H₃PO₄.',
        ],
      },
      {
        category: 'practice',
        items: ['Notebook Day 3 list: alcohol + H₃PO₄/H₂SO₄, mechanism required.'],
      },
      {
        category: 'speaker',
        items: [
          'Three steps: protonate –OH to –OH₂⁺, lose water slowly to form the cation, then let water remove a β-H. The deck example gives a tetrasubstituted Zaitsev alkene.',
        ],
      },
    ],
    related: [
      { label: 'E1 stepper', mechanismId: 'e1' },
      { label: 'Hydration is the reverse', mechanismId: 'hydration' },
      { label: 'POCl₃ avoids rearrangements', pageId: 'pocl3' },
    ],
  },
  {
    id: 'pocl3',
    title: 'E2 dehydration with POCl₃ in pyridine',
    slides: [14],
    summary: 'POCl₃ activates the alcohol, and pyridine promotes a concerted E2 elimination with no carbocation.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'POCl₃ in pyridine is the rearrangement-free alternative to H₂SO₄. It dehydrates 1°, 2°, and 3° alcohols at 0 °C.',
          'The carbon skeleton is preserved, which matters for ring systems that would otherwise rearrange.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Concerted E2 still needs 180° anti-periplanar alignment of the β-H and –OPOCl₂, including trans-diaxial geometry in rings.',
          'The leaving group is dichlorophosphate. Pyridine is both base and solvent.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not draw a carbocation or a hydride or methyl shift.',
          'Do not apply Zaitsev’s rule in a cyclohexane if the more substituted carbon lacks a trans-diaxial β-H.',
        ],
      },
      {
        category: 'practice',
        items: ['Notebook Day 3 list: alcohol + POCl₃ in pyridine.'],
      },
      {
        category: 'speaker',
        items: [
          'Choose POCl₃/pyridine over H₂SO₄/heat when a 2° alcohol could rearrange, or when mild basic conditions are required.',
        ],
      },
    ],
    related: [
      { label: 'E2 stepper', mechanismId: 'e2' },
      { label: 'Acid dehydration can rearrange', pageId: 'alcohol-e1' },
    ],
  },
  {
    id: 'oxidation',
    title: 'Alcohol oxidation: PCC vs Jones',
    slides: [15],
    summary: 'Both reagents oxidize through a chromate ester. Water decides whether a 1° alcohol stops at the aldehyde or continues to the carboxylic acid.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The mechanistic difference between PCC and Jones reagent is water, not a weak-versus-strong chromium reagent.',
          'Anhydrous CH₂Cl₂ prevents aldehyde hydrate formation, so a 1° alcohol stops at the aldehyde.',
        ],
      },
      {
        category: 'trends',
        items: [
          'An α-hydrogen is required. 1° alcohols have two α-H and can oxidize twice in water. 2° alcohols have one α-H and stop at the ketone. 3° alcohols have no α-H and do not react.',
          'Oxidation increases the number of C–O bonds and removes C–H bonds.',
          'Bulky groups around the α-carbon slow chromate-ester formation.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not oxidize a 3° alcohol with PCC or with Jones reagent.',
          'Do not stop a 1° alcohol at the aldehyde when aqueous CrO₃/H₂SO₄ is used.',
          'No carbocation rearrangements occur. The path is chromate ester formation, then an E2-like elimination.',
        ],
      },
      {
        category: 'practice',
        items: ['Notebook Day 3 list: alcohol + PCC and alcohol + CrO₃/H₂SO₄.'],
      },
      {
        category: 'speaker',
        items: [
          'In aqueous Jones conditions, water adds to the aldehyde and forms a gem-diol. That hydrate oxidizes a second time to the carboxylic acid.',
          'Jones reagent in acetone/water generates chromic acid in place.',
        ],
      },
    ],
    related: [{ label: 'Alcohol pathway matrix', pageId: 'alcohol-matrix' }],
  },
  {
    id: 'alcohol-matrix',
    title: 'Alcohol activation, dehydration, and oxidation',
    slides: [10, 16],
    summary: 'Every alcohol reaction except oxidation starts by turning poor –OH into a better leaving group.',
    blocks: [
      {
        category: 'speaker',
        items: [
          'Leaving-group upgrades in this module: –OH₂⁺, the chlorosulfite from SOCl₂, –OTs, and –OPOCl₂.',
        ],
      },
      {
        category: 'practice',
        items: ['Notebook Day 3 study list: complete alcohol reactions module.'],
      },
    ],
    table: {
      caption: 'Slide 16 alcohol matrix',
      headers: ['Reagent', 'Product', 'Mechanism', 'Stereo / regio', 'Rearrangements?'],
      rows: [
        ['HX (HCl/HBr/HI)', 'Alkyl halide', '3°: SN1; 1°: SN2', '3°: racemization; 1°: inversion', 'Yes, on 2°/3° via C⁺'],
        ['SOCl₂ or PBr₃', 'Alkyl chloride or bromide', 'SN2, 1° and 2° only', 'Inversion', 'No'],
        ['TsCl / pyridine', 'Alkyl tosylate', 'Attack at sulfur; C–O untouched', 'Retention', 'No'],
        ['H₂SO₄ or H₃PO₄ + heat', 'Zaitsev alkene', 'E1 for 3° and 2°; E2 for 1°', 'Most substituted alkene', 'Yes'],
        ['POCl₃ / pyridine, 0 °C', 'Alkene', 'Concerted E2', 'Anti-periplanar', 'No'],
        ['PCC vs CrO₃/H₂SO₄', '1° aldehyde vs acid; 2° ketone; 3° no reaction', 'Chromate ester, E2-like', 'Water controls over-oxidation', 'No'],
      ],
    },
    related: [
      { label: 'Alcohol + HX', pageId: 'alcohol-hx' },
      { label: 'SOCl₂ / PBr₃', pageId: 'socl2' },
      { label: 'TsCl', pageId: 'tosylation' },
      { label: 'E1 dehydration', pageId: 'alcohol-e1' },
      { label: 'POCl₃', pageId: 'pocl3' },
      { label: 'Oxidation', pageId: 'oxidation' },
    ],
  },
  {
    id: 'radical-hbr',
    title: 'Radical HBr addition with peroxides',
    slides: [19],
    summary: 'ROOR switches HBr addition from a polar path to a radical chain, so Br adds first and the product is anti-Markovnikov.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Peroxides flip the mechanism from polar to radical. Br• adds first, not H⁺.',
          'Intermediate stability still decides the outcome: Br• adds to the terminal carbon and forms the more stable 2° alkyl radical.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Radical stability: 3° > 2° > 1°, the same order as carbocations.',
          'The weak peroxide O–O bond cleaves with heat or light.',
          'Br• is regenerated in the second propagation step, so the chain continues.',
        ],
      },
      {
        category: 'traps',
        items: [
          'The peroxide effect works for HBr only. HCl and HI do not give anti-Markovnikov radical addition.',
          'Use single-barbed fishhook arrows for one-electron steps, not ordinary double-barbed arrows.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: alkene + HBr/ROOR, mechanism required.',
          'McMurry Ch. 9, Problem 9-23: identify polar vs radical mechanisms.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Initiation: RO–OR → 2 RO•, then RO• + HBr → ROH + Br•.',
          'Propagation: Br• adds to CH₂ of propene and forms the 2° radical; that radical abstracts H from HBr and gives 1-bromopropane.',
          'Termination includes recombination of bromine radicals and of alkyl plus bromine radicals.',
        ],
      },
    ],
    related: [
      { label: 'Polar HBr stepper', mechanismId: 'hbr' },
      { label: 'Alkene selectivity matrix', pageId: 'alkene-matrix' },
    ],
  },
  {
    id: 'hydroboration',
    title: 'Hydroboration–oxidation of an alkene',
    slides: [21],
    summary: 'BH₃·THF, then H₂O₂/NaOH, adds H and OH syn with anti-Markovnikov regiochemistry and no carbocation.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The sequence delivers anti-Markovnikov –OH, strict syn addition, and no carbocation rearrangements.',
          'Oxidation replaces C–B with C–OH and retains configuration.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Boron adds to the less hindered carbon. Hydrogen, which is more electronegative than boron, adds to the more substituted carbon.',
          'A concerted four-membered transition state puts H and BH₂ on the same face.',
        ],
      },
      {
        category: 'traps',
        items: [
          'On 1-methylcyclopentene, syn addition puts –OH and –CH₃ trans in the product, trans-2-methylcyclopentanol.',
          'Both stages are required: 1. BH₃·THF, then 2. H₂O₂/NaOH.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 9, Worked Example 9.3: 5-methyl-1-hexanol from a terminal alkene with 1. BH₃, 2. H₂O₂/NaOH.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Syn addition can still produce a product named trans: H and OH add to the same face, which places the methyl group on the opposite face.',
        ],
      },
    ],
    related: [
      { label: 'Acid hydration can rearrange', mechanismId: 'hydration' },
      { label: 'Alkyne hydroboration', pageId: 'alkyne-borane' },
    ],
  },
  {
    id: 'hydrogenation',
    title: 'Catalytic hydrogenation',
    slides: [22],
    summary: 'H₂ on Pd/C, Pt, or Ni adds both hydrogens to the same face of the alkene.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The solid metal surface delivers both H atoms to the same face.',
          '1,2-Dimethylcyclohexene becomes cis-1,2-dimethylcyclohexane.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Addition is syn.',
          'Less substituted, less hindered alkenes adsorb and hydrogenate faster than tetrasubstituted alkenes.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not draw a carbocation or a radical intermediate. This is a surface-adsorbed transfer.',
          'Syn addition to a symmetric alkene can produce an achiral meso compound.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: alkene + H₂, Pd/C.',
          'McMurry Ch. 9, Problem 9-54: C₉H₁₂ absorbing 3 equivalents of H₂ over Pd/C.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Adsorb the alkene and dissociate H₂ on palladium, transfer two H atoms to one face, then desorb the cis alkane.',
        ],
      },
    ],
    related: [{ label: 'Alkene selectivity matrix', pageId: 'alkene-matrix' }],
  },
  {
    id: 'epoxidation',
    title: 'Epoxidation with mCPBA',
    slides: [23],
    summary: 'mCPBA transfers oxygen in one concerted step and keeps the alkene’s cis or trans relationship.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The butterfly transition state transfers electrophilic oxygen with no intermediate.',
          'Syn addition preserves stereochemistry: a cis alkene gives a cis epoxide, and a trans alkene gives a trans epoxide.',
        ],
      },
      {
        category: 'trends',
        items: [
          'The alkene π bond attacks the weak, electrophilic O–O bond of mCPBA.',
          'More substituted, more electron-rich alkenes react faster.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not scramble the alkene stereochemistry.',
          'No carbocation forms, so rearrangements do not occur.',
        ],
      },
      {
        category: 'practice',
        items: ['Notebook Day 3 list: alkene + mCPBA, the gateway to epoxide ring opening.'],
      },
      {
        category: 'speaker',
        items: [
          'cis-2-Butene + mCPBA in CH₂Cl₂ → cis-2,3-dimethyloxirane + meta-chlorobenzoic acid.',
        ],
      },
    ],
    related: [{ label: 'Epoxide ring opening', pageId: 'epoxide-opening' }],
  },
  {
    id: 'epoxide-opening',
    title: 'Epoxide opening: basic vs acidic',
    slides: [24],
    summary: 'An unsymmetrical epoxide opens at opposite carbons under basic and acidic conditions. Both paths are anti.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Basic opening is steric control. Acidic opening is electronic control. The regioisomers are opposite.',
          'Both pathways relieve ring strain by 180° backside attack.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Strong anionic nucleophiles attack the less substituted carbon.',
          'After protonation, a weak nucleophile attacks the more substituted carbon, which carries the greater partial positive charge.',
          'Both pathways invert the attacked carbon.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Check the reagent: strong anionic nucleophile such as RO⁻, or acid plus a weak nucleophile such as H⁺/ROH or HCl.',
          'Acid-catalyzed opening is SN1-like. Backside attack still occurs; there is no free planar carbocation.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: epoxide ring-opening mechanisms.',
          'Section 11 epoxides: propene oxide + HCl.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'On 2,2-dimethyloxirane, RO⁻ attacks the CH₂ carbon. H₃O⁺/ROH protonates oxygen and sends ROH to the 3° carbon.',
        ],
      },
    ],
    related: [
      { label: 'Make the epoxide with mCPBA', pageId: 'epoxidation' },
      { label: 'SN2 backside attack', mechanismId: 'sn2' },
    ],
  },
  {
    id: 'alkene-matrix',
    title: 'Alkene and epoxide selectivity',
    slides: [17, 25],
    summary: 'Regiochemistry, stereochemistry, intermediate, and rearrangement risk for the Module 3 reactions.',
    blocks: [
      {
        category: 'speaker',
        items: [
          'Module 3 recap: Markovnikov vs anti-Markovnikov, syn vs anti, and which epoxide carbon is attacked.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list and Ch. 9/11 sets: Worked Examples 9.1 and 9.3; Problems 9-23, 9-54, and 9-57.',
        ],
      },
    ],
    table: {
      caption: 'Slide 25 alkene and epoxide matrix',
      headers: ['Reaction', 'Regiochemistry', 'Stereochemistry', 'Intermediate', 'Rearrangements?'],
      rows: [
        ['HX', 'Markovnikov', 'Not stereospecific; racemic', 'Carbocation', 'Yes'],
        ['HBr + ROOR', 'Anti-Markovnikov', 'Not stereospecific', 'Alkyl radical', 'No'],
        ['H₃O⁺ / H₂O', 'Markovnikov', 'Not stereospecific; racemic', 'Carbocation', 'Yes'],
        ['BH₃, then H₂O₂/NaOH', 'Anti-Markovnikov', 'Syn', 'Four-membered TS', 'No'],
        ['H₂, Pd/C', 'H + H', 'Syn', 'Surface-adsorbed', 'No'],
        ['mCPBA', 'Oxygen transfer', 'Syn; cis stays cis', 'Butterfly TS', 'No'],
        ['Epoxide opening', 'Base: less substituted; acid: more substituted', 'Anti', 'SN2 or SN1-like TS', 'No'],
      ],
    },
    related: [
      { label: 'HBr stepper', mechanismId: 'hbr' },
      { label: 'Radical HBr', pageId: 'radical-hbr' },
      { label: 'Hydroboration', pageId: 'hydroboration' },
      { label: 'Hydrogenation', pageId: 'hydrogenation' },
      { label: 'mCPBA', pageId: 'epoxidation' },
      { label: 'Epoxide opening', pageId: 'epoxide-opening' },
    ],
  },
  {
    id: 'alkyne-synthesis',
    title: 'Alkene to alkyne',
    slides: [27],
    summary: 'Br₂ gives a vicinal dibromide. Excess NaNH₂ then performs two E2 eliminations to the alkyne.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Anti bromination installs two vicinal leaving groups. Two consecutive E2 steps then build the triple bond.',
          'The second E2 is harder because H and Br leave an sp² vinyl bromide, so a very strong base is required.',
        ],
      },
      {
        category: 'trends',
        items: [
          'NaNH₂ is far stronger than HO⁻ or RO⁻. Weaker bases stop at the vinyl bromide.',
          'Bromonium opening is anti, and both E2 steps need anti-periplanar H and Br.',
        ],
      },
      {
        category: 'traps',
        items: [
          'A terminal alkyne is deprotonated by excess NaNH₂. Add water workup to isolate the neutral terminal alkyne.',
          'Do not stop at the vinyl bromide when excess NaNH₂ is present.',
        ],
      },
      {
        category: 'practice',
        items: [
          'Notebook Day 3 list: alkene to alkyne with 1. Br₂, 2. NaNH₂. McMurry §9.2, pp. 288–289.',
          'The current Ch. 9/11 packet has no standalone numbered problem, so pair this with a vicinal-dibromide double-elimination drill.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Deck example: stilbene → bromonium ion → PhCHBr–CHBrPh → vinyl bromide → diphenylacetylene.',
        ],
      },
    ],
    related: [
      { label: 'Br₂ addition stepper', mechanismId: 'br2' },
      { label: 'E2 geometry', mechanismId: 'e2' },
    ],
  },
  {
    id: 'alkyne-mercury',
    title: 'Markovnikov hydration of an alkyne',
    slides: [28],
    summary: 'HgSO₄, H₂SO₄, and water hydrate a terminal alkyne to a methyl ketone after tautomerization.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Alkynes react too slowly with H₃O⁺ alone. Hg²⁺ activates the triple bond.',
          'The enol is unstable and tautomerizes to the carbonyl.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Water attacks the more substituted carbon.',
          'Terminal alkynes give methyl ketones. Unsymmetrical internal alkynes give a mixture of two ketones.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not leave the enol as the final answer. Tautomerize it to the ketone.',
          'Hg²⁺ is a catalyst and is replaced by H before tautomerization.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 9, §9.4: Problems 9-5 and 9-6, 1-butyne → 2-butanone; Problem 9-25, D₃O⁺ exchange.',
          'The deck also lists Problem 9-54 here for an unsymmetrical internal alkyne giving two ketones. Slide 22 lists the same problem number for hydrogenation, so check the assigned packet before treating 9-54 as the alkyne problem.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'HgX⁺ activates the alkyne, water attacks the more substituted carbon, the oxonium ion is deprotonated, acid replaces mercury with hydrogen, and tautomerization gives the methyl ketone.',
        ],
      },
    ],
    related: [{ label: 'Anti-Markovnikov alkyne hydration', pageId: 'alkyne-borane' }],
  },
  {
    id: 'alkyne-borane',
    title: 'Anti-Markovnikov hydration of an alkyne',
    slides: [29],
    summary: 'A bulky dialkylborane, then peroxide oxidation, converts a terminal alkyne into an aldehyde.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'This sequence complements HgSO₄ hydration. A terminal alkyne becomes an aldehyde through a vinylborane.',
          'After oxidation, base-catalyzed tautomerization converts the enol or enolate into the aldehyde.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Sia₂BH or 9-BBN prevents double hydroboration and places boron on the terminal carbon.',
          'H and B add syn to the same face of the triple bond.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not use unhindered BH₃ on a terminal alkyne. It can add twice. Specify R₂BH or Sia₂BH.',
          'Do not stop at the enol. Internal alkynes still give a ketone after this sequence.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 9, §9.4, pp. 293–294: Problems 9-5 and 9-6, 1-butyne → butanal.',
          'Notebook Day 3 list: alkyne + R₂BH.',
        ],
      },
      {
        category: 'speaker',
        items: [
          'Syn hydroboration gives the vinylborane. Hydroperoxide attacks boron, the vinyl group migrates to oxygen, hydroxide hydrolyzes the borinate, and protonation at carbon gives the aldehyde.',
        ],
      },
    ],
    related: [
      { label: 'Alkene hydroboration', pageId: 'hydroboration' },
      { label: 'Mercury hydration gives the ketone', pageId: 'alkyne-mercury' },
    ],
  },
  {
    id: 'alkyne-matrix',
    title: 'Alkyne synthesis and hydration',
    slides: [26, 30],
    summary: 'From the same terminal alkyne, mercury hydration gives a ketone and bulky-borane hydration gives an aldehyde.',
    blocks: [
      {
        category: 'speaker',
        items: [
          '1-Butyne + HgSO₄/H₂SO₄/H₂O → 2-butanone. 1-Butyne + Sia₂BH, then H₂O₂/NaOH → butanal.',
        ],
      },
      {
        category: 'practice',
        items: [
          'McMurry Ch. 9, §9.2 and §9.4: Problems 9-5, 9-6, and 9-25, plus the Notebook Day 3 study list.',
        ],
      },
    ],
    table: {
      caption: 'Slide 30 alkyne matrix',
      headers: ['Transformation', 'Product from a terminal alkyne or alkene', 'Key intermediate', 'Control', 'Watch-out'],
      rows: [
        ['1. Br₂  2. excess NaNH₂  3. H₂O if terminal', 'Internal or terminal alkyne', 'Bromonium → dibromide → vinyl bromide', 'Anti bromination and double E2', 'Terminal alkynes need water workup'],
        ['HgSO₄, H₂SO₄, H₂O', 'Methyl ketone', 'Organomercury enol, then Markovnikov enol', 'Water attacks the more substituted carbon', 'Do not stop at the enol'],
        ['1. R₂BH  2. H₂O₂, NaOH', 'Aldehyde', 'Vinylborane, then enol or enolate', 'Bulky borane adds to the terminal carbon', 'Use R₂BH, not BH₃'],
      ],
    },
    related: [
      { label: 'Alkyne synthesis', pageId: 'alkyne-synthesis' },
      { label: 'Mercury hydration', pageId: 'alkyne-mercury' },
      { label: 'Borane hydration', pageId: 'alkyne-borane' },
    ],
  },
]

export const referenceGroups: { title: string; pageIds: string[] }[] = [
  { title: 'Overview', pageIds: ['overview'] },
  {
    title: 'Alcohol conversions',
    pageIds: ['alcohol-matrix', 'alcohol-hx', 'socl2', 'tosylation', 'alcohol-e1', 'pocl3', 'oxidation'],
  },
  {
    title: 'Alkenes and epoxides',
    pageIds: ['alkene-matrix', 'radical-hbr', 'hydroboration', 'hydrogenation', 'epoxidation', 'epoxide-opening'],
  },
  {
    title: 'Alkynes',
    pageIds: ['alkyne-matrix', 'alkyne-synthesis', 'alkyne-mercury', 'alkyne-borane'],
  },
]

export function getReferencePage(id: string): StudyPage {
  return referencePages.find((page) => page.id === id) ?? referencePages[0]
}

export function coveredSlides(): number[] {
  const slides = new Set<number>()
  for (const page of Object.values(mechanismNotes)) page.slides.forEach((slide) => slides.add(slide))
  predictorNotes.slides.forEach((slide) => slides.add(slide))
  for (const page of referencePages) page.slides.forEach((slide) => slides.add(slide))
  return [...slides].sort((a, b) => a - b)
}

export function notesCorpus(): string {
  return JSON.stringify({ mechanismNotes, predictorNotes, referencePages })
}
