import { useTx } from '../i18n'
import { useLoop, useOverflow } from '../hooks/useLoop'
import { IconMenu } from '../components/icons'
import { Ghost, Line, Screen, Stage, cn } from './kit'

export function StickyDemo() {
  const { ref, step } = useLoop(4, 1000)
  const [inner, max] = useOverflow()
  const y = [0, 0.5, 1, 0.5][step] * max
  return (
    <Screen ref={ref}>
      <div
        className={cn(
          'absolute inset-x-0 top-0 z-10 flex h-7 items-center justify-between border-b border-accent/20 bg-accent-soft px-2.5 transition-shadow duration-300',
          y > 0 && 'shadow-md shadow-black/10',
        )}
      >
        <span className="size-2.5 rounded-[3px] bg-accent" />
        <div className="flex gap-1.5">
          <Line className="w-5 bg-accent/35" />
          <Line className="w-5 bg-accent/35" />
          <Line className="w-5 bg-accent/35" />
        </div>
      </div>
      <div ref={inner} className="pt-7 transition-transform duration-700 ease-soft" style={{ transform: `translateY(-${y}px)` }}>
        <Ghost />
        <Ghost />
      </div>
    </Screen>
  )
}

export function FooterDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1800)
  const [inner, max] = useOverflow()
  return (
    <Screen ref={ref}>
      <div ref={inner} className="transition-transform duration-1000 ease-soft" style={{ transform: `translateY(-${step * max}px)` }}>
        <Ghost />
        <div className="space-y-1.5 px-2.5 pb-3">
          <Line className="w-3/4" />
          <Line className="w-1/2" />
        </div>
        <footer className="bg-ink px-2.5 pb-1.5 pt-2.5">
          <div className="grid grid-cols-4 gap-2">
            <div className="space-y-1">
              <span className="block size-3 rounded-[3px] bg-accent" />
              <Line className="h-1 bg-bg/30" />
            </div>
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1">
                <Line className="h-1 w-2/3 bg-bg/50" />
                <Line className="h-1 bg-bg/25" />
                <Line className="h-1 w-3/4 bg-bg/25" />
              </div>
            ))}
          </div>
          <p className="mt-2 border-t border-bg/15 pt-1 text-[7px] text-bg/50">© 2026 {tx('Mi Empresa', 'My Company')}</p>
        </footer>
      </div>
    </Screen>
  )
}

export function GridDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1500)
  const cols = [2, 3, 6][step]
  const rowH = 30
  return (
    <Screen ref={ref}>
      <div className="absolute inset-2.5">
        {Array.from({ length: 6 }, (_, i) => {
          const c = i % cols
          const r = Math.floor(i / cols)
          return (
            <div
              key={i}
              className="absolute p-[3px] transition-all duration-700 ease-soft"
              style={{ left: `${(c / cols) * 100}%`, top: r * rowH, width: `${100 / cols}%`, height: rowH }}
            >
              <div className="flex h-full items-center justify-center rounded border border-accent/30 bg-accent-soft font-mono text-[9px] text-accent">
                {i + 1}
              </div>
            </div>
          )
        })}
      </div>
      <span className="absolute bottom-1.5 right-2.5 font-mono text-[9px] text-muted">{cols} {tx('columnas', 'columns')}</span>
    </Screen>
  )
}

export function ResponsiveDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1700)
  const widths = ['100%', '62%', '32%']
  const cols = [3, 2, 1][step]
  const label = [tx('Escritorio', 'Desktop'), 'Tablet', tx('Móvil', 'Mobile')][step]
  return (
    <Stage ref={ref} className="flex-col gap-1.5">
      <div className="flex h-[118px] w-full justify-center">
        <div
          className="h-full overflow-hidden rounded-md border border-line bg-surface transition-[width] duration-700 ease-soft"
          style={{ width: widths[step] }}
        >
          <div className="flex h-5 items-center justify-between border-b border-line px-1.5">
            <span className="size-2 rounded-sm bg-accent" />
            {cols > 1 ? (
              <div className="flex gap-1">
                <Line className="h-1 w-3" />
                <Line className="h-1 w-3" />
                <Line className="h-1 w-3" />
              </div>
            ) : (
              <IconMenu className="size-2.5 text-ink" />
            )}
          </div>
          <div className="grid gap-1 p-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-7 rounded border border-accent/25 bg-accent-soft" />
            ))}
          </div>
        </div>
      </div>
      <span className="font-mono text-[9px] text-muted">{label}</span>
    </Stage>
  )
}

const TILES = ['col-span-2 row-span-2', 'col-span-2', 'col-span-1', 'col-span-1', 'col-span-4']

export function BentoDemo() {
  const { ref, step } = useLoop(5, 850)
  return (
    <Screen ref={ref}>
      <div className="grid h-full grid-cols-4 grid-rows-3 gap-1.5 p-2.5">
        {TILES.map((t, i) => (
          <div
            key={i}
            className={cn('rounded-md border p-1.5 transition-colors duration-500', t, step === i ? 'border-accent/50 bg-accent-soft' : 'border-line bg-ghost/60')}
          >
            <Line className={cn('h-1 w-1/2 transition-colors duration-500', step === i ? 'bg-accent/50' : 'bg-ghost-strong')} />
          </div>
        ))}
      </div>
    </Screen>
  )
}

