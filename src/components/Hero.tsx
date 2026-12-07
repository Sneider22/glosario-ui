import { useEffect, useRef, useState, type ComponentType, type CSSProperties, type PointerEvent } from 'react'
import type { Term } from '../data/terms'
import { useCatalog } from '../data/catalog'
import { useUi } from '../i18n'
import { cn } from '../demos/kit'
import { IconArrowRight } from './icons'
import { BadgeW, CheckboxW, DropdownW, InputW, SliderW, ToastW, ToggleW, TooltipW } from './HeroWidgets'

interface Item {
  id: string
  Widget: ComponentType
  pos: CSSProperties
  rotate: number
  depth: number
}

/** Componentes que orbitan el título. `id` apunta al término del glosario. */
const items: Item[] = [
  { id: 'toggle', Widget: ToggleW, pos: { top: '13%', left: '4%' }, rotate: -4, depth: 18 },
  { id: 'tooltip', Widget: TooltipW, pos: { top: '3%', left: '24%' }, rotate: 3, depth: 10 },
  { id: 'checkbox', Widget: CheckboxW, pos: { top: '42%', left: '2.5%' }, rotate: 3, depth: 26 },
  { id: 'slider', Widget: SliderW, pos: { top: '72%', left: '6%' }, rotate: -2, depth: 14 },
  { id: 'input', Widget: InputW, pos: { top: '4%', right: '19%' }, rotate: -2, depth: 12 },
  { id: 'toast', Widget: ToastW, pos: { top: '17%', right: '3%' }, rotate: 3, depth: 22 },
  { id: 'badge', Widget: BadgeW, pos: { top: '46%', right: '2.5%' }, rotate: -3, depth: 28 },
  { id: 'dropdown', Widget: DropdownW, pos: { top: '70%', right: '8%' }, rotate: 2, depth: 16 },
]


