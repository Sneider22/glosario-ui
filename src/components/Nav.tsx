import { useState } from 'react'
import type { Group } from '../App'
import { cn } from '../demos/kit'
import { useUi } from '../i18n'
import { IconArrowRight, IconChevron } from './icons'

interface Props {
  groups: Group[]
  active: string
  onNavigate?: () => void
  /** Modo menú móvil: las categorías se despliegan al tocarlas, empiezan cerradas. */
  accordion?: boolean
}

export function Nav({ groups, active, onNavigate, accordion = false }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const ui = useUi()

  return (
    <nav aria-label={ui.index}>
      <p className="mb-2 pl-3 text-[13px] font-semibold text-ink">{ui.index}</p>
      <ol className="space-y-0.5">
        {groups.map((g) => {
          const current = g.id === active
          const open = accordion ? expanded === g.id : current
          const highlight = accordion ? open : current
          const number = String(g.index + 1).padStart(2, '0')

          const rowClass = cn(
            'relative flex w-full items-center gap-3 rounded-md py-2 pl-3 pr-2 text-left text-sm transition-colors',
            highlight ? 'bg-surface text-ink' : 'text-muted hover:text-ink',
          )
          const rowContent = (
            <>
              <span
                className={cn(
                  'absolute left-0 top-1/2 h-4 w-0.5 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-300',
                  highlight ? 'opacity-100' : 'opacity-0',
                )}
              />
              <span className={cn('text-xs font-semibold tabular-nums', highlight ? 'text-accent' : 'text-muted')}>{number}</span>
              <span className="flex-1 font-medium">{g.name}</span>
              {accordion ? (
                <IconChevron className={cn('size-4 text-muted transition-transform duration-300', open && 'rotate-180')} />
              ) : (
                <span className="text-xs font-medium tabular-nums text-muted">{g.terms.length}</span>
              )}
            </>
          )

          return (
            <li key={g.id}>
              {accordion ? (
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setExpanded(open ? null : g.id)}
                  className={rowClass}
                >
                  {rowContent}
                </button>
              ) : (
                <a href={`#${g.id}`} aria-current={current ? 'true' : undefined} className={rowClass}>
                  {rowContent}
                </a>
              )}

              <div className={cn('grid transition-[grid-template-rows] duration-500 ease-soft', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <ul className="overflow-hidden">
                  {accordion && (
                    <li>
                      <a
                        href={`#${g.id}`}
                        onClick={onNavigate}
                        tabIndex={open ? undefined : -1}
                        className="flex items-center gap-1.5 py-1.5 pl-11 pr-2 text-[13px] font-semibold text-accent"
                      >
                        {ui.viewSection}
                        <IconArrowRight className="size-3" />
                      </a>
                    </li>
                  )}
                  {g.terms.map((t) => (
                    <li key={t.id}>
                      <a
                        href={`#t-${t.id}`}
                        onClick={onNavigate}
                        tabIndex={open ? undefined : -1}
                        className="block py-1.5 pl-11 pr-2 text-[13px] text-muted transition-colors hover:text-accent"
                      >
                        {t.name}
                      </a>
                    </li>
                  ))}
                  <li className="h-2" />
                </ul>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
