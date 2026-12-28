import { RULE_CATEGORIES, type SessionState } from '../lib/session'

export function MistakeSummary({
  session,
  onReset,
}: {
  session: SessionState
  onReset: () => void
}) {
  const accuracy = session.attempts === 0 ? 0 : Math.round((session.correct / session.attempts) * 100)
  return (
    <section className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-sm font-semibold">Session mistake summary</h3>
          <p className="mt-1 text-sm text-[#A8A49C]">
            {session.correct}/{session.attempts} correct · {accuracy}% accuracy · stored only on this device
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="rounded-full border border-[#2A2E33] px-3 py-1 text-xs text-[#A8A49C] hover:text-[#F2F0EC]"
        >
          Reset session
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        {RULE_CATEGORIES.map((category) => {
          const count = session.mistakes.filter((item) => item.category === category).length
          return (
            <li key={category} className="flex items-center justify-between gap-3 text-sm">
              <span>{category}</span>
              <span className={count ? 'font-mono text-[#F59E0B]' : 'font-mono text-[#A8A49C]'}>{count}</span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
