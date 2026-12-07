import { useTx } from '../i18n'
import { useLoop } from '../hooks/useLoop'
import { IconArrowRight, IconChevron, IconStar } from '../components/icons'
import { Cursor, Line, Screen, Stage, cn } from './kit'

export function HeroDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(8, 600)
  const r = Math.min(step, 4)
  const show = (k: number) =>
    cn('transition-[opacity,translate] duration-700 ease-soft', r >= k ? 'opacity-100' : 'translate-y-2 opacity-0')
  return (
    <Screen ref={ref}>
      <div className="flex h-5 items-center justify-between border-b border-line px-2.5">
        <span className="size-2 rounded-sm bg-ghost-strong" />
        <div className="flex gap-1.5">
          <Line className="h-1 w-4" />
          <Line className="h-1 w-4" />
          <Line className="h-1 w-4" />
        </div>
      </div>
      <div className="flex h-[calc(100%-1.25rem)] items-center gap-3 bg-accent-soft px-3">
        <div className="flex-1 space-y-1.5">
          <span className={cn('inline-block rounded-full bg-accent/15 px-1.5 py-px text-[7px] font-semibold tracking-wide text-accent', show(1))}>
            {tx('NUEVO', 'NEW')}
          </span>
          <div className={cn('space-y-1', show(2))}>
            <div className="h-2.5 w-full rounded bg-ink/80" />
            <div className="h-2.5 w-3/4 rounded bg-ink/80" />
          </div>
          <Line className={cn('w-5/6 bg-ink/20', show(3))} />
          <span className={cn('inline-flex rounded bg-accent px-2 py-1 text-[8px] font-semibold text-on-accent', show(4))}>{tx('Empezar', 'Get started')}</span>
        </div>
        <div className={cn('h-16 w-20 rounded-lg bg-linear-to-br from-accent to-accent/40', show(3))} />
      </div>
    </Screen>
  )
}

export function CardDemo() {
  const { ref, step } = useLoop(3, 1200)
  const prices = ['$24', '$18', '$32']
  return (
    <Screen ref={ref}>
      <div className="grid h-full grid-cols-3 items-center gap-2 px-2.5">
        {prices.map((p, i) => {
          const on = step === i
          return (
            <div
              key={p}
              className={cn(
                'rounded-md border bg-surface p-1.5 transition-all duration-500 ease-soft',
                on ? '-translate-y-1.5 border-accent/50 shadow-lg shadow-accent/15' : 'border-line',
              )}
            >
              <div className={cn('h-10 rounded transition-colors duration-500', on ? 'bg-accent/70' : 'bg-ghost')} />
              <Line className="mt-1.5 w-3/4 bg-ghost-strong" />
              <Line className="mt-1 h-1" />
              <div className="mt-1.5 flex items-center justify-between">
                <span className="text-[8px] font-semibold text-ink">{p}</span>
                <span className="h-3 w-6 rounded bg-accent" />
              </div>
            </div>
          )
        })}
      </div>
    </Screen>
  )
}

