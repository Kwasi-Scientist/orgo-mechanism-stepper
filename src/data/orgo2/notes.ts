import type { StudyPage } from '../notes'

export const orgo2MechanismNotes: Record<string, StudyPage> = {
  'diels-alder': {
    id: 'diels-alder-notes',
    title: 'Diels–Alder tutoring notes',
    slides: [],
    summary:
      'Cyclopentadiene + maleic anhydride is a concerted [4+2] cycloaddition. The kinetic product is endo because of secondary orbital overlap.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The diene must be s-cis. Cyclopentadiene is locked s-cis, so it is unusually reactive.',
          'Three π arrows move in one cyclic transition state. There is no carbocation intermediate.',
          'The endo rule is kinetic: carbonyl π systems of the dienophile overlap with the developing diene π system.',
        ],
      },
      {
        category: 'trends',
        items: [
          'Electron-rich dienes and electron-poor dienophiles react fastest.',
          'The reaction creates a six-membered ring and two new σ bonds.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Do not draw a stepwise cation unless a problem specifically asks for a nonconcerted path.',
          'Endo is favored in the transition state even when exo is the more stable product.',
        ],
      },
      {
        category: 'practice',
        items: ['Identify the diene, the dienophile, and whether the adduct is endo or exo.'],
      },
      {
        category: 'speaker',
        items: ['Show the three arrows together, then point out the anhydride tucked under the bridge.'],
      },
    ],
    related: [{ label: 'Electrocyclic and sigmatropic notes', pageId: 'pericyclic-overview' }],
  },
  'eas-nitration': {
    id: 'eas-nitration-notes',
    title: 'EAS nitration tutoring notes',
    slides: [],
    summary: 'Mixed acid generates NO₂⁺. Benzene attacks that electrophile, and HSO₄⁻ restores aromaticity.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The electrophile is NO₂⁺, not neutral HNO₃.',
          'The arenium ion is a resonance-stabilized carbocation.',
          'Deprotonation, not loss of NO₂⁺, finishes the substitution.',
        ],
      },
      {
        category: 'trends',
        items: ['Activated rings react faster. Nitrobenzene is strongly deactivated.'],
      },
      {
        category: 'traps',
        items: [
          'Never draw HO⁻ in mixed-acid nitration.',
          'Do not skip the arenium ion.',
        ],
      },
      {
        category: 'practice',
        items: ['Write the three stages: generate NO₂⁺, form the σ-complex, re-aromatize.'],
      },
      {
        category: 'speaker',
        items: ['Have the student point to the tetrahedral carbon that still holds H before deprotonation.'],
      },
    ],
    related: [
      { label: 'Directing-effect stepper', mechanismId: 'eas-directing' },
      { label: 'Halogenation and sulfonation', pageId: 'eas-halogen-sulfon' },
    ],
  },
  'eas-directing': {
    id: 'eas-directing-notes',
    title: 'EAS directing-effect notes',
    slides: [],
    summary: 'Anisole is ortho/para directing because oxygen stabilizes the arenium ion. Nitrobenzene is meta directing because ortho/para cations are worse.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Donors stabilize ortho/para arenium ions. Anisole can form an oxonium resonance form.',
          'Withdrawing groups make ortho/para attack especially bad, so meta wins by default.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Aniline in concentrated mixed acid is protonated and becomes meta-directing.',
          'Halogens are deactivating but still ortho/para directing.',
        ],
      },
      {
        category: 'practice',
        items: ['Draw the para arenium ion of anisole and the meta arenium ion of nitrobenzene.'],
      },
      {
        category: 'speaker',
        items: ['Compare the two variants before revealing which resonance form is decisive.'],
      },
    ],
    related: [{ label: 'Benzene nitration stepper', mechanismId: 'eas-nitration' }],
  },
  grignard: {
    id: 'grignard-notes',
    title: 'Grignard tutoring notes',
    slides: [],
    summary: 'CH₃MgBr adds to acetone under anhydrous conditions. Acid workup is a separate second step.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The Grignard carbon is nucleophilic. The carbonyl carbon is electrophilic.',
          'The first product is an alkoxide. The alcohol appears after H₃O⁺ workup.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Water, alcohols, and acids destroy Grignard reagents and release alkane.',
          'Do not draw H₃O⁺ in the same flask as CH₃MgBr.',
        ],
      },
      {
        category: 'practice',
        items: ['Acetone + CH₃MgBr, then H₃O⁺, gives tert-butanol.'],
      },
      {
        category: 'speaker',
        items: ['Keep step 1 and step 2 visually separate on the board.'],
      },
    ],
    related: [{ label: 'Hydride reductions', pageId: 'hydride-reductions' }],
  },
  acetal: {
    id: 'acetal-notes',
    title: 'Acetal tutoring notes',
    slides: [],
    summary: 'Acid-catalyzed acetal formation goes through a hemiacetal and an oxocarbenium ion. The mechanism is acid-only.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Protonate, add alcohol, proton-transfer, lose water, add a second alcohol, deprotonate.',
          'The oxocarbenium ion is the analog of a carbocation stabilized by oxygen.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Never draw HO⁻ in acetal formation or hydrolysis.',
          'Aqueous acid hydrolyzes acetals; dry alcohol and acid form them.',
        ],
      },
      {
        category: 'practice',
        items: ['Catch a mechanism that uses HO⁻ to deprotonate a cationic acetal intermediate.'],
      },
      {
        category: 'speaker',
        items: ['Circle every cationic oxygen and ask which weak base can remove H⁺.'],
      },
    ],
    related: [
      { label: 'Hydrates and cyanohydrins', pageId: 'hydrates-cyanohydrin' },
      { label: 'Orgo I alcohols and ethers', pageId: 'alcohol-matrix', courseId: 'orgo1' },
    ],
  },
  imine: {
    id: 'imine-notes',
    title: 'Imine tutoring notes',
    slides: [],
    summary: 'A 1° amine adds to a ketone, then mild acid dehydrates the carbinolamine through an iminium ion.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The carbinolamine is the nitrogen analog of a hemiacetal.',
          'The iminium ion is deprotonated to the imine.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Too much acid protonates the amine and stops addition.',
          '2° amines give enamines, not ordinary imines.',
        ],
      },
      {
        category: 'practice',
        items: ['Cyclohexanone + CH₃NH₂ at pH 4–5 gives the N-methyl imine.'],
      },
      {
        category: 'speaker',
        items: ['Ask why pH 4–5 is a compromise between nucleophilic amine and acid-assisted dehydration.'],
      },
    ],
    related: [{ label: 'Enamines', pageId: 'enamines' }],
  },
  fischer: {
    id: 'fischer-notes',
    title: 'Fischer esterification notes',
    slides: [],
    summary: 'PADPED: protonate, add, deprotonate, protonate, eliminate, deprotonate. The reaction is acid-catalyzed and reversible.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The tetrahedral intermediate is the key structure.',
          'Water is the leaving group after protonation.',
        ],
      },
      {
        category: 'traps',
        items: [
          'HO⁻ saponifies esters; it does not catalyze Fischer esterification.',
          'Do not skip the tetrahedral intermediate.',
        ],
      },
      {
        category: 'practice',
        items: ['Acetic acid + ethanol + H₂SO₄ gives ethyl acetate.'],
      },
      {
        category: 'speaker',
        items: ['Write PADPED on the board and match each letter to a curved-arrow step.'],
      },
    ],
    related: [{ label: 'Ester hydrolysis', pageId: 'ester-hydrolysis' }],
  },
  'nas-acyl': {
    id: 'nas-acyl-notes',
    title: 'Nucleophilic acyl substitution notes',
    slides: [],
    summary: 'Acetyl chloride + methylamine adds to a tetrahedral intermediate, expels Cl⁻, and is deprotonated to N-methylacetamide.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Acyl substitution is addition–elimination, not SN2.',
          'Chloride is an excellent leaving group, so acid chlorides react rapidly.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Amides do not undergo the same rapid substitution.',
          'Two equivalents of amine are typical: one nucleophile, one base.',
        ],
      },
      {
        category: 'practice',
        items: ['Compare acetyl chloride + ethanol with ethyl acetate + ethanol.'],
      },
      {
        category: 'speaker',
        items: ['Draw the tetrahedral intermediate before allowing chloride to leave.'],
      },
    ],
    related: [{ label: 'Carbonyl reactivity ladder', pageId: 'acyl-overview' }],
  },
  aldol: {
    id: 'aldol-notes',
    title: 'Aldol tutoring notes',
    slides: [],
    summary: 'NaOH makes the acetaldehyde enolate. Addition gives a β-hydroxyaldehyde, and E1cb dehydration gives crotonaldehyde.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'The enolate carbon is the nucleophile.',
          'Condensation is E1cb: deprotonate, then lose HO⁻.',
        ],
      },
      {
        category: 'traps',
        items: [
          'Never draw H₃O⁺ in this basic aldol.',
          'LDA at −78 °C and NaOEt at room temperature select different enolates on unsymmetrical ketones.',
        ],
      },
      {
        category: 'practice',
        items: ['Acetaldehyde + NaOH, then heat, gives crotonaldehyde.'],
      },
      {
        category: 'speaker',
        items: ['Keep every proton-transfer arrow in base: HO⁻ or H₂O only.'],
      },
    ],
    related: [{ label: 'Claisen and crossed aldol', pageId: 'claisen-dieckmann' }],
  },
  michael: {
    id: 'michael-notes',
    title: 'Michael addition notes',
    slides: [],
    summary: 'A soft malonate enolate adds 1,4 to methyl vinyl ketone and gives a 1,5-dicarbonyl after protonation.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Soft nucleophiles prefer the β-carbon of an enone.',
          'Hard nucleophiles such as CH₃Li prefer 1,2-addition.',
        ],
      },
      {
        category: 'traps',
        items: [
          'NaBH₄ reduces the carbonyl; it is not a Michael donor.',
          'The first intermediate is an enolate, not the neutral diketone.',
        ],
      },
      {
        category: 'practice',
        items: ['Predict 1,2 vs 1,4 for CH₃Li, cuprates, NaBH₄, and malonate enolates.'],
      },
      {
        category: 'speaker',
        items: ['Have the student label α, β, and carbonyl carbon before choosing the attack site.'],
      },
    ],
    related: [{ label: 'Robinson annulation', pageId: 'robinson' }],
  },
}

