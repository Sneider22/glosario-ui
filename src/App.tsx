import { useCallback, useEffect, useMemo, useState } from 'react'
import type { Category, Term } from './data/terms'
import { useCatalog } from './data/catalog'
import { useUi } from './i18n'
import { AccentSwitch, LangSwitch } from './components/Switches'
import { Header } from './components/Header'
import { Nav } from './components/Nav'
import { TermCard } from './components/TermCard'
import { Hero } from './components/Hero'
import { Footer } from './components/Footer'
import { TermModal } from './components/TermModal'
import { useScrollSpy } from './hooks/useScrollSpy'
import { normalize, scoreTerm } from './data/search'
import { cn } from './demos/kit'

export interface Group extends Category {
  index: number
  terms: Term[]
}

export default function App() {
  const [query, setQuery] = useState('')
  const [navOpen, setNavOpen] = useState(false)
  const ui = useUi()
  const { categories, terms } = useCatalog()

  const groups = useMemo<Group[]>(() => {
    const q = normalize(query.trim())
    const match = (t: Term) => !q || scoreTerm(t, q) !== null
    return categories
      .map((c, index) => ({ ...c, index, terms: terms.filter((t) => t.category === c.id && match(t)) }))
      .filter((g) => g.terms.length > 0)
  }, [query, categories, terms])

  const active = useScrollSpy(groups.map((g) => g.id))
  const closeNav = () => setNavOpen(false)

  // Con el menú móvil abierto, el fondo no hace scroll
  useEffect(() => {
    if (!navOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [navOpen])

  const [openId, setOpenId] = useState<string | null>(null)
  const openTerm = useCallback((t: Term) => setOpenId(t.id), [])
  const closeTerm = useCallback(() => setOpenId(null), [])
  const list = useMemo(() => {
    const visible = groups.flatMap((g) => g.terms)
    return visible.length ? visible : terms
  }, [groups, terms])
  const current = terms.find((t) => t.id === openId) ?? null

  return (
    <div className="min-h-dvh">
      <Header query={query} onQuery={setQuery} onMenu={() => setNavOpen(true)} onPick={openTerm} />

      <Hero onOpen={openTerm} />

      <div className="mx-auto flex max-w-7xl gap-10 px-5 lg:px-8">
        <aside className="no-scrollbar sticky top-16 hidden h-[calc(100dvh-4rem)] w-60 shrink-0 overflow-y-auto py-10 lg:block">
          <Nav groups={groups} active={active} />
        </aside>

        <main className="min-w-0 flex-1 pb-28">
          {groups.map((g) => (
            <section key={g.id} id={g.id} className="scroll-mt-20 pt-16">
              <div className="mb-6 flex items-baseline gap-3 border-b border-line pb-3">
                <span className="text-sm font-semibold tabular-nums text-accent">{String(g.index + 1).padStart(2, '0')}</span>
                <h2 className="font-display text-3xl tracking-tight sm:text-4xl">{g.name}</h2>
                <span className="ml-auto shrink-0 text-[13px] font-medium text-muted">{g.terms.length} {ui.terms}</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {g.terms.map((t) => (
                  <TermCard key={t.id} term={t} onOpen={openTerm} />
                ))}
              </div>
            </section>
          ))}

          {groups.length === 0 && (
            <div className="mt-16 rounded-xl border border-dashed border-line p-12 text-center">
              <p className="font-display text-2xl">{ui.noResults}</p>
              <p className="mt-1 text-sm text-muted">{ui.noTermMatches} “{query}”.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-5 rounded-lg bg-ink px-4 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                {ui.viewAll}
              </button>
            </div>
          )}
        </main>
      </div>

      <Footer />

      <TermModal term={current} list={list} onClose={closeTerm} onSelect={openTerm} />

      {/* Índice en móvil */}
      <div className={cn('fixed inset-0 z-50 lg:hidden', !navOpen && 'pointer-events-none')} aria-hidden={!navOpen}>
        <div
          onClick={closeNav}
          className={cn('absolute inset-0 bg-black/40 transition-opacity duration-300', navOpen ? 'opacity-100' : 'opacity-0')}
        />
        <aside
          className={cn(
            'no-scrollbar absolute inset-y-0 left-0 flex w-72 flex-col overflow-y-auto border-r border-line bg-bg px-3 pb-4 pt-6 transition-transform duration-500 ease-soft',
            navOpen ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          <Nav key={String(navOpen)} groups={groups} active={active} onNavigate={closeNav} accordion />
          <div className="min-h-6 flex-1" />

          <div className="mb-3 shrink-0 space-y-2.5 rounded-xl border border-line bg-surface p-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-ink">{ui.language}</span>
              <LangSwitch />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-semibold text-ink">{ui.color}</span>
              <AccentSwitch />
            </div>
          </div>

          <div className="relative isolate flex shrink-0 items-center gap-3 overflow-hidden rounded-xl bg-hero px-3.5 py-3 text-[#f4f2ee] transition-colors duration-700">
            <div className="hero-grid absolute inset-0 -z-10" />
            <div className="absolute -right-8 -top-10 -z-10 size-28 rounded-full bg-accent/50 blur-3xl" />
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f4f2ee] font-mono text-[13px] font-semibold text-hero">g/</span>
            <p className="font-display text-[15px] leading-tight">
              <span className="block">{ui.brandTop}</span>
              <span className="block text-hero-tint">{ui.brandBottom}</span>
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