export function Hero({ onOpen }: { onOpen: (t: Term) => void }) {
  const section = useRef<HTMLElement>(null)
  const ui = useUi()
  const { categories, terms } = useCatalog()
  const byId = (id: string) => terms.find((t) => t.id === id)!
  const [auto, setAuto] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const active = hover ?? auto
  const term = byId(items[active].id)

  useEffect(() => {
    if (hover !== null) return
    const id = window.setInterval(() => setAuto((i) => (i + 1) % items.length), 2600)
    return () => window.clearInterval(id)
  }, [hover])

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !section.current) return
    const r = section.current.getBoundingClientRect()
    section.current.style.setProperty('--mx', (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3))
    section.current.style.setProperty('--my', (((e.clientY - r.top) / r.height - 0.5) * 2).toFixed(3))
  }

  const enter = (i: number) => setHover(i)
  const leave = () => {
    if (hover !== null) setAuto(hover)
    setHover(null)
  }

  return (
    <section
      ref={section}
      id="top"
      onPointerMove={onMove}
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col overflow-hidden bg-hero text-[#f4f2ee] transition-colors duration-700"
    >
      {/* Fondo: cuadrícula, órbitas y luz central */}
      <div className="hero-grid absolute inset-0 -z-10" />
      <div aria-hidden className="absolute left-1/2 top-[45%] -z-10 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06]" />
      <div aria-hidden className="absolute left-1/2 top-[45%] -z-10 size-[72rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.05]" />
      <div aria-hidden className="absolute left-1/2 top-[42%] -z-10 h-[28rem] w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/30 blur-[140px]" />

      {/* Componentes en órbita (escritorio) */}
      {items.map((it, i) => {
        const on = active === i
        const t = byId(it.id)
        return (
          <div
            key={it.id}
            className="absolute z-10 hidden xl:block"
            style={{
              ...it.pos,
              translate: `calc(var(--mx, 0) * ${-it.depth}px) calc(var(--my, 0) * ${-it.depth}px)`,
              transition: 'translate 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <div className="animate-float" style={{ animationDelay: `${-i * 0.9}s` }}>
              <div
                role="button"
                tabIndex={0}
                aria-label={`${t.name}: ${ui.viewDetail}`}
                onMouseEnter={() => enter(i)}
                onMouseLeave={leave}
                onFocus={() => enter(i)}
                onBlur={leave}
                onClick={() => onOpen(t)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(t))}
                className={cn(
                  'tokens-light cursor-pointer outline-none transition-[scale,opacity] duration-500 ease-soft',
                  on ? 'scale-[1.06] opacity-100' : 'scale-95 opacity-75 hover:opacity-100',
                )}
                style={{ rotate: `${it.rotate}deg` }}
              >
                <div
                  className={cn(
                    'rounded-2xl transition-shadow duration-500',
                    on && 'shadow-[0_0_0_2px_var(--accent),0_0_60px_-6px_var(--accent)]',
                  )}
                >
                  <it.Widget />
                </div>
                <span
                  className={cn(
                    'mt-3 flex items-center gap-2 text-xs font-medium transition-colors duration-300',
                    on ? 'text-hero-tint' : 'text-white/35',
                  )}
                >
                  <span className={cn('h-px bg-current transition-[width] duration-500 ease-soft', on ? 'w-6' : 'w-3')} />
                  {t.name.toLowerCase()}
                </span>
              </div>
            </div>
          </div>
        )
      })}

      {/* Centro */}
      <div className="relative z-0 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-5 pb-12 pt-10 text-center sm:py-16">
        <h1 className="animate-fade-in font-display text-[clamp(2.7rem,11.5vw,6.25rem)] leading-[0.95] xl:text-[clamp(3rem,6vw,6.25rem)]">
          <span className="sr-only">{ui.heroSr}</span>
          <span aria-hidden className="block">{ui.heroLead}</span>
          <span aria-hidden className="relative inline-block pb-3">
            <em key={term.id} className="inline-block animate-word not-italic text-hero-tint">
              {term.name}.
            </em>
            <svg
              key={`u-${term.id}`}
              viewBox="0 0 300 20"
              preserveAspectRatio="none"
              className="absolute bottom-0 left-0 h-3 w-full text-accent sm:h-4"
              aria-hidden
            >
              <path
                d="M3 14 C 70 4, 180 2, 297 11"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                className="animate-draw"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-[15px] font-medium leading-relaxed text-[#f4f2ee]/80 sm:text-lg">
          {ui.heroSub}
          <span className="hidden xl:inline">{ui.heroHint}</span>
        </p>

        <div className="mt-8 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:gap-3">
          <a
            href={`#${categories[0].id}`}
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-semibold text-on-accent shadow-[0_12px_30px_-10px] shadow-accent transition-transform hover:-translate-y-0.5 sm:px-6"
          >
            {ui.explore}
            <IconArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event('focus-search'))}
            className="inline-flex h-12 items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-5 text-sm font-medium backdrop-blur transition-colors hover:bg-white/10 sm:px-6"
          >
            {ui.search}
            <kbd className="hidden rounded border border-white/20 px-1.5 font-mono text-[11px] text-[#f4f2ee]/60 pointer-fine:inline">/</kbd>
          </button>
        </div>

        <p className="mt-8 hidden text-sm font-medium text-white/85 sm:block">
          {terms.length} {ui.components} <span className="mx-2 text-hero-tint">/</span> {categories.length} {ui.categories}{' '}
          <span className="mx-2 text-hero-tint">/</span> {ui.lightAndDark}
        </p>

        {/* Móvil y tablet: el componente que se está nombrando */}
        <div className="mt-10 w-full max-w-sm xl:hidden">
          <button
            type="button"
            onClick={() => onOpen(term)}
            className="tokens-light block w-full rounded-2xl bg-surface p-2 text-left shadow-[0_40px_70px_-25px_rgb(0_0_0/0.7),0_0_0_2px_var(--accent)]"
          >
            <div key={term.id} className="h-40 animate-fade-in rounded-xl border border-line bg-stage bg-dots p-3">
              <term.Demo />
            </div>
            <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-2.5">
              <span className="text-sm font-semibold text-ink">{term.name}</span>
              <span className="text-xs font-medium text-muted">{ui.viewDetail} ↗</span>
            </div>
          </button>
          <div className="mt-4 flex justify-center gap-1.5">
            {items.map((it, i) => (
              <button
                key={it.id}
                type="button"
                onClick={() => setAuto(i)}
                aria-label={byId(it.id).name}
                className="flex h-5 items-center"
              >
                <span className={cn('h-1 rounded-full transition-all duration-500 ease-soft', active === i ? 'w-5 bg-hero-tint' : 'w-1.5 bg-white/25')} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
