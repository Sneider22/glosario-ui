import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useAccent, useTheme, type Accent } from '../hooks/useTheme'
import { categories, type Term } from '../data/terms'
import { search, splitMatch, type Match } from '../data/search'
import { cn } from '../demos/kit'
import { IconArrowRight, IconMenu, IconMoon, IconSearch, IconSun, IconX } from './icons'

const accents: { id: Accent; color: string; label: string }[] = [
  { id: 'blue', color: '#4169e1', label: 'Acento azul' },
  { id: 'violet', color: '#4f46e5', label: 'Acento morado' },
]

const fieldLabel: Record<Match['field'], string> = {
  name: 'Nombre',
  alias: 'También se dice',
  description: 'En la descripción',
}

function Highlight({ text, query }: { text: string; query: string }) {
  const parts = splitMatch(text, query)
  if (!parts) return <>{text}</>
  return (
    <>
      {parts[0]}
      <mark className="rounded-[3px] bg-accent/15 px-px text-accent">{parts[1]}</mark>
      {parts[2]}
    </>
  )
}

/** Recorta la descripción alrededor de la coincidencia. */
function snippet(text: string, query: string) {
  const parts = splitMatch(text, query)
  if (!parts || parts[0].length < 28) return text
  return '…' + text.slice(parts[0].length - 22)
}

interface Props {
  query: string
  onQuery: (q: string) => void
  onMenu: () => void
  onPick: (t: Term) => void
}

export function Header({ query, onQuery, onMenu, onPick }: Props) {
  const [dark, toggle] = useTheme()
  const [accent, setAccent] = useAccent()
  const input = useRef<HTMLInputElement>(null)
  const [focused, setFocused] = useState(false)
  const [cursor, setCursor] = useState(0)

  const results = useMemo(() => search(query, 3), [query])
  const open = focused && query.trim().length > 0

  useEffect(() => setCursor(0), [query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement !== input.current) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    const focus = () => input.current?.focus()
    window.addEventListener('keydown', onKey)
    window.addEventListener('focus-search', focus)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('focus-search', focus)
    }
  }, [])

  const pick = (t: Term) => {
    onPick(t)
    onQuery('')
    input.current?.blur()
  }

  const onInputKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      input.current?.blur()
      return
    }
    if (!results.length) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setCursor((c) => (c + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setCursor((c) => (c - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      pick(results[cursor].term)
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-5 lg:px-8">
        <button
          type="button"
          onClick={onMenu}
          aria-label="Abrir índice"
          className="-ml-1.5 rounded-md p-1.5 text-muted transition-colors hover:text-ink lg:hidden"
        >
          <IconMenu className="size-5" />
        </button>

        <a
          href="#"
          aria-label="Ir al inicio"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-ink font-mono text-[14px] font-semibold text-bg transition-transform hover:scale-105"
        >
          g/
        </a>

        <div className="relative ml-auto w-full max-w-xs">
          <label className="relative block">
            <span className="sr-only">Buscar componente</span>
            <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
            <input
              ref={input}
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              onKeyDown={onInputKey}
              placeholder="Buscar componente…"
              role="combobox"
              aria-expanded={open}
              aria-controls="search-suggestions"
              aria-activedescendant={open && results.length ? `sug-${results[cursor].term.id}` : undefined}
              autoComplete="off"
              className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-9 text-sm text-ink outline-none transition-[border-color,box-shadow] placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-accent/15"
            />
          </label>
          {query ? (
            <button
              type="button"
              onClick={() => onQuery('')}
              aria-label="Limpiar búsqueda"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted hover:text-ink"
            >
              <IconX className="size-3.5" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-line px-1.5 font-mono text-[11px] text-muted pointer-fine:sm:block">
              /
            </kbd>
          )}

          {/* Sugerencias */}
          <div
            className={cn(
              'fixed inset-x-3 top-[4.5rem] origin-top overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_60px_-20px_rgb(13_35_58/0.35)] transition-[opacity,scale] duration-200 ease-soft sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[26rem]',
              open ? 'scale-100 opacity-100' : 'pointer-events-none scale-[0.98] opacity-0',
            )}
          >
            {results.length > 0 ? (
              <ul id="search-suggestions" role="listbox" aria-label="Sugerencias" className="p-1.5">
                {results.map((m, i) => {
                  const cat = categories.find((c) => c.id === m.term.category)!
                  const on = i === cursor
                  return (
                    <li
                      key={m.term.id}
                      id={`sug-${m.term.id}`}
                      role="option"
                      aria-selected={on}
                      onMouseDown={(e) => e.preventDefault()}
                      onMouseEnter={() => setCursor(i)}
                      onClick={() => pick(m.term)}
                      className={cn('flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 transition-colors', on && 'bg-accent-soft')}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="truncate text-sm font-semibold text-ink">
                            {m.field === 'name' ? <Highlight text={m.term.name} query={query} /> : m.term.name}
                          </span>
                          <span className="shrink-0 text-xs text-muted">{cat.name}</span>
                        </div>
                        {m.field !== 'name' && (
                          <p className="mt-0.5 truncate text-xs text-muted">
                            <span className="font-medium text-ink/70">{fieldLabel[m.field]}: </span>
                            {m.field === 'alias' ? (
                              <Highlight text={m.term.alias} query={query} />
                            ) : (
                              <Highlight text={snippet(m.term.description, query)} query={query} />
                            )}
                          </p>
                        )}
                      </div>
                      <IconArrowRight className={cn('size-3.5 shrink-0 transition-[opacity,translate]', on ? 'text-accent opacity-100' : '-translate-x-1 opacity-0')} />
                    </li>
                  )
                })}
              </ul>
            ) : (
              <p className="px-4 py-5 text-center text-sm text-muted">Sin coincidencias para “{query.trim()}”</p>
            )}
          </div>
        </div>

        <div role="radiogroup" aria-label="Color de acento" className="hidden shrink-0 items-center gap-0.5 rounded-lg border border-line bg-surface p-1 sm:flex">
          {accents.map((a) => (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={accent === a.id}
              aria-label={a.label}
              onClick={() => setAccent(a.id)}
              className={cn('flex size-7 items-center justify-center rounded-md transition-colors', accent === a.id ? 'bg-ghost' : 'hover:bg-ghost/60')}
            >
              <span
                className={cn('size-3.5 rounded-full transition-transform duration-300', accent === a.id ? 'scale-110' : 'scale-90 opacity-60')}
                style={{ background: a.color }}
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-muted transition-colors hover:text-ink"
        >
          {dark ? <IconSun className="size-4" /> : <IconMoon className="size-4" />}
        </button>
      </div>
    </header>
  )
}