export const orgo2PredictorNotes: StudyPage = {
  id: 'orgo2-predictor',
  title: 'Orgo II predictor checklist',
  slides: [],
  summary:
    'Classify the electrophile, the nucleophile, the directing or regiochemical rule, and the pH before choosing a product.',
  blocks: [
    {
      category: 'teaching',
      items: [
        'EAS: identify the directing group on the ring that is actually present under the reaction conditions.',
        'Carbonyls: rank electrophilicity, then decide 1,2 vs 1,4 or addition vs substitution.',
        'Enolates: LDA/−78 °C is kinetic; weaker bases at higher temperature can equilibrate.',
      ],
    },
    {
      category: 'traps',
      items: [
        'Aniline in mixed acid is anilinium and meta-directing.',
        'HO⁻ never belongs in an acid-catalyzed acetal or Fischer mechanism.',
        'Soft nucleophiles do Michael addition; hard nucleophiles do 1,2-addition.',
      ],
    },
  ],
  table: {
    caption: 'High-yield Orgo II distinctions',
    headers: ['Question', 'Look at', 'Typical answer'],
    rows: [
      ['Toluene EAS', 'methyl donor', 'ortho/para'],
      ['Nitrobenzene EAS', 'NO₂ withdrawer', 'meta'],
      ['Aniline + mixed acid', 'NH₃⁺', 'meta'],
      ['Enone + cuprate', 'soft nucleophile', '1,4-addition'],
      ['Enone + CH₃Li or NaBH₄', 'hard nucleophile', '1,2-addition'],
      ['Ester enolate + aldehyde', 'no leaving group', 'aldol'],
      ['Ester enolate + ester', 'RO⁻ can leave', 'Claisen'],
    ],
  },
}