export function AccordionDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1400)
  const qs = [tx('¿Hacen envíos?', 'Do you ship?'), tx('¿Cómo puedo pagar?', 'How can I pay?'), tx('¿Aceptan devoluciones?', 'Do you accept returns?')]
  return (
    <Stage ref={ref}>
      <div className="w-52 divide-y divide-line rounded-lg border border-line bg-surface">
        {qs.map((q, i) => {
          const open = step === i
          return (
            <div key={q} className="px-2.5">
              <div className="flex items-center justify-between py-1.5 text-[10px] font-medium">
                <span className={cn('transition-colors duration-300', open ? 'text-accent' : 'text-ink')}>{q}</span>
                <IconChevron className={cn('size-3 transition-transform duration-500 ease-soft', open ? 'rotate-180 text-accent' : 'text-muted')} />
              </div>
              <div className={cn('grid transition-[grid-template-rows] duration-500 ease-soft', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
                <div className="overflow-hidden">
                  <div className="space-y-1 pb-2">
                    <Line />
                    <Line className="w-2/3" />
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Stage>
  )
}

export function CarouselDemo() {
  const { ref, step } = useLoop(3, 1600)
  const slides = ['from-accent to-accent/45', 'from-ink/75 to-ink/35', 'from-accent/70 to-ink/45']
  const arrow = 'absolute top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#18181b] shadow'
  return (
    <Screen ref={ref}>
      <div className="absolute inset-2.5 overflow-hidden rounded-md">
        <div className="flex h-full transition-transform duration-700 ease-soft" style={{ transform: `translateX(-${step * 100}%)` }}>
          {slides.map((s, i) => (
            <div key={i} className={cn('flex h-full w-full shrink-0 flex-col justify-end gap-1 bg-linear-to-br px-8 pb-5', s)}>
              <div className="h-2 w-1/2 rounded bg-white/90" />
              <div className="h-1.5 w-1/3 rounded bg-white/60" />
            </div>
          ))}
        </div>
        <span className={cn(arrow, 'left-1.5')}>
          <IconChevron className="size-3 rotate-90" />
        </span>
        <span className={cn(arrow, 'right-1.5')}>
          <IconChevron className="size-3 -rotate-90" />
        </span>
        <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1">
          {slides.map((_, i) => (
            <span
              key={i}
              className={cn('h-1 rounded-full transition-all duration-500 ease-soft', step === i ? 'w-3.5 bg-white' : 'w-1 bg-white/50')}
            />
          ))}
        </div>
      </div>
    </Screen>
  )
}

export function CtaDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1100)
  const pressed = step === 2
  return (
    <Stage ref={ref} className="relative flex-col gap-1.5">
      <div className="h-2.5 w-32 rounded bg-ghost-strong" />
      <Line className="w-40" />
      <span
        className={cn(
          'mt-3 inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-[11px] font-semibold text-on-accent shadow-lg shadow-accent/30 transition-transform duration-200',
          pressed ? 'scale-95' : 'animate-ripple',
        )}
      >
        {tx('Empieza gratis', 'Start for free')}
        <IconArrowRight className="size-3" />
      </span>
      <Cursor
        className="transition-[left,top] duration-700 ease-soft"
        style={step === 0 ? { left: '80%', top: '88%' } : { left: '55%', top: '66%' }}
      />
    </Stage>
  )
}

const TEAM = [
  { i: 'AM', c: 'bg-accent text-white' },
  { i: 'LR', c: 'bg-[#0d233a] text-white' },
  { i: 'JP', c: 'bg-[#a5c1dc] text-[#0d233a]' },
  { i: 'SG', c: 'bg-amber-500 text-white' },
]

export function AvatarDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(6, 700)
  const n = Math.min(step + 1, 4)
  return (
    <Stage ref={ref} className="gap-6">
      <span className="relative">
        <span className="flex size-12 items-center justify-center rounded-full bg-linear-to-br from-accent to-[#a5c1dc] text-sm font-semibold text-white">
          SA
        </span>
        <span className="absolute bottom-0.5 right-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-stage">
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60" />
        </span>
      </span>
      <div>
        <div className="flex -space-x-2">
          {TEAM.map((p, i) => (
            <span
              key={p.i}
              className={cn(
                'flex size-8 items-center justify-center rounded-full text-[9px] font-semibold ring-2 ring-stage transition-[opacity,translate,scale] duration-500 ease-soft',
                p.c,
                i < n ? 'scale-100 opacity-100' : 'translate-x-2 scale-75 opacity-0',
              )}
            >
              {p.i}
            </span>
          ))}
          <span
            className={cn(
              'flex size-8 items-center justify-center rounded-full bg-ghost-strong text-[9px] font-semibold text-ink ring-2 ring-stage transition-opacity duration-500',
              n === 4 ? 'opacity-100' : 'opacity-0',
            )}
          >
            +5
          </span>
        </div>
        <p className="mt-1.5 font-mono text-[9px] text-muted">{n === 4 ? 9 : n} {tx('en el equipo', 'on the team')}</p>
      </div>
    </Stage>
  )
}

const ROWS = [
  { n: 'Ana López', s: 'Pagado', m: 120 },
  { n: 'Carlos Ruiz', s: 'Pendiente', m: 85 },
  { n: 'María Gil', s: 'Pagado', m: 240 },
  { n: 'Luis Pérez', s: 'Vencido', m: 60 },
]
const STATUS_EN: Record<string, string> = { Pagado: 'Paid', Pendiente: 'Pending', Vencido: 'Overdue' }
const STATUS: Record<string, string> = {
  Pagado: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  Pendiente: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
  Vencido: 'bg-red-500/15 text-red-700 dark:text-red-300',
}

export function DataTableDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1500)
  const idx = ROWS.map((_, i) => i)
  const order = step === 0 ? idx : [...idx].sort((a, b) => (step === 1 ? ROWS[b].m - ROWS[a].m : ROWS[a].m - ROWS[b].m))
  const H = 20
  const cols = 'grid grid-cols-[1.4fr_1fr_0.8fr] items-center'
  return (
    <Screen ref={ref}>
      <div className="px-2.5 pt-1.5 text-[8.5px]">
        <div className={cn(cols, 'border-b border-line pb-1 font-semibold text-muted')}>
          <span>{tx('Cliente', 'Customer')}</span>
          <span>{tx('Estado', 'Status')}</span>
          <span className={cn('flex items-center justify-end gap-0.5 transition-colors', step > 0 && 'text-accent')}>
            {tx('Monto', 'Amount')}
            <IconChevron className={cn('size-2.5 transition-transform duration-300', step === 2 && 'rotate-180', step === 0 && 'opacity-30')} />
          </span>
        </div>
        <div className="relative" style={{ height: ROWS.length * H }}>
          {ROWS.map((r, i) => (
            <div
              key={r.n}
              className={cn(cols, 'absolute inset-x-0 border-b border-line/70 transition-[top] duration-700 ease-soft')}
              style={{ top: order.indexOf(i) * H, height: H }}
            >
              <span className="truncate font-medium text-ink">{r.n}</span>
              <span>
                <span className={cn('rounded-full px-1.5 py-px text-[7.5px] font-semibold', STATUS[r.s])}>{tx(r.s, STATUS_EN[r.s])}</span>
              </span>
              <span className="text-right font-mono text-ink">${r.m}</span>
            </div>
          ))}
        </div>
        <p className="mt-1.5 text-right font-mono text-[7.5px] text-muted">1–4 {tx('de', 'of')} 28</p>
      </div>
    </Screen>
  )
}

