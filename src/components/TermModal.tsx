import { useEffect, useRef, useState } from 'react'
import type { Term } from '../data/terms'
import { useCatalog } from '../data/catalog'
import { useUi } from '../i18n'
import { cn } from '../demos/kit'
import { IconArrowRight, IconX } from './icons'
import { ScaledDemo } from './ScaledDemo'

interface Props {
  term: Term | null
  list: Term[]
  onClose: () => void
  onSelect: (t: Term) => void
}

export function TermModal({ term, list, onClose, onSelect }: Props) {
  const [shown, setShown] = useState<Term | null>(term)
  const [visible, setVisible] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const ui = useUi()
  const { categories } = useCatalog()
  const returnFocus = useRef<HTMLElement | null>(null)

  // Montar / desmontar con transición
  useEffect(() => {
    if (term) {
      setShown(term)
      const id = requestAnimationFrame(() => setVisible(true))
      return () => cancelAnimationFrame(id)
    }
    setVisible(false)
    const t = window.setTimeout(() => setShown(null), 300)
    return () => window.clearTimeout(t)
  }, [term])

  const isOpen = term !== null

  // Bloquear scroll y manejar foco
  useEffect(() => {
    if (!isOpen) return
    returnFocus.current = document.activeElement as HTMLElement | null
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = prev
      returnFocus.current?.focus({ preventScroll: true })
    }
  }, [isOpen])

  const idx = shown ? list.findIndex((t) => t.id === shown.id) : -1
  const prev = idx >= 0 ? list[(idx - 1 + list.length) % list.length] : null
  const next = idx >= 0 ? list[(idx + 1) % list.length] : null

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && prev) onSelect(prev)
      if (e.key === 'ArrowRight' && next) onSelect(next)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, prev, next, onClose, onSelect])

  if (!shown) return null

  const catIndex = categories.findIndex((c) => c.id === shown.category)
  const MAX_RELATED = 9
  const related = list.filter((t) => t.category === shown.category && t.id !== shown.id).slice(0, MAX_RELATED)
  const navBtn =
    'inline-flex h-9 items-center gap-1.5 rounded-lg border border-line px-3 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent'

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="term-title"
    >
      <div
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-hero/60 backdrop-blur-sm transition-opacity duration-300',
          visible ? 'opacity-100' : 'opacity-0',
        )}
      />

      <div
        className={cn(
          'no-scrollbar relative grid h-[min(37rem,calc(100dvh-1.5rem))] w-full max-w-md grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_40px_80px_-24px_rgb(0_0_0/0.5)] transition-[opacity,translate,scale] duration-300 ease-soft md:h-[30rem] md:max-w-3xl md:grid-cols-[1.35fr_1fr] md:grid-rows-1',
          visible ? 'opacity-100' : 'translate-y-6 scale-[0.97] opacity-0',
        )}
      >
        <div className="h-56 border-b border-line bg-stage bg-dots p-5 md:h-auto md:border-b-0 md:border-r">
          <ScaledDemo key={shown.id} Demo={shown.Demo} narrow={shown.narrow} />
        </div>

        <div className="flex min-h-0 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <span className="pt-1 text-[13px] font-semibold text-accent">
              {String(catIndex + 1).padStart(2, '0')} · {categories[catIndex].name}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={ui.close}
              className="-mr-2 -mt-2 rounded-lg p-2 text-muted transition-colors hover:bg-ghost hover:text-ink"
            >
              <IconX className="size-4" />
            </button>
          </div>

          <div key={shown.id} className="no-scrollbar min-h-0 flex-1 animate-fade-in overflow-y-auto">
            <h2 id="term-title" className="mt-2 font-display text-3xl leading-none sm:text-[2.6rem]">
              {shown.name}
            </h2>
            <p className="mt-2 text-sm font-medium text-muted">{shown.alias}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{shown.description}</p>

            {related.length > 0 && (
              <div className="mt-5">
                <p className="mb-2 text-[13px] font-semibold text-ink">{ui.related}</p>
                <div className="flex flex-wrap gap-1.5 max-sm:[&>*:nth-child(n+7)]:hidden">
                  {related.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onSelect(r)}
                      className="rounded-full border border-line px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-accent"
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-line pt-4">
            <button type="button" onClick={() => prev && onSelect(prev)} className={navBtn} aria-label={ui.prevTerm}>
              <IconArrowRight className="size-3.5 rotate-180" />
              <span className="hidden sm:inline">{ui.previous}</span>
            </button>
            <span className="text-xs font-medium tabular-nums text-muted">
              {String(idx + 1).padStart(2, '0')} / {list.length}
            </span>
            <button type="button" onClick={() => next && onSelect(next)} className={navBtn} aria-label={ui.nextTerm}>
              <span className="hidden sm:inline">{ui.next}</span>
              <IconArrowRight className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