function page(
  id: string,
  title: string,
  summary: string,
  teaching: string[],
  traps: string[],
  related: StudyPage['related'] = [],
): StudyPage {
  return {
    id,
    title,
    slides: [],
    summary,
    blocks: [
      { category: 'teaching', items: teaching },
      { category: 'traps', items: traps },
    ],
    related,
  }
}

export const orgo2ReferencePages: StudyPage[] = [
  {
    id: 'orgo2-overview',
    title: 'Orgo II overview',
    slides: [],
    summary:
      'Organic Chemistry II in this app covers pericyclic reactions, aromatic substitution, carbonyl chemistry, acyl substitution, enolates, and amines.',
    blocks: [
      {
        category: 'teaching',
        items: [
          'Ten interactive steppers carry the core mechanisms. The pages below hold the remaining high-yield reactions.',
          'Alcohol, ether, and epoxide reference pages stay in the Orgo I library and are linked rather than copied.',
        ],
      },
      {
        category: 'traps',
        items: ['Keep acid-catalyzed and base-catalyzed mechanisms in the correct pH.'],
      },
    ],
    related: [
      { label: 'Orgo I alcohol conversions', pageId: 'alcohol-matrix', courseId: 'orgo1' },
      { label: 'Orgo I ethers and epoxides', pageId: 'epoxide-opening', courseId: 'orgo1' },
    ],
  },
  page(
    'pericyclic-overview',
    'Electrocyclic reactions',
    'Electrocyclic reactions close or open a ring by a concerted π reorganization. Thermal and photochemical rules reverse with the electron count.',
    [
      'A 4π electrocyclic ring closure is conrotatory under heat and disrotatory under light.',
      'A 6π electrocyclic ring closure is disrotatory under heat and conrotatory under light.',
    ],
    ['Do not apply Diels–Alder endo language to a simple electrocyclic closure.', 'Count the π electrons in the conjugated system that actually rearranges.'],
    [{ label: 'Diels–Alder stepper', mechanismId: 'diels-alder' }],
  ),
  page(
    'cope-claisen',
    'Cope and Claisen rearrangements',
    'These are [3,3] sigmatropic rearrangements. Cope uses a 1,5-diene. Claisen uses an allyl vinyl ether.',
    [
      'Both reactions proceed through a cyclic six-electron transition state.',
      'The Claisen rearrangement converts an allyl vinyl ether into a γ,δ-unsaturated carbonyl.',
    ],
    ['Watch the atom numbering: the new σ bond forms between the ends of the two allyl-like fragments.'],
  ),
  page(
    'photocycloaddition',
    '[2+2] photocycloaddition',
    'Thermal [2+2] cycloaddition is forbidden for ordinary alkenes. Light can promote a [2+2] path to a cyclobutane.',
    ['Photochemical [2+2] is the usual classroom route to cyclobutanes from alkenes or enones.'],
    ['Do not draw a thermal concerted [2+2] for two simple alkenes.'],
  ),
  page(
    'nas-aromatic',
    'NAS addition–elimination',
    'Nucleophilic aromatic substitution needs a strong withdrawer ortho or para to a leaving group. The Meisenheimer complex is the key intermediate.',
    [
      'Addition of the nucleophile breaks aromaticity. Loss of the leaving group restores it.',
      'o- or p-nitro groups stabilize the anionic intermediate by resonance.',
    ],
    ['A plain aryl halide without a strong withdrawer does not do this addition–elimination path.'],
  ),
  page(
    'benzyne',
    'Benzyne elimination–addition',
    'Aryl halides without nitro activation can still react with very strong bases through benzyne.',
    [
      'The base eliminates HX and forms a strained triple bond in the ring.',
      'The nucleophile then adds, and protonation restores the arene.',
    ],
    ['Benzyne can give rearranged substitution products because either end of the triple bond can be attacked.'],
  ),
  page(
    'eas-halogen-sulfon',
    'EAS halogenation and sulfonation',
    'Benzene + Br₂/FeBr₃ or Cl₂/FeCl₃ gives aryl halides. SO₃/H₂SO₄ gives benzenesulfonic acid.',
    [
      'The Lewis acid polarizes Br₂ so the ring can attack.',
      'Sulfonation is reversible, which makes SO₃H a useful temporary blocking group.',
    ],
    ['Iodination usually needs an oxidant. Do not treat I₂ like Br₂/FeBr₃.'],
    [{ label: 'Nitration stepper', mechanismId: 'eas-nitration' }],
  ),
  page(
    'friedel-crafts',
    'Friedel–Crafts alkylation and acylation',
    'AlCl₃ generates a carbocation or acylium ion. Alkylation can rearrange and polyalkylate. Acylation stops at the ketone and does not rearrange.',
    [
      'Acylation followed by Clemmensen or Wolff–Kishner reduction is the clean route to straight-chain alkylbenzenes.',
      'Strongly deactivated rings, including nitrobenzene, do not undergo Friedel–Crafts reactions.',
    ],
    ['A 1° alkyl halide can rearrange to a more stable cation before the ring attacks.', 'Aniline and other amines complex AlCl₃ and fail.'],
  ),
  page(
    'nitro-reduction',
    'Nitro reduction',
    'ArNO₂ is reduced to ArNH₂ with Sn/HCl, Fe/HCl, or catalytic hydrogenation.',
    ['Nitration followed by reduction is the standard route to anilines.'],
    ['Do not nitrate aniline directly in mixed acid if ortho/para products are required; the ring is protonated.'],
  ),
  page(
    'hydride-reductions',
    'NaBH₄ and LiAlH₄',
    'NaBH₄ reduces aldehydes and ketones. LiAlH₄ also reduces esters, acids, and amides.',
    [
      'Hydride adds to the carbonyl carbon. Workup protonates the alkoxide.',
      'LiAlH₄ reduces an amide to an amine.',
    ],
    ['NaBH₄ does not reduce ordinary esters or amides under standard conditions.', 'LiAlH₄ reacts violently with water and alcohols.'],
    [{ label: 'Grignard stepper', mechanismId: 'grignard' }],
  ),
  page(
    'wittig',
    'Wittig reaction',
    'A phosphorus ylide adds to an aldehyde or ketone and collapses to an alkene plus Ph₃P=O.',
    ['The oxaphosphetane intermediate fragments to the alkene.'],
    ['Stabilized ylides favor E alkenes. Unstabilized ylides often favor Z alkenes.'],
  ),
  page(
    'hydrates-cyanohydrin',
    'Hydrates and cyanohydrins',
    'Water adds to aldehydes and some ketones to give hydrates. HCN adds to give cyanohydrins.',
    ['Cyanohydrin formation is reversible and base-catalyzed in the usual drawing, with CN⁻ as the nucleophile.'],
    ['Most ketones form little hydrate. Formaldehyde and electron-poor carbonyls hydrate more.'],
    [{ label: 'Acetal stepper', mechanismId: 'acetal' }],
  ),
  page(
    'enamines',
    'Enamines',
    'A 2° amine plus a ketone gives an enamine after dehydration of the carbinolamine.',
    ['Enamines are nucleophilic at the β-carbon and are used for alkylation or acylation.'],
    ['A 1° amine gives an imine, not an enamine.'],
    [{ label: 'Imine stepper', mechanismId: 'imine' }],
  ),
  page(
    'carbonyl-reductions',
    'Wolff–Kishner and Clemmensen',
    'Both reactions reduce a ketone or aldehyde to a methylene group.',
    [
      'Wolff–Kishner uses hydrazine and strong base with heat.',
      'Clemmensen uses Zn(Hg) and HCl.',
    ],
    ['Choose Clemmensen for base-sensitive substrates and Wolff–Kishner for acid-sensitive substrates.'],
  ),
  page(
    'acyl-overview',
    'Acyl substitution overview',
    'Carboxylic acid derivatives react by addition–elimination. Reactivity follows the leaving-group ability and carbonyl electrophilicity.',
    ['Acid chloride > anhydride > ester ≈ acid > amide.'],
    ['Do not treat an amide like an acid chloride.'],
    [{ label: 'NAS stepper', mechanismId: 'nas-acyl' }],
  ),
  page(
    'ester-hydrolysis',
    'Saponification and ester hydrolysis',
    'Base hydrolysis of an ester is irreversible saponification. Acid hydrolysis is the reverse of Fischer esterification.',
    [
      'HO⁻ adds to the ester, the tetrahedral intermediate expels RO⁻, and the acid is deprotonated to a carboxylate.',
      'Acid hydrolysis protonates the carbonyl, adds water, and eliminates the alcohol.',
    ],
    ['Keep saponification in base and Fischer/acid hydrolysis in acid. Do not mix the proton-transfer arrows.'],
    [
      { label: 'Fischer stepper', mechanismId: 'fischer' },
      { label: 'Orgo I alcohols', pageId: 'alcohol-hx', courseId: 'orgo1' },
    ],
  ),
  page(
    'amide-hydrolysis',
    'Amide hydrolysis',
    'Amides hydrolyze slowly in strong acid or strong base with heat.',
    ['The tetrahedral intermediate eventually expels the amine or ammonia.'],
    ['Amides are the least reactive common acyl derivatives. Mild conditions usually fail.'],
  ),
  page(
    'transesterification',
    'Transesterification',
    'An ester plus a different alcohol, with acid or alkoxide catalysis, exchanges the alkoxy group.',
    ['The mechanism is acyl substitution through a tetrahedral intermediate.'],
    ['Neutral ethanol does not rapidly transesterify an ester without a catalyst.'],
  ),
  page(
    'socl2-acid-chloride',
    'Acid chlorides from SOCl₂',
    'A carboxylic acid + SOCl₂ gives an acid chloride, SO₂, and HCl.',
    ['The acid OH is converted into a chlorosulfite leaving group, then chloride substitutes.'],
    ['This is the usual way to climb the reactivity ladder from an acid to an acid chloride.'],
  ),
  page(
    'baeyer-villiger',
    'Baeyer–Villiger oxidation',
    'A ketone + peracid inserts oxygen next to the carbonyl and gives an ester.',
    ['The more substituted group usually migrates: H > 3° > 2° ≈ phenyl > 1° > methyl.'],
    ['Cyclic ketones give lactones.'],
  ),
  page(
    'hofmann-rearrangement',
    'Hofmann rearrangement',
    'A primary amide + Br₂/NaOH gives an amine with one fewer carbon.',
    ['The key intermediate is an isocyanate, which is hydrolyzed and decarboxylated to the amine.'],
    ['The product amine has lost the carbonyl carbon. Count carbons carefully.'],
  ),
  page(
    'claisen-dieckmann',
    'Claisen and Dieckmann condensations',
    'Ester enolates add to another ester and expel alkoxide. Dieckmann is the intramolecular Claisen.',
    [
      'The product β-ketoester is deprotonated by alkoxide, which drives the equilibrium.',
      'A full equivalent of base is required because the β-ketoester is more acidic than the starting ester.',
    ],
    ['Do not stop at the neutral β-ketoester in the basic flask. The anion is the immediate product.'],
    [{ label: 'Aldol stepper', mechanismId: 'aldol' }],
  ),
  page(
    'crossed-aldol',
    'Crossed aldol',
    'A crossed aldol works cleanly when one partner has no α-H or when a directed enolate is used.',
    ['LDA can preform one enolate and then add the second carbonyl.'],
    ['Two enolizable carbonyls usually give a mixture.'],
  ),
  page(
    'haloform',
    'α-Halogenation and the haloform reaction',
    'Ketones halogenate at the α-carbon. Methyl ketones can continue to a carboxylate plus haloform.',
    ['Base-promoted halogenation of a methyl ketone can replace all three methyl hydrogens.'],
    ['Acid-catalyzed halogenation usually stops after one substitution.'],
  ),
  page(
    'lda-alkylation',
    'LDA alkylation',
    'LDA makes a kinetic enolate that can be alkylated with a 1° alkyl halide.',
    ['Use a 1° unhindered halide. 3° halides eliminate.'],
    ['Do not use NaOEt if a single kinetic alkylation product is required on an unsymmetrical ketone.'],
  ),
  page(
    'malonic-acetoacetic',
    'Malonic and acetoacetic ester synthesis',
    'These acidic esters are alkylated, then hydrolyzed and decarboxylated.',
    [
      'Malonic ester synthesis gives substituted acetic acids.',
      'Acetoacetic ester synthesis gives substituted methyl ketones.',
    ],
    ['Decarboxylation requires a β-ketoacid. Do not skip hydrolysis.'],
    [{ label: 'Michael stepper', mechanismId: 'michael' }],
  ),
  page(
    'robinson',
    'Robinson annulation',
    'A Michael addition followed by an intramolecular aldol condensation builds a six-membered ring.',
    ['The Michael step makes a 1,5-dicarbonyl. The aldol step closes the ring.'],
    ['Identify which carbonyl becomes the enolate in each stage.'],
    [{ label: 'Michael stepper', mechanismId: 'michael' }],
  ),
  page(
    'amine-alkylation',
    'Amine alkylation and overalkylation',
    'Amines attack alkyl halides by SN2, but the product amine is often more nucleophilic than the starting amine.',
    ['Overalkylation can continue to quaternary ammonium salts.'],
    ['Direct alkylation is a poor way to make a pure 1° amine.'],
  ),
  page(
    'gabriel',
    'Gabriel synthesis',
    'Phthalimide is alkylated once, then cleaved to a 1° amine.',
    ['The phthalimide nitrogen is nucleophilic after deprotonation and cannot be alkylated twice as easily.'],
    ['Gabriel synthesis is for 1° amines, not 3° amines.'],
  ),
  page(
    'reductive-amination',
    'Reductive amination',
    'A carbonyl plus an amine forms an imine or iminium ion, which is reduced to an amine.',
    ['NaBH₃CN is a common reducing agent because it reduces the iminium ion faster than the carbonyl.'],
    ['This avoids the overalkylation problem of direct amine alkylation.'],
    [{ label: 'Imine stepper', mechanismId: 'imine' }],
  ),
  page(
    'hofmann-cope-elim',
    'Hofmann and Cope eliminations',
    'Hofmann elimination of a quaternary ammonium hydroxide gives the less substituted alkene. Cope elimination of an amine oxide is syn.',
    ['Hofmann regiochemistry is the opposite of Zaitsev E2 of alkyl halides.'],
    ['Do not assume Zaitsev always wins when the leaving group is NR₃.'],
  ),
  page(
    'diazonium',
    'Diazonium and Sandmeyer reactions',
    'Aniline + NaNO₂/HCl gives a diazonium salt. CuCl, CuBr, CuCN, HBF₄, H₃PO₂, or water then replace N₂.',
    ['N₂ is an outstanding leaving group, so diazonium chemistry installs groups that EAS cannot.'],
    ['Aryl diazonium salts are unstable when warm. Keep them cold until the substitution step.'],
  ),
]