export function ParallaxDemo() {
  const { ref, step } = useLoop(2, 1900)
  const s = step
  const layer = 'absolute inset-x-0 transition-transform duration-[1600ms] ease-soft'
  return (
    <Screen ref={ref}>
      <div className="absolute inset-0 overflow-hidden bg-linear-to-b from-accent-soft to-surface">
        <span
          className="absolute right-10 top-4 size-6 rounded-full bg-accent/40 transition-transform duration-[1600ms] ease-soft"
          style={{ transform: `translateY(${s * -4}px)` }}
        />
        <svg className={cn(layer, 'top-[38%] h-24 w-full text-accent/30')} style={{ transform: `translateY(${s * -12}px)` }} viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden>
          <path d="M0 40 L60 12 L110 34 L170 2 L230 28 L300 8 V100 H0Z" fill="currentColor" />
        </svg>
        <svg className={cn(layer, 'top-[55%] h-24 w-full text-accent/60')} style={{ transform: `translateY(${s * -28}px)` }} viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden>
          <path d="M0 30 Q 50 5 100 24 T 200 18 T 300 16 V100 H0Z" fill="currentColor" />
        </svg>
        <div className={cn(layer, 'top-3 px-3')} style={{ transform: `translateY(${s * -36}px)` }}>
          <Line className="h-2 w-1/3 bg-ink/70" />
          <Line className="mt-1 w-1/4 bg-ink/30" />
        </div>
        <div className={cn(layer, 'top-[88%] h-28 space-y-1.5 bg-ink px-3 pt-2.5')} style={{ transform: `translateY(${s * -60}px)` }}>
          <Line className="h-1.5 w-1/3 bg-bg/50" />
          <Line className="h-1 w-1/2 bg-bg/25" />
        </div>
      </div>
    </Screen>
  )
}

export function InfiniteScrollDemo() {
  const { ref, step } = useLoop(6, 900)
  const loading = step % 2 === 1
  const rows = 4 + 2 * Math.floor(step / 2)
  const total = rows * 28 + (loading ? 26 : 0) + 10
  const y = Math.max(0, total - 128)
  return (
    <Screen ref={ref}>
      <div className="px-2.5 pt-2.5 transition-transform duration-700 ease-soft" style={{ transform: `translateY(-${y}px)` }}>
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className={cn('mb-1.5 flex h-[22px] items-center gap-2', i >= 4 && 'animate-fade-in')}>
            <span className="size-5 shrink-0 rounded bg-ghost" />
            <div className="flex-1 space-y-1">
              <Line className="w-2/3" />
              <Line className="h-1 w-1/3" />
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-center py-1">
            <span className="size-4 animate-spin rounded-full border-2 border-ghost border-t-accent" />
          </div>
        )}
      </div>
    </Screen>
  )
}

export function AboveFoldDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1700)
  const on = step === 1
  return (
    <Stage ref={ref} className="gap-4">
      <div className="relative h-[130px] w-28 shrink-0 overflow-hidden rounded-md border border-line bg-surface">
        <div className="h-3 border-b border-line bg-ghost/60" />
        <div className="space-y-1 bg-accent-soft p-2">
          <Line className="h-2 w-3/4 bg-ink/60" />
          <Line className="w-1/2 bg-ink/25" />
          <span className="mt-1 block h-3 w-10 rounded bg-accent" />
        </div>
        <div className="space-y-1.5 p-2">
          <div className="grid grid-cols-3 gap-1">
            <div className="h-6 rounded bg-ghost" />
            <div className="h-6 rounded bg-ghost" />
            <div className="h-6 rounded bg-ghost" />
          </div>
          <Line />
          <Line className="w-2/3" />
          <div className="h-8 rounded bg-ghost" />
        </div>
        <div className={cn('absolute inset-x-0 bottom-0 top-[58px] bg-stage/80 transition-opacity duration-500', on ? 'opacity-100' : 'opacity-0')} />
        <div
          className={cn(
            'absolute inset-x-0 top-[58px] origin-left border-t-2 border-dashed border-accent transition-[opacity,scale] duration-500 ease-soft',
            on ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0',
          )}
        />
      </div>
      <div className="flex h-[130px] flex-col justify-around text-[9px]">
        <p className={cn('font-semibold text-accent transition-opacity duration-500', on ? 'opacity-100' : 'opacity-30')}>↑ {tx('Se ve al abrir', 'Visible on load')}</p>
        <p className={cn('text-muted transition-opacity duration-500', on ? 'opacity-100' : 'opacity-30')}>↓ {tx('Requiere scroll', 'Needs scrolling')}</p>
      </div>
    </Stage>
  )
}
