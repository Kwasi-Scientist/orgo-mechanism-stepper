import type { CourseId } from '../chem/types'
import { CATEGORY_LABEL, type RelatedLink, type StudyPage } from '../data/notes'

export function NotesPanel({
  page,
  defaultOpen = false,
  onOpenMechanism,
  onOpenPage,
}: {
  page: StudyPage
  defaultOpen?: boolean
  onOpenMechanism?: (id: string) => void
  onOpenPage?: (id: string, courseId?: CourseId) => void
}) {
  return (
    <details className="rounded-2xl border border-[#2A2E33] bg-[#121417] p-4" open={defaultOpen}>
      <summary className="cursor-pointer font-display text-base font-semibold text-[#F2F0EC]">
        {page.title}
        <span className="mt-1 block text-xs font-normal text-[#A8A49C]">
          {page.slides.length ? `Slides ${page.slides.join(', ')} · open for teaching notes` : 'Open for teaching notes'}
        </span>
      </summary>
      <p className="mt-3 text-sm leading-6 text-[#A8A49C]">{page.summary}</p>
      {page.blocks.map((block) => (
        <section key={block.category} className="mt-4">
          <h3 className="text-xs uppercase tracking-[0.14em] text-[#34D399]">{CATEGORY_LABEL[block.category]}</h3>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6 text-[#F2F0EC]">
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
      {page.table ? (
        <div className="mt-4 overflow-x-auto">
          <p className="mb-2 text-xs uppercase tracking-[0.14em] text-[#60A5FA]">{page.table.caption}</p>
          <table className="min-w-[640px] border-collapse text-left text-xs leading-5 text-[#F2F0EC]">
            <thead>
              <tr>
                {page.table.headers.map((header) => (
                  <th key={header} className="border border-[#2A2E33] bg-[#0C0D0E] px-2 py-2 font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {page.table.rows.map((row) => (
                <tr key={row.join('|')}>
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className="border border-[#2A2E33] px-2 py-2 align-top text-[#A8A49C]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {page.related?.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {page.related.map((link) => (
            <RelatedButton
              key={link.label}
              link={link}
              onOpenMechanism={onOpenMechanism}
              onOpenPage={onOpenPage}
            />
          ))}
        </div>
      ) : null}
    </details>
  )
}

function RelatedButton({
  link,
  onOpenMechanism,
  onOpenPage,
}: {
  link: RelatedLink
  onOpenMechanism?: (id: string) => void
  onOpenPage?: (id: string, courseId?: CourseId) => void
}) {
  return (
    <button
      type="button"
      onClick={() => {
        if (link.mechanismId) onOpenMechanism?.(link.mechanismId)
        if (link.pageId) onOpenPage?.(link.pageId, link.courseId)
      }}
      className="rounded-full border border-[#2A2E33] px-3 py-1 text-xs text-[#60A5FA]"
    >
      {link.label}
    </button>
  )
}

export function NotesGate({ message }: { message: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#2A2E33] p-4 text-sm text-[#A8A49C]">{message}</div>
  )
}
