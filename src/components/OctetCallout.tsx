import type { OctetCallout as OctetCalloutData } from '../chem/types'

const statusLabel = {
  ok: 'octet OK',
  short: 'sextet',
  exceeded: 'octet exceeded',
  watch: 'watch octet',
}

export function OctetCallout({ data }: { data: OctetCalloutData }) {
  return (
    <section className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-4">
      <h3 className="font-display text-sm font-semibold tracking-wide text-[#F2F0EC]">Octet & formal-charge callout</h3>
      <ul className="mt-3 space-y-2">
        {data.atoms.map((atom) => (
          <li key={atom.name} className="flex items-center justify-between gap-3 text-sm">
            <span className="font-mono text-[#F2F0EC]">{atom.name}</span>
            <span className="text-[#A8A49C]">
              FC {atom.fc} · {atom.electrons} e⁻
            </span>
            <span
              className={
                atom.status === 'ok'
                  ? 'text-[#34D399]'
                  : atom.status === 'short'
                    ? 'text-[#60A5FA]'
                    : 'text-[#F59E0B]'
              }
            >
              {statusLabel[atom.status]}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm leading-6 text-[#A8A49C]">{data.note}</p>
    </section>
  )
}
