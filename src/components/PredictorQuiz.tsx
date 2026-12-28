import { useState } from 'react'
import type { PredictorScenario } from '../chem/types'
import type { StudyPage } from '../data/notes'
import { NotesGate, NotesPanel } from './NotesPanel'

const defaultChoices = ['SN1', 'SN2', 'E1', 'E2']
const defaultFactors: [string, string, string, string] = [
  '1. Substrate',
  '2. Nucleophile / base',
  '3. Leaving group',
  '4. Solvent',
]
const defaultChecklist = [
  'Substrate class: methyl / 1° / 2° / 3°',
  'Nucleophile or base strength and bulk',
  'Leaving-group ability',
  'Solvent: polar protic vs aprotic, plus heat',
]

export function PredictorQuiz({
  scenarios,
  notes,
  notesLocked,
  onReveal,
  onStepThrough,
  onOpenPage,
  checklistTitle = 'Four-factor checklist',
  checklistItems = defaultChecklist,
  checklistNote = 'Strong base → E2. Weak nucleophile + 3° + polar protic → SN1. Heat can tip that same cation to E1. Strong small nucleophile + methyl/1°/2° + polar aprotic → SN2.',
}: {
  scenarios: PredictorScenario[]
  notes: StudyPage
  notesLocked: boolean
  onReveal: () => void
  onStepThrough: (stepperId: string) => void
  onOpenPage: (pageId: string) => void
  checklistTitle?: string
  checklistItems?: string[]
  checklistNote?: string
}) {
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const scenario = scenarios[index]
  const choices = scenario.choices ?? defaultChoices
  const factors = scenario.factorLabels ?? defaultFactors
  const checklist = scenario.checklist ?? checklistItems

  return (
    <div className="space-y-4">
    <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
      <section className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-5">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A8A49C]">
          Scenario {index + 1} of {scenarios.length}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold">{scenario.title}</h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2">
          <Factor label={factors[0]} value={`${scenario.substrate} · ${scenario.substrateClass}`} />
          <Factor label={factors[1]} value={scenario.nucleophile} />
          <Factor label={factors[2]} value={scenario.leavingGroup} />
          <Factor label={factors[3]} value={`${scenario.solvent}${scenario.heat ? ' · heat (Δ)' : ''}`} />
        </dl>
        <div className={`mt-5 grid gap-2 ${choices.length > 4 ? 'sm:grid-cols-2' : 'grid-cols-2 sm:grid-cols-4'}`}>
          {choices.map((choice) => (
            <button
              key={choice}
              type="button"
              onClick={() => setPicked(choice)}
              className={`rounded-xl border px-3 py-3 font-display text-sm font-semibold ${
                picked === choice ? 'border-[#34D399] bg-[#34D399]/10 text-[#34D399]' : 'border-[#2A2E33] text-[#F2F0EC]'
              }`}
            >
              {choice}
            </button>
          ))}
        </div>
        {picked ? (
          <div className="mt-5 rounded-xl border border-[#2A2E33] bg-[#0C0D0E] p-4">
            <p className={picked === scenario.answer ? 'text-[#34D399]' : 'text-[#F59E0B]'}>
              {picked === scenario.answer ? 'Correct pathway.' : `Not quite. The expected path is ${scenario.answer}.`}
            </p>
            <p className="mt-2 text-sm leading-6 text-[#F2F0EC]">{scenario.reasoning}</p>
            <p className="mt-2 text-sm leading-6 text-[#A8A49C]">{scenario.whyNot}</p>
            <button
              type="button"
              onClick={() => onStepThrough(scenario.stepperId)}
              className="mt-4 rounded-full bg-[#34D399] px-4 py-2 text-sm font-semibold text-[#0C0D0E]"
            >
              Step through this mechanism →
            </button>
          </div>
        ) : null}
        <div className="mt-5 flex gap-2">
          <button
            type="button"
            disabled={index === 0}
            onClick={() => {
              setIndex((value) => value - 1)
              setPicked(null)
            }}
            className="rounded-full border border-[#2A2E33] px-4 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            disabled={index === scenarios.length - 1}
            onClick={() => {
              setIndex((value) => value + 1)
              setPicked(null)
            }}
            className="rounded-full border border-[#2A2E33] px-4 py-2 text-sm disabled:opacity-40"
          >
            Next scenario
          </button>
        </div>
      </section>
      <aside className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-5">
        <h3 className="font-display text-lg font-semibold">{scenario.checklistTitle ?? checklistTitle}</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-[#A8A49C]">
          {checklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
        <p className="mt-4 text-sm leading-6 text-[#A8A49C]">
          {scenario.checklistNote ?? checklistNote}
        </p>
      </aside>
    </div>
    {notesLocked ? (
      <div className="space-y-3">
        <NotesGate message="Live Tutor Mode is on. The pathway matrix stays hidden until Reveal, so it cannot give away the scenario." />
        <button
          type="button"
          onClick={onReveal}
          className="rounded-full bg-[#F59E0B] px-4 py-2 text-sm font-semibold text-[#0C0D0E]"
        >
          Reveal
        </button>
      </div>
    ) : (
      <NotesPanel page={notes} onOpenPage={onOpenPage} />
    )}
    </div>
  )
}

function Factor({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-[#2A2E33] bg-[#0C0D0E] p-3">
      <dt className="text-xs uppercase tracking-[0.14em] text-[#A8A49C]">{label}</dt>
      <dd className="mt-1 text-sm text-[#F2F0EC]">{value}</dd>
    </div>
  )
}
