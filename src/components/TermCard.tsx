import type { Term } from '../data/terms'
import { IconArrowRight } from './icons'
import { useUi } from '../i18n'

export function TermCard({ term, onOpen }: { term: Term; onOpen: (t: Term) => void }) {
  const { Demo } = term
  const ui = useUi()
  return (
    <article id={`t-${term.id}`} className="scroll-mt-24">
      <button
        type="button"
        onClick={() => onOpen(term)}
        className="group block w-full overflow-hidden rounded-xl border border-line bg-surface text-left transition-[border-color,box-shadow,translate] duration-300 ease-soft hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_14px_34px_-14px_rgb(13_35_58/0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <div className="relative h-44 border-b border-line bg-stage bg-dots p-4" aria-hidden>
          <Demo />
          <span className="absolute right-2.5 top-2.5 flex items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10px] font-medium text-bg opacity-0 transition-[opacity,translate] duration-300 ease-soft -translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
            {ui.viewDetail} <IconArrowRight className="size-2.5 -rotate-45" />
          </span>
        </div>
        <div className="p-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[15px] font-semibold tracking-tight">{term.name}</h3>
            <span className="truncate text-xs font-medium text-muted">{term.alias}</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{term.description}</p>
        </div>
      </button>
    </article>
  )
}
