import { useEffect, useState } from 'react'
import { EnergyDiagram } from './chem/EnergyDiagram'
import { MoleculeCanvas } from './chem/MoleculeCanvas'
import type { ArrowOption, CourseId } from './chem/types'
import { MistakeSummary } from './components/MistakeSummary'
import { NotesGate, NotesPanel } from './components/NotesPanel'
import { OctetCallout } from './components/OctetCallout'
import { PredictorQuiz } from './components/PredictorQuiz'
import { ReferenceLibrary } from './components/ReferenceLibrary'
import { Signature } from './components/Signature'
import {
  activeEnergy,
  activeSteps,
  courseForMechanism,
  courseForPage,
  getMechanism,
  getStudyPage,
  mechanismsFor,
  notesFor,
  predictorFor,
  predictorNotesFor,
  referenceGroupsFor,
  referencePagesFor,
} from './data'
import { loadSession, recordAttempt, resetSession, type SessionState } from './lib/session'
import { defaultTarget, formatHash, parseRoute, type AppMode } from './lib/route'

const NAV_LABEL: Record<string, string> = {
  sn2: 'SN2',
  sn1: 'SN1',
  e2: 'E2',
  e1: 'E1',
  hbr: 'HBr addition',
  br2: 'Br₂ addition',
  hydration: 'Hydration + shift',
  'diels-alder': 'Diels–Alder',
  'eas-nitration': 'EAS nitration',
  'eas-directing': 'Directing effects',
  grignard: 'Grignard',
  acetal: 'Acetal',
  imine: 'Imine',
  fischer: 'Fischer',
  'nas-acyl': 'Acyl NAS',
  aldol: 'Aldol',
  michael: 'Michael',
}

const COURSE_COPY: Record<CourseId, { eyebrow: string; blurb: string }> = {
  orgo1: {
    eyebrow: 'Organic Chemistry I',
    blurb: 'Tutor-ready SN1, SN2, E1, E2, electrophilic addition, and deck notes.',
  },
  orgo2: {
    eyebrow: 'Organic Chemistry II',
    blurb: 'Tutor-ready Diels–Alder, EAS, carbonyls, acyl substitution, enolates, and deck notes.',
  },
}

function readRoute() {
  if (typeof window === 'undefined') return parseRoute('', '')
  return parseRoute(window.location.hash, window.location.search)
}

