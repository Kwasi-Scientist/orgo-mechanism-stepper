import { useEffect, useRef, useState } from 'react'
import { getReferencePage, referenceGroups } from '../data/notes'
import { NotesGate, NotesPanel } from './NotesPanel'

export function ReferenceLibrary({
  initialPageId,
  locked,
  onReveal,
  onOpenMechanism,
}: {
  initialPageId: string
  locked: boolean
  onReveal: () => void
  onOpenMechanism: (id: string) => void
}) {
  const [pageId, setPageId] = useState(initialPageId)
  const page = getReferencePage(pageId)
  const notesRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (window.matchMedia('(max-width: 1023px)').matches) {
      notesRef.current?.closest('main')?.scrollTo({ top: 0 })
    }
  }, [pageId])

  return (
    <div className="grid gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="order-2 rounded-2xl border border-[#2A2E33] bg-[#121417] p-4 lg:order-1">
        <h2 className="font-display text-lg font-semibold">More reactions</h2>
        <p className="mt-2 text-sm leading-6 text-[#A8A49C]">
          Alcohol conversions, other alkene additions, epoxides, and alkynes from the tutoring deck.
        </p>
        <div className="mt-4 space-y-4">
          {referenceGroups.map((group) => (
            <div key={group.title}>
              <p className="text-xs uppercase tracking-[0.14em] text-[#34D399]">{group.title}</p>
              <div className="mt-2 grid gap-1">
                {group.pageIds.map((id) => {
                  const item = getReferencePage(id)
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPageId(id)}
                      className={`rounded-xl px-3 py-2 text-left text-sm ${
                        pageId === id ? 'bg-[#F2F0EC] text-[#0C0D0E]' : 'text-[#A8A49C]'
                      }`}
                    >
                      {item.title}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>
      <section ref={notesRef} className="order-1 lg:order-2">
        {locked ? (
          <div className="space-y-3">
            <NotesGate message="Live Tutor Mode is on. Reference notes stay hidden until Reveal." />
            <button
              type="button"
              onClick={onReveal}
              className="rounded-full bg-[#F59E0B] px-4 py-2 text-sm font-semibold text-[#0C0D0E]"
            >
              Reveal
            </button>
          </div>
        ) : (
          <NotesPanel
            page={page}
            defaultOpen
            onOpenMechanism={onOpenMechanism}
            onOpenPage={setPageId}
          />
        )}
      </section>
    </div>
  )
}
