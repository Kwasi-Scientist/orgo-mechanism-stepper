# Orgo Mechanism Stepper

Orgo Mechanism Stepper is a tutor-ready Organic Chemistry I and Organic Chemistry II web app for walking through reaction mechanisms one electron move at a time. Students can step through a mechanism, choose the next curved arrow, or decide which pathway a set of conditions should follow. Tutors can hide the teaching text until they are ready to reveal it.

The app is a static single-page site. There is no backend, no account system, and no server-side storage. Practice history stays in the browser.

**Live app:** [https://orgo-mechanism-stepper.vercel.app](https://orgo-mechanism-stepper.vercel.app)

Use the **Orgo I / Orgo II** switcher in the header to change courses. Shareable hash URLs such as `#/orgo2/explore/diels-alder` and `#/orgo1/predict` work on static Vercel hosting. Query strings such as `?course=orgo2&mode=practice&mech=acetal` are also accepted.

## Features

- Interactive mechanism steppers with custom SVG structures, lone pairs, formal charges, partial charges, wedges, dashes, and color-coded curved arrows
- A reaction-coordinate diagram synced to each step, with transition states marked ‡ and intermediates shown as valleys
- An octet and formal-charge callout for every step
- Acid/base pH-discipline callouts on the Orgo II mechanisms that need them
- **Step-by-step**, **Practice**, **Predictor**, **More reactions**, and **Live Tutor Mode** for both courses
- Collapsible tutoring notes
- A persistent author signature on every page and mode, including mobile

Arrow colors:

- Emerald: nucleophile or base source
- Amber: leaving-group departure
- Sky: π-bond movement or a hydride shift

## Organic Chemistry I reactions

1. **SN2** — `(R)-2-bromobutane` + `CN⁻` in DMSO → `(S)-2-cyanobutane`, with backside attack, Walden inversion, and an octet callout on the pentacoordinate transition state.
2. **SN1** — `(R)-3-bromo-3-methylhexane` + `H₂O` → racemic `3-methylhexan-3-ol`, with a planar carbocation and attack from both faces.
3. **E2** — `2-bromobutane` with `EtO⁻` (Zaitsev, *trans*-2-butene) or `t-BuO⁻` (Hofmann, 1-butene), including anti-periplanar geometry and a Newman view.
4. **E1** — `tert-butyl bromide` + `H₂O` / heat, sharing the same 3° carbocation used by SN1.
5. **HBr + propene** — Markovnikov addition through the more stable 2° carbocation.
6. **Br₂ + cyclohexene** — bromonium ion, anti opening, and the trans enantiomeric pair.
7. **Acid-catalyzed hydration** — `3-methyl-1-butene` with a 1,2-hydride shift to `2-methyl-2-butanol`. On the shift step, the arrow starts in the C3–H bond of the 2° carbocation and points to C2.

## Organic Chemistry II reactions

1. **Diels–Alder** — cyclopentadiene + maleic anhydride, concerted [4+2] cycloaddition to the *endo* adduct, with a secondary-orbital-overlap note.
2. **EAS nitration of benzene** — `NO₂⁺` generation, arenium ion, then re-aromatization.
3. **EAS directing effects** — nitration of anisole (ortho/para) versus nitrobenzene (meta).
4. **Grignard addition** — acetone + `CH₃MgBr` under anhydrous conditions, then `H₃O⁺` workup to *tert*-butanol.
5. **Acetal formation** — benzaldehyde + 2 `CH₃OH`, acid-catalyzed, through the hemiacetal and oxocarbenium ion.
6. **Imine formation** — cyclohexanone + `CH₃NH₂`, mild acid, through the carbinolamine and iminium ion.
7. **Fischer esterification** — acetic acid + ethanol, `H₂SO₄` catalyst, through the tetrahedral intermediate.
8. **Nucleophilic acyl substitution** — acetyl chloride + `CH₃NH₂` → *N*-methylacetamide.
9. **Aldol addition and condensation** — acetaldehyde + `NaOH` → β-hydroxyaldehyde → crotonaldehyde.
10. **Michael addition** — diethyl malonate enolate + methyl vinyl ketone → 1,5-dicarbonyl.

Acid-catalyzed Orgo II mechanisms stay in acid. The aldol mechanism stays in base. Grignard addition stays anhydrous until the separate acid workup.

## Tutoring notes

Each stepper and the Predictor page include collapsible notes.

Orgo I notes keep the original deck categories:

- Teaching moments
- Governing trends
- Exam traps and watch-outs
- Practice references
- Speaker notes
- Comparison tables, where a matrix belongs

The Orgo I Predictor page holds the SN2 / SN1 / E2 / E1 pathway matrix. The Orgo II Predictor covers directing effects, the carbonyl reactivity ladder, kinetic versus thermodynamic enolates, 1,2 versus 1,4 addition, aldol versus Claisen selectivity, and pH discipline.

In **Practice** and **Live Tutor Mode**, these notes stay hidden until the student answers the step or the tutor presses **Reveal**.

## More reactions

Reactions that are not full interactive steppers live in **More reactions**.

Orgo I:

- **Alcohol conversions:** 3° alcohol + HX, SOCl₂ / PBr₃, TsCl, E1 dehydration, POCl₃ / pyridine, and PCC vs Jones oxidation
- **Other alkene chemistry:** radical HBr with peroxides, hydroboration–oxidation, catalytic hydrogenation, mCPBA epoxidation, and epoxide opening
- **Alkynes:** alkene to alkyne, mercury-catalyzed Markovnikov hydration, and bulky-borane anti-Markovnikov hydration

Orgo II:

- **Conjugated & Pericyclic:** electrocyclic reactions, Cope and Claisen rearrangements, [2+2] photocycloaddition
- **Aromatic:** NAS addition–elimination, benzyne, EAS halogenation and sulfonation, Friedel–Crafts reactions, nitro reduction
- **Carbonyls:** NaBH₄ and LiAlH₄, Wittig, cyanohydrins, hydrates, enamines, Wolff–Kishner and Clemmensen
- **Acyl substitution:** saponification, ester and amide hydrolysis, transesterification, SOCl₂, Baeyer–Villiger, Hofmann rearrangement
- **Enolates:** Claisen and Dieckmann, crossed aldol, α-halogenation and haloform, LDA alkylation, malonic and acetoacetic ester synthesis, Robinson annulation
- **Amines:** alkylation, Gabriel synthesis, reductive amination, Hofmann and Cope eliminations, diazonium / Sandmeyer reactions

The Orgo II library links back to the existing Orgo I alcohol, ether, and epoxide pages instead of duplicating them.

## Modes

- **Step-by-step** — timeline, `←` / `→` / `R` shortcuts, synced energy diagram, octet callout, autoplay, and hints.
- **Practice: Choose the Next Arrow** — misconception feedback and a client-side mistake summary grouped by rule category.
- **Mechanism Predictor** — Orgo I scenarios scored with a four-factor checklist, then a jump into the matching stepper. Orgo II scenarios use the same layout with course-specific choices.
- **More reactions** — organized reference pages for the additional reactions.
- **Live Tutor Mode** — hides titles, explanations, hints, octet callouts, energy labels, and tutoring notes until **Reveal**. The mode works on the steppers, Practice, Predictor, and More reactions.

## Tech stack

- Vite 8
- React 19
- TypeScript
- Tailwind CSS 4
- Vitest
- oxlint

The production build is a static `dist/` folder. `vercel.json` rewrites unknown paths to `index.html`. Course and view state also live in the URL hash, so a direct load does not depend on a server route.

## Local setup

Node.js 20 or newer is recommended.

```bash
npm install
npm run dev
```

The development server prints a local URL, usually `http://localhost:5173`.

## Testing

```bash
npm test
npm run typecheck
npm run lint
```

`npm test` runs the Vitest data-integrity checks, including Orgo I deck coverage, Orgo II mechanism and Predictor coverage, and course-switcher routing.

## Building

```bash
npm run build
npm run preview
```

`npm run build` typechecks the project and writes the static site to `dist/`. `npm run preview` serves that build locally.

## Vercel deployment

Vercel detects Vite automatically. From the project root:

```bash
npx vercel
```

If asked, set the framework to Vite. The build command is `npm run build`, and the output directory is `dist`. You can also import the repository in the Vercel dashboard and keep those same build settings.

The current deployment is [https://orgo-mechanism-stepper.vercel.app](https://orgo-mechanism-stepper.vercel.app).

## Author

Made by Kwasi O.

- Website: [https://kwasi.xyz](https://kwasi.xyz)
- LinkedIn: [https://www.linkedin.com/in/kwasi-osae-kwapong/](https://www.linkedin.com/in/kwasi-osae-kwapong/)