export function PricingDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 2000)
  const yearly = step === 1
  const plans = [
    { n: tx('Básico', 'Basic'), m: 9, y: 7, pop: false },
    { n: 'Pro', m: 19, y: 15, pop: true },
    { n: tx('Empresa', 'Business'), m: 49, y: 39, pop: false },
  ]
  return (
    <Stage ref={ref} className="flex-col gap-3">
      <div className="flex items-center gap-1.5 text-[9px] font-medium">
        <span className={yearly ? 'text-muted' : 'text-ink'}>{tx('Mensual', 'Monthly')}</span>
        <span className={cn('flex h-3.5 w-6 items-center rounded-full p-0.5 transition-colors duration-300', yearly ? 'bg-accent' : 'bg-ghost-strong')}>
          <span className={cn('size-2.5 rounded-full bg-white shadow transition-transform duration-300 ease-soft', yearly && 'translate-x-2.5')} />
        </span>
        <span className={yearly ? 'text-ink' : 'text-muted'}>
          {tx('Anual', 'Yearly')} <span className="text-emerald-600 dark:text-emerald-400">-20%</span>
        </span>
      </div>
      <div className="flex items-end gap-1.5">
        {plans.map((p) => (
          <div
            key={p.n}
            className={cn(
              'relative w-[74px] rounded-lg border bg-surface p-2 text-center',
              p.pop ? '-translate-y-1 border-accent shadow-lg shadow-accent/20' : 'border-line',
            )}
          >
            {p.pop && (
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-accent px-1.5 py-px text-[7px] font-bold text-on-accent">POPULAR</span>
            )}
            <p className="text-[9px] font-semibold text-ink">{p.n}</p>
            <p className="mt-1 font-display text-xl leading-none text-ink">
              <span key={`${p.n}-${step}`} className="inline-block animate-word">${yearly ? p.y : p.m}</span>
            </p>
            <p className="font-mono text-[7px] text-muted">{tx('/mes', '/mo')}</p>
            <span className={cn('mt-1.5 block rounded py-0.5 text-[7.5px] font-semibold', p.pop ? 'bg-accent text-on-accent' : 'bg-ghost text-ink')}>{tx('Elegir', 'Choose')}</span>
          </div>
        ))}
      </div>
    </Stage>
  )
}