export const orgo2ReferenceGroups: { title: string; pageIds: string[] }[] = [
  { title: 'Overview', pageIds: ['orgo2-overview'] },
  {
    title: 'Conjugated & Pericyclic',
    pageIds: ['pericyclic-overview', 'cope-claisen', 'photocycloaddition'],
  },
  {
    title: 'Aromatic',
    pageIds: ['nas-aromatic', 'benzyne', 'eas-halogen-sulfon', 'friedel-crafts', 'nitro-reduction'],
  },
  {
    title: 'Carbonyls',
    pageIds: ['hydride-reductions', 'wittig', 'hydrates-cyanohydrin', 'enamines', 'carbonyl-reductions'],
  },
  {
    title: 'Acyl Substitution',
    pageIds: [
      'acyl-overview',
      'ester-hydrolysis',
      'amide-hydrolysis',
      'transesterification',
      'socl2-acid-chloride',
      'baeyer-villiger',
      'hofmann-rearrangement',
    ],
  },
  {
    title: 'Enolates',
    pageIds: ['claisen-dieckmann', 'crossed-aldol', 'haloform', 'lda-alkylation', 'malonic-acetoacetic', 'robinson'],
  },
  {
    title: 'Amines',
    pageIds: ['amine-alkylation', 'gabriel', 'reductive-amination', 'hofmann-cope-elim', 'diazonium'],
  },
  {
    title: 'Orgo I alcohols, ethers & epoxides',
    pageIds: ['alcohol-matrix', 'epoxide-opening'],
  },
]