export default function App() {
  const initial = readRoute()
  const [course, setCourse] = useState<CourseId>(initial.course)
  const [mode, setMode] = useState<AppMode>(initial.mode)
  const [referencePageId, setReferencePageId] = useState(
    initial.mode === 'reference' ? (initial.target ?? defaultTarget(initial.course, 'reference')!) : defaultTarget(initial.course, 'reference')!,
  )
  const [mechanismId, setMechanismId] = useState(
    initial.mode === 'explore' || initial.mode === 'practice'
      ? (initial.target ?? defaultTarget(initial.course, 'explore')!)
      : defaultTarget(initial.course, 'explore')!,
  )
  const [variantId, setVariantId] = useState('eto')
  const [stepIndex, setStepIndex] = useState(0)
  const [tutorMode, setTutorMode] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [autoplay, setAutoplay] = useState(false)
  const [hint, setHint] = useState(false)
  const [selected, setSelected] = useState<ArrowOption | null>(null)
  const [practiceResult, setPracticeResult] = useState<'idle' | 'wrong' | 'right'>('idle')
  const [session, setSession] = useState<SessionState>(() =>
    typeof localStorage === 'undefined' ? { attempts: 0, correct: 0, mistakes: [] } : loadSession(),
  )

  const courseMechanisms = mechanismsFor(course)
  const mechanism = getMechanism(mechanismId, course)
  const steps = activeSteps(mechanism, mechanism.variants ? variantId : undefined)
  const energy = activeEnergy(mechanism, mechanism.variants ? variantId : undefined)
  const step = steps[Math.min(stepIndex, steps.length - 1)]
  const hideTutor = tutorMode && !revealed
  const notesLocked = hideTutor || (mode === 'practice' && practiceResult !== 'right')
  const notes = notesFor(course)

  const previewArrows = mode === 'practice' ? selected?.arrows : step.scene.arrows

  const routeTarget = mode === 'predict' ? undefined : mode === 'reference' ? referencePageId : mechanism.id

  function writeRoute(nextCourse: CourseId, nextMode: AppMode, target?: string) {
    if (typeof window === 'undefined') return
    const hash = formatHash({ course: nextCourse, mode: nextMode, target })
    if (window.location.hash !== hash) window.history.replaceState(null, '', hash)
  }

  function applyCourse(next: CourseId) {
    const nextMech = defaultTarget(next, 'explore')!
    const nextPage = defaultTarget(next, 'reference')!
    setCourse(next)
    setMechanismId(nextMech)
    setReferencePageId(nextPage)
    setVariantId(next === 'orgo2' ? 'anisole' : 'eto')
    setStepIndex(0)
    setSelected(null)
    setPracticeResult('idle')
    setRevealed(false)
    setHint(false)
    writeRoute(next, mode, mode === 'predict' ? undefined : mode === 'reference' ? nextPage : nextMech)
  }

  function goTo(next: number) {
    const clamped = Math.max(0, Math.min(steps.length - 1, next))
    setStepIndex(clamped)
    setRevealed(false)
    setHint(false)
    setSelected(null)
    setPracticeResult('idle')
  }

  function chooseMechanism(id: string) {
    const nextCourse = courseForMechanism(id)
    const next = getMechanism(id, nextCourse)
    setCourse(nextCourse)
    setMechanismId(next.id)
    setStepIndex(0)
    setSelected(null)
    setPracticeResult('idle')
    setRevealed(false)
    setHint(false)
    if (next.id === 'e2') setVariantId('eto')
    if (next.variants?.[0]) setVariantId(next.variants[0].id)
    writeRoute(nextCourse, mode === 'practice' ? 'practice' : 'explore', next.id)
  }

  function openReference(pageId: string, courseId?: CourseId) {
    const nextCourse = courseId ?? courseForPage(pageId)
    setCourse(nextCourse)
    setReferencePageId(pageId)
    setMode('reference')
    setRevealed(false)
    writeRoute(nextCourse, 'reference', pageId)
  }

  useEffect(() => {
    writeRoute(course, mode, routeTarget)
  }, [course, mode, routeTarget])

  useEffect(() => {
    function onHash() {
      const next = readRoute()
      setCourse(next.course)
      setMode(next.mode)
      if (next.mode === 'reference') {
        setReferencePageId(next.target ?? defaultTarget(next.course, 'reference')!)
      } else if (next.mode !== 'predict') {
        const id = next.target ?? defaultTarget(next.course, 'explore')!
        const found = getMechanism(id, next.course)
        setMechanismId(found.id)
        if (found.variants?.[0]) setVariantId(found.variants[0].id)
      }
      setStepIndex(0)
      setRevealed(false)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') goTo(stepIndex + 1)
      if (event.key === 'ArrowLeft') goTo(stepIndex - 1)
      if (event.key === 'r' || event.key === 'R') goTo(0)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  useEffect(() => {
    if (!autoplay || mode !== 'explore') return
    const id = window.setInterval(() => {
      setStepIndex((value) => (value + 1) % steps.length)
    }, 2200)
    return () => window.clearInterval(id)
  }, [autoplay, mode, steps.length])

  function submitPractice(option: ArrowOption) {
    setSelected(option)
    if (option.correct) {
      setPracticeResult('right')
      setSession((current) => recordAttempt(current, true))
      return
    }
    setPracticeResult('wrong')
    setSession((current) =>
      recordAttempt(current, false, {
        mechanismId,
        stepId: step.id,
        optionId: option.id,
        category: option.category ?? 'Arrow Direction: Source → Sink',
        at: Date.now(),
      }),
    )
  }

  return (
    <div className="flex h-dvh flex-col bg-[#0C0D0E] text-[#F2F0EC]">
      <header className="shrink-0 border-b border-[#2A2E33] px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#34D399]">{COURSE_COPY[course].eyebrow}</p>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">Mechanism Stepper</h1>
            <p className="mt-1 text-sm text-[#A8A49C]">{COURSE_COPY[course].blurb}</p>
            <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Course switcher">
              {(['orgo1', 'orgo2'] as CourseId[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={course === item}
                  onClick={() => applyCourse(item)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    course === item ? 'bg-[#60A5FA] text-[#0C0D0E]' : 'border border-[#2A2E33] text-[#F2F0EC]'
                  }`}
                >
                  {item === 'orgo1' ? 'Orgo I' : 'Orgo II'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['explore', 'practice', 'predict', 'reference'] as AppMode[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setMode(item)
                  setRevealed(false)
                  writeRoute(course, item, item === 'predict' ? undefined : item === 'reference' ? referencePageId : mechanism.id)
                }}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  mode === item ? 'bg-[#34D399] text-[#0C0D0E]' : 'border border-[#2A2E33] text-[#F2F0EC]'
                }`}
              >
                {item === 'explore'
                  ? 'Step-by-step'
                  : item === 'practice'
                    ? 'Practice'
                    : item === 'predict'
                      ? 'Predictor'
                      : 'More reactions'}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setTutorMode((value) => !value)
                setRevealed(false)
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                tutorMode ? 'bg-[#F59E0B] text-[#0C0D0E]' : 'border border-[#2A2E33]'
              }`}
            >
              Live Tutor Mode
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto min-h-0 w-full max-w-7xl flex-1 overflow-y-auto px-4 py-5 sm:px-6">
        {mode !== 'predict' && mode !== 'reference' ? (
          <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
            {courseMechanisms.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseMechanism(item.id)}
                className={`shrink-0 rounded-full px-3 py-2 text-sm ${
                  mechanismId === item.id ? 'bg-[#F2F0EC] text-[#0C0D0E]' : 'border border-[#2A2E33] text-[#A8A49C]'
                }`}
              >
                {NAV_LABEL[item.id] ?? item.family}
              </button>
            ))}
          </div>
        ) : null}

        {mode === 'predict' ? (
          <PredictorQuiz
            key={course}
            scenarios={predictorFor(course)}
            notes={predictorNotesFor(course)}
            checklistTitle={course === 'orgo2' ? 'Orgo II checklist' : 'Four-factor checklist'}
            checklistItems={
              course === 'orgo2'
                ? [
                    'Identify the electrophile or nucleophile that is actually present.',
                    'Check directing effects, hard vs soft addition, or acyl reactivity.',
                    'Decide 1,2 vs 1,4, kinetic vs thermodynamic, or aldol vs Claisen.',
                    'Keep acid-catalyzed and base-catalyzed mechanisms in the correct pH.',
                  ]
                : undefined
            }
            checklistNote={
              course === 'orgo2'
                ? 'Donors direct ortho/para. Withdrawers and anilinium direct meta. Soft nucleophiles do 1,4-addition. Acid mechanisms never use HO⁻; base mechanisms never use H₃O⁺.'
                : undefined
            }
            notesLocked={hideTutor}
            onReveal={() => setRevealed(true)}
            onStepThrough={(id) => {
              chooseMechanism(id)
              setMode('explore')
            }}
            onOpenPage={openReference}
          />
        ) : mode === 'reference' ? (
          <ReferenceLibrary
            key={`${course}-${referencePageId}`}
            initialPageId={referencePageId}
            pages={referencePagesFor(course)}
            groups={referenceGroupsFor(course)}
            locked={hideTutor}
            onReveal={() => setRevealed(true)}
            onOpenMechanism={(id) => {
              chooseMechanism(id)
              setMode('explore')
            }}
            onOpenPage={openReference}
            resolvePage={(id) => getStudyPage(id, course)}
          />
        ) : (
          <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_300px]">
            <aside className="order-2 rounded-2xl border border-[#2A2E33] bg-[#121417] p-4 xl:order-1">
              <h2 className="font-display text-lg font-semibold">{hideTutor ? 'Mechanism' : mechanism.title}</h2>
              {hideTutor ? (
                <p className="mt-2 text-sm leading-6 text-[#A8A49C]">Details stay hidden until Reveal.</p>
              ) : (
                <>
                  <p className="mt-2 text-sm leading-6 text-[#A8A49C]">{mechanism.subtitle}</p>
                  <p className="mt-3 font-mono text-xs text-[#34D399]">{mechanism.rateLaw}</p>
                  <p className="mt-2 text-sm text-[#A8A49C]">{mechanism.conditions}</p>
                  <p className="mt-2 text-sm leading-6 text-[#A8A49C]">{mechanism.solventNote}</p>
                  {mechanism.sharedNote ? <p className="mt-3 text-sm leading-6 text-[#60A5FA]">{mechanism.sharedNote}</p> : null}
                  {mechanism.phDiscipline ? <p className="mt-3 text-sm leading-6 text-[#F59E0B]">{mechanism.phDiscipline}</p> : null}
                </>
              )}
              {mechanism.variants ? (
                <div className="mt-4 grid gap-2">
                  {mechanism.variants.map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setVariantId(variant.id)
                        setStepIndex(0)
                        setSelected(null)
                        setPracticeResult('idle')
                      }}
                      className={`rounded-xl border px-3 py-2 text-left text-sm ${
                        variantId === variant.id ? 'border-[#34D399] text-[#34D399]' : 'border-[#2A2E33]'
                      }`}
                    >
                      {variant.label}
                      <span className="mt-1 block text-xs text-[#A8A49C]">{variant.subtitle}</span>
                    </button>
                  ))}
                </div>
              ) : null}
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#A8A49C]">
                <span className="rounded-full border border-[#2A2E33] px-2 py-1">← → step</span>
                <span className="rounded-full border border-[#2A2E33] px-2 py-1">R reset</span>
              </div>
              <div className="mt-4 space-y-2 text-xs">
                <p><span className="text-[#34D399]">Emerald</span> nucleophile / base source</p>
                <p><span className="text-[#F59E0B]">Amber</span> leaving-group departure</p>
                <p><span className="text-[#60A5FA]">Sky</span> π-bond or hydride shift</p>
              </div>
            </aside>

            <section className="order-1 space-y-4 xl:order-2">
              <div className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-3 sm:p-4">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#A8A49C]">
                      Step {stepIndex + 1} of {steps.length}
                      {step.rds ? ' · rate-determining' : ''}
                    </p>
                    <h2 className="font-display text-xl font-semibold">{hideTutor ? 'Predict the next electron move' : step.title}</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => goTo(stepIndex - 1)} className="rounded-full border border-[#2A2E33] px-3 py-2 text-sm">
                      Back
                    </button>
                    <button type="button" onClick={() => goTo(stepIndex + 1)} className="rounded-full bg-[#34D399] px-3 py-2 text-sm font-semibold text-[#0C0D0E]">
                      Next
                    </button>
                    <button type="button" onClick={() => goTo(0)} className="rounded-full border border-[#2A2E33] px-3 py-2 text-sm">
                      Reset
                    </button>
                    {mode === 'explore' ? (
                      <button
                        type="button"
                        onClick={() => setAutoplay((value) => !value)}
                        className="rounded-full border border-[#2A2E33] px-3 py-2 text-sm"
                      >
                        {autoplay ? 'Pause' : 'Autoplay'}
                      </button>
                    ) : null}
                    {tutorMode && !revealed ? (
                      <button
                        type="button"
                        onClick={() => setRevealed(true)}
                        className="rounded-full bg-[#F59E0B] px-3 py-2 text-sm font-semibold text-[#0C0D0E]"
                      >
                        Reveal
                      </button>
                    ) : null}
                  </div>
                </div>
                <div className="overflow-x-auto">
                <div className="min-w-0 sm:min-w-[560px]">
                <MoleculeCanvas
                  scene={
                    hideTutor
                      ? { ...step.scene, annotations: undefined, newman: step.scene.newman }
                      : step.scene
                  }
                  arrows={mode === 'practice' ? previewArrows : hideTutor ? [] : step.scene.arrows}
                  title={step.title}
                />
                </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {steps.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => goTo(index)}
                      className={`rounded-full px-3 py-1 text-xs ${
                        index === stepIndex ? 'bg-[#F2F0EC] text-[#0C0D0E]' : 'border border-[#2A2E33] text-[#A8A49C]'
                      }`}
                    >
                      {hideTutor ? index + 1 : item.shortLabel}
                    </button>
                  ))}
                </div>
              </div>

              {mode === 'practice' ? (
                <div className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-4">
                  <h3 className="font-display text-lg font-semibold">Choose the next arrow</h3>
                  <p className="mt-1 text-sm text-[#A8A49C]">{step.practice.prompt}</p>
                  <div className="mt-3 grid gap-2">
                    {step.practice.options.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => submitPractice(option)}
                        className={`rounded-xl border px-3 py-3 text-left text-sm ${
                          selected?.id === option.id
                            ? option.correct
                              ? 'border-[#34D399] bg-[#34D399]/10'
                              : 'border-[#F59E0B] bg-[#F59E0B]/10'
                            : 'border-[#2A2E33]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  {practiceResult === 'wrong' && selected?.misconception ? (
                    <p className="mt-3 text-sm leading-6 text-[#F59E0B]">{selected.misconception}</p>
                  ) : null}
                  {practiceResult === 'wrong' ? (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelected(null)
                          setPracticeResult('idle')
                        }}
                        className="rounded-full border border-[#2A2E33] px-3 py-2 text-sm"
                      >
                        Retry
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          const answer = step.practice.options.find((option) => option.correct) ?? null
                          setSelected(answer)
                          setPracticeResult('right')
                        }}
                        className="rounded-full bg-[#34D399] px-3 py-2 text-sm font-semibold text-[#0C0D0E]"
                      >
                        Reveal answer
                      </button>
                    </div>
                  ) : null}
                  {practiceResult === 'right' ? (
                    <p className="mt-3 text-sm text-[#34D399]">Correct. The previewed arrows match this step.</p>
                  ) : null}
                </div>
              ) : null}

              {!hideTutor && (mode !== 'practice' || practiceResult === 'right') ? (
                <div className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-4">
                  <p className="text-sm leading-7 text-[#F2F0EC]">{step.explanation}</p>
                  {step.callout ? <p className="mt-3 text-sm leading-6 text-[#F59E0B]">{step.callout}</p> : null}
                  {hint ? <p className="mt-3 text-sm text-[#60A5FA]">{step.tutorHint}</p> : null}
                  <button type="button" onClick={() => setHint(true)} className="mt-3 text-sm text-[#34D399]">
                    Show hint
                  </button>
                </div>
              ) : hideTutor ? (
                <div className="rounded-2xl border border-dashed border-[#2A2E33] p-4 text-sm text-[#A8A49C]">
                  Tutor mode is on. Explanations and hints stay hidden until Reveal.
                </div>
              ) : null}
            </section>

            <aside className="order-3 space-y-4">
              <section className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-3">
                <h3 className="px-1 font-display text-sm font-semibold">Reaction-coordinate diagram</h3>
                <EnergyDiagram points={energy} activeIndex={step.energyIndex} hideLabels={hideTutor} />
                <p className="px-1 text-xs text-[#A8A49C]">Triangles mark transition states ‡. Circles mark minima and intermediate valleys.</p>
              </section>
              {!hideTutor && (mode !== 'practice' || practiceResult === 'right') ? <OctetCallout data={step.octet} /> : null}
              <MistakeSummary session={session} onReset={() => setSession(resetSession())} />
            </aside>
          </div>
        )}
        {mode !== 'predict' && mode !== 'reference' ? (
          <div className="mt-4">
            {notesLocked ? (
              <NotesGate
                message={
                  mode === 'practice'
                    ? 'Tutoring notes stay hidden until you answer this step or reveal the answer.'
                    : 'Live Tutor Mode is on. Tutoring notes stay hidden until Reveal.'
                }
              />
            ) : (
              <NotesPanel
                page={notes[mechanism.id] ?? notes[courseMechanisms[0].id]}
                onOpenMechanism={chooseMechanism}
                onOpenPage={openReference}
              />
            )}
          </div>
        ) : null}
      </main>
      <Signature />
    </div>
  )
}