const REVIEWS = [
  { n: 'María G.', r: ['Diseñadora', 'Designer'], i: 'MG' },
  { n: 'Carlos R.', r: ['Fundador', 'Founder'], i: 'CR' },
  { n: 'Ana P.', r: ['Desarrolladora', 'Developer'], i: 'AP' },
]

export function TestimonialsDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1800)
  const p = REVIEWS[step]
  return (
    <Stage ref={ref} className="flex-col gap-2.5">
      <div className="relative w-56 rounded-xl border border-line bg-surface p-3 shadow-sm">
        <span className="absolute -top-2.5 left-3 font-display text-4xl leading-none text-accent">“</span>
        <div key={step} className="animate-fade-in">
          <div className="flex gap-0.5 text-amber-400">
            {[0, 1, 2, 3, 4].map((i) => (
              <IconStar key={i} className="size-2.5" />
            ))}
          </div>
          <div className="mt-1.5 space-y-1">
            <Line />
            <Line className="w-5/6" />
            <Line className="w-2/3" />
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-accent text-[8px] font-semibold text-on-accent">{p.i}</span>
            <div>
              <p className="text-[9.5px] font-semibold text-ink">{p.n}</p>
              <p className="text-[8px] text-muted">{tx(p.r[0], p.r[1])}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-1">
        {REVIEWS.map((_, i) => (
          <span key={i} className={cn('h-1 rounded-full transition-all duration-500 ease-soft', step === i ? 'w-3.5 bg-accent' : 'w-1 bg-ghost-strong')} />
        ))}
      </div>
    </Stage>
  )
}

const EVENTS = [
  ['2019', 'La idea', 'The idea'],
  ['2021', 'Primer cliente', 'First client'],
  ['2023', 'Equipo de 10', 'Team of 10'],
  ['2026', 'Lanzamiento', 'Launch'],
]

export function TimelineDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(6, 700)
  const p = Math.min(step, 4)
  const ROW = 28
  return (
    <Stage ref={ref}>
      <div className="relative w-44 pl-6">
        <span className="absolute left-[7px] w-0.5 rounded-full bg-ghost-strong" style={{ top: ROW / 2, height: ROW * 3 }} />
        <span
          className="absolute left-[7px] w-0.5 rounded-full bg-accent transition-[height] duration-700 ease-soft"
          style={{ top: ROW / 2, height: ROW * Math.max(0, p - 1) }}
        />
        {EVENTS.map(([y, t, tEn], i) => {
          const on = i < p
          return (
            <div key={y} className="relative flex items-center gap-2" style={{ height: ROW }}>
              <span
                className={cn(
                  'absolute top-1/2 size-3.5 -translate-y-1/2 rounded-full border-2 transition-all duration-500',
                  on ? 'border-accent bg-accent ring-4 ring-accent/15' : 'border-ghost-strong bg-surface',
                )}
                style={{ left: -23 }}
              />
              <span className={cn('font-mono text-[9px] transition-colors duration-300', on ? 'text-accent' : 'text-muted')}>{y}</span>
              <span className={cn('text-[10px] font-medium transition-colors duration-300', on ? 'text-ink' : 'text-muted')}>{tx(t, tEn)}</span>
            </div>
          )
        })}
      </div>
    </Stage>
  )
}
