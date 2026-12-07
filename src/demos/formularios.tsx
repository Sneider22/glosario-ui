import { useTx } from '../i18n'
import { useLoop } from '../hooks/useLoop'
import { IconCalendar, IconCheck, IconChevron, IconFile, IconMoon, IconSearch, IconStar, IconSun, IconUpload } from '../components/icons'
import { Cursor, Line, Screen, Stage, cn } from './kit'

export function SelectDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(4, 1100)
  const open = step === 1 || step === 2
  const options = ['Argentina', 'Colombia', 'Venezuela']
  const value = step === 3 ? 'Venezuela' : null
  return (
    <Stage ref={ref} className="items-start pt-3">
      <div className="w-40">
        <p className="mb-1 text-[10px] font-medium text-ink">{tx('País', 'Country')}</p>
        <div className="relative">
          <div
            className={cn(
              'flex h-7 items-center justify-between rounded-md border bg-surface px-2 text-[10px] transition-[border-color,box-shadow] duration-300',
              open ? 'border-accent ring-[3px] ring-accent/15' : 'border-line',
            )}
          >
            <span className={value ? 'text-ink' : 'text-muted'}>{value ?? tx('Selecciona…', 'Select…')}</span>
            <IconChevron className={cn('size-3 text-muted transition-transform duration-300', open && 'rotate-180')} />
          </div>
          <div
            className={cn(
              'absolute inset-x-0 top-full z-10 mt-1 origin-top rounded-md border border-line bg-surface p-1 shadow-lg shadow-black/5 transition-[opacity,scale] duration-300 ease-soft',
              open ? 'scale-100 opacity-100' : 'scale-y-75 opacity-0',
            )}
          >
            {options.map((o, i) => {
              const hi = step === 2 && i === 2
              return (
                <div
                  key={o}
                  className={cn(
                    'flex items-center justify-between rounded px-1.5 py-1 text-[10px] transition-colors duration-200',
                    hi ? 'bg-accent-soft text-accent' : 'text-ink',
                  )}
                >
                  {o}
                  {hi && <IconCheck className="size-2.5" />}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Stage>
  )
}

export function ThemeToggleDemo() {
  const { ref, step } = useLoop(2, 1700)
  const dark = step === 1
  const line = cn('rounded-full transition-colors duration-500', dark ? 'bg-[#34343d]' : 'bg-[#e7e5df]')
  return (
    <Stage ref={ref} className="gap-5">
      <span
        className={cn(
          'relative flex h-8 w-14 shrink-0 items-center rounded-full p-1 transition-colors duration-500',
          dark ? 'bg-accent' : 'bg-ghost-strong',
        )}
      >
        <span
          className={cn(
            'flex size-6 items-center justify-center rounded-full bg-white shadow-md transition-transform duration-500 ease-soft',
            dark && 'translate-x-6',
          )}
        >
          {dark ? <IconMoon className="size-3.5 text-[#4169e1]" /> : <IconSun className="size-3.5 text-amber-500" />}
        </span>
      </span>
      <div
        className={cn(
          'h-24 w-32 overflow-hidden rounded-md border transition-colors duration-500',
          dark ? 'border-[#2c2c34] bg-[#141418]' : 'border-[#e5e3dc] bg-white',
        )}
      >
        <div
          className={cn(
            'h-4 border-b transition-colors duration-500',
            dark ? 'border-[#2c2c34] bg-[#1c1c22]' : 'border-[#e5e3dc] bg-[#f6f5f1]',
          )}
        />
        <div className="space-y-1.5 p-2">
          <div className={cn(line, 'h-2 w-1/2')} />
          <div className={cn(line, 'h-1.5 w-5/6')} />
          <div className={cn(line, 'h-1.5 w-2/3')} />
          <div className="grid grid-cols-2 gap-1.5 pt-1">
            <div className={cn(line, 'h-6 rounded')} />
            <div className={cn(line, 'h-6 rounded')} />
          </div>
        </div>
      </div>
    </Stage>
  )
}

export function Check({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        'flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] transition-colors duration-300',
        on ? 'border-accent bg-accent' : 'border-ghost-strong bg-surface',
      )}
    >
      <svg viewBox="0 0 24 24" className="size-2.5 text-on-accent" fill="none" stroke="currentColor" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M5 12.5 10 17 19 7"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={on ? 0 : 1}
          className="transition-[stroke-dashoffset] delay-100 duration-300"
        />
      </svg>
    </span>
  )
}

export function CheckboxDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 800)
  const count = Math.min(step, 3)
  const labels = [tx('Acepto los términos', 'I accept the terms'), tx('Recibir novedades', 'Get updates'), tx('Recordarme', 'Remember me')]
  return (
    <Stage ref={ref}>
      <div className="space-y-2.5">
        {labels.map((l, i) => (
          <div key={l} className="flex items-center gap-2 text-[11px] text-ink">
            <Check on={i < count} />
            {l}
          </div>
        ))}
      </div>
    </Stage>
  )
}

export function RadioDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1100)
  const opts = [tx('Envío estándar', 'Standard shipping'), tx('Envío express', 'Express shipping'), tx('Retiro en tienda', 'Store pickup')]
  return (
    <Stage ref={ref}>
      <div className="space-y-1.5">
        {opts.map((o, i) => {
          const on = step === i
          return (
            <div
              key={o}
              className={cn(
                'flex w-40 items-center gap-2 rounded-md border px-2 py-1.5 text-[10px] transition-colors duration-300',
                on ? 'border-accent bg-accent-soft text-ink' : 'border-line bg-surface text-muted',
              )}
            >
              <span
                className={cn(
                  'flex size-3 items-center justify-center rounded-full border-[1.5px] transition-colors duration-300',
                  on ? 'border-accent' : 'border-ghost-strong',
                )}
              >
                <span className={cn('size-1.5 rounded-full bg-accent transition-transform duration-300 ease-soft', on ? 'scale-100' : 'scale-0')} />
              </span>
              {o}
            </div>
          )
        })}
      </div>
    </Stage>
  )
}

const EMAIL = 'ana@mail.com'

export function InputDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(EMAIL.length + 12, 120)
  const focused = step >= 2
  const typed = EMAIL.slice(0, Math.max(0, step - 3))
  return (
    <Stage ref={ref}>
      <div className="w-44">
        <p className="mb-1 text-[10px] font-medium text-ink">{tx('Correo electrónico', 'Email')}</p>
        <div
          className={cn(
            'flex h-8 items-center rounded-md border bg-surface px-2 text-[11px] transition-[border-color,box-shadow] duration-300',
            focused ? 'border-accent ring-[3px] ring-accent/15' : 'border-line',
          )}
        >
          {typed ? <span className="text-ink">{typed}</span> : !focused && <span className="text-muted">{tx('tu@correo.com', 'you@mail.com')}</span>}
          {focused && <span className="ml-px h-3.5 w-px animate-blink bg-accent" />}
        </div>
        <p className="mt-1 text-[9px] text-muted">{tx('Nunca compartiremos tu correo.', 'We’ll never share your email.')}</p>
      </div>
    </Stage>
  )
}

export function SliderDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(4, 1100)
  const v = [25, 70, 45, 90][step]
  return (
    <Stage ref={ref}>
      <div className="w-44">
        <div className="mb-3 flex justify-between text-[10px]">
          <span className="font-medium text-ink">{tx('Volumen', 'Volume')}</span>
          <span className="font-mono tabular-nums text-muted">{v}%</span>
        </div>
        <div className="relative h-1.5 rounded-full bg-ghost">
          <div className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-700 ease-soft" style={{ width: `${v}%` }} />
          <div
            className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-surface shadow-md transition-[left] duration-700 ease-soft"
            style={{ left: `${v}%` }}
          />
        </div>
        <div className="mt-2.5 flex justify-between font-mono text-[8px] text-muted">
          <span>0</span>
          <span>100</span>
        </div>
      </div>
    </Stage>
  )
}

export function FormDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(6, 750)
  const sent = step >= 4
  return (
    <Stage ref={ref}>
      <div className="w-44 rounded-lg border border-line bg-surface p-2.5 shadow-sm">
        {[1, 2].map((n) => (
          <div key={n} className="mb-2">
            <Line className="mb-1 h-1 w-1/4 bg-ghost-strong" />
            <div
              className={cn(
                'flex h-5 items-center rounded border px-1.5 transition-colors duration-300',
                step === n ? 'border-accent' : 'border-line',
              )}
            >
              <span
                className={cn(
                  'h-1 rounded-full bg-ink/45 transition-[width] duration-500 ease-soft',
                  step >= n ? (n === 1 ? 'w-16' : 'w-24') : 'w-0',
                )}
              />
            </div>
          </div>
        ))}
        <div
          className={cn(
            'mt-1 flex h-6 items-center justify-center gap-1 rounded text-[9px] font-semibold transition-all duration-300',
            sent ? 'bg-emerald-500 text-white' : 'bg-accent text-on-accent',
            step === 3 && 'scale-95',
          )}
        >
          {sent ? (
            <>
              <IconCheck className="size-3" /> {tx('Enviado', 'Sent')}
            </>
          ) : (
            tx('Enviar', 'Send')
          )}
        </div>
      </div>
    </Stage>
  )
}


export function SearchDemo() {
  const tx = useTx()
  const QUERY = tx('zapatos', 'shoes')
  const { ref, step } = useLoop(QUERY.length + 12, 160)
  const typed = QUERY.slice(0, Math.max(0, step - 2))
  const done = step >= QUERY.length + 3
  return (
    <Screen ref={ref}>
      <div className="p-2.5">
        <div
          className={cn(
            'flex h-7 items-center gap-1.5 rounded-full border px-2.5 text-[10px] transition-[border-color,box-shadow] duration-300',
            step >= 2 ? 'border-accent ring-[3px] ring-accent/15' : 'border-line',
          )}
        >
          <IconSearch className="size-3 shrink-0 text-muted" />
          {typed ? <span className="text-ink">{typed}</span> : <span className="text-muted">{tx('Buscar productos…', 'Search products…')}</span>}
          {step >= 2 && !done && <span className="h-3 w-px animate-blink bg-accent" />}
        </div>
        <div className="mt-2 space-y-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn(
                'flex items-center gap-2 transition-[opacity,translate] duration-500 ease-soft',
                done ? 'opacity-100' : 'translate-y-1 opacity-0',
              )}
              style={{ transitionDelay: done ? `${i * 90}ms` : '0ms' }}
            >
              <span className="size-5 shrink-0 rounded bg-ghost" />
              <div className="flex-1 space-y-1">
                <Line className={cn('w-2/3', i === 0 && 'bg-accent/40')} />
                <Line className="h-1 w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  )
}

export function ButtonDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(6, 700)
  const active = Math.floor(step / 2)
  const pressed = step % 2 === 1
  const variants = [
    { label: tx('Primario', 'Primary'), code: 'primary', idle: 'bg-accent text-on-accent shadow-md shadow-accent/30', hover: 'bg-accent text-on-accent shadow-lg shadow-accent/50 brightness-110' },
    { label: tx('Secundario', 'Secondary'), code: 'secondary', idle: 'border border-accent/50 bg-surface text-accent', hover: 'border border-accent bg-accent-soft text-accent' },
    { label: 'Ghost', code: 'ghost', idle: 'text-accent', hover: 'bg-accent-soft text-accent' },
  ]
  return (
    <Stage ref={ref}>
      <div className="relative">
        <div className="flex gap-2">
          {variants.map((v, i) => {
            const on = active === i
            return (
              <div key={v.code} className="flex flex-col items-center gap-1.5">
                <span
                  className={cn(
                    'flex h-8 w-[72px] items-center justify-center rounded-lg text-[10px] font-semibold transition-all duration-200',
                    on ? v.hover : v.idle,
                    on && pressed && 'scale-95',
                  )}
                >
                  {v.label}
                </span>
                <span className="font-mono text-[8px] text-muted">{v.code}</span>
              </div>
            )
          })}
        </div>
        <Cursor className="transition-[left,top] duration-500 ease-soft" style={{ left: 44 + active * 80, top: 18 }} />
      </div>
    </Stage>
  )
}

export function DatePickerDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 900)
  const open = step >= 1 && step <= 3
  const value = step === 4 ? tx('18/12/2026', '12/18/2026') : null
  return (
    <Stage ref={ref} className="items-start gap-2 pt-1">
      <div className="w-28 pt-1">
        <p className="mb-1 text-[10px] font-medium text-ink">{tx('Fecha', 'Date')}</p>
        <div
          className={cn(
            'flex h-7 items-center gap-1.5 rounded-md border bg-surface px-2 text-[10px] transition-[border-color,box-shadow] duration-300',
            open ? 'border-accent ring-[3px] ring-accent/15' : 'border-line',
          )}
        >
          <IconCalendar className="size-3 shrink-0 text-muted" />
          <span className={value ? 'text-ink' : 'text-muted'}>{value ?? tx('dd/mm/aaaa', 'mm/dd/yyyy')}</span>
        </div>
      </div>
      <div
        className={cn(
          'w-[126px] origin-top-left rounded-lg border border-line bg-surface p-1.5 shadow-lg shadow-black/5 transition-[opacity,scale] duration-300 ease-soft',
          open ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
        )}
      >
        <div className="mb-1 flex items-center justify-between px-0.5 text-[8px] font-semibold text-ink">
          <IconChevron className="size-2.5 rotate-90 text-muted" />
          {tx('Diciembre 2026', 'December 2026')}
          <IconChevron className="size-2.5 -rotate-90 text-muted" />
        </div>
        <div className="grid grid-cols-7 gap-px text-center text-[6.5px]">
          {(tx('LMMJVSD', 'MTWTFSS')).split('').map((d, i) => (
            <span key={i} className="py-0.5 font-semibold text-muted">{d}</span>
          ))}
          <span />
          {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => (
            <span
              key={d}
              className={cn(
                'flex h-[13px] items-center justify-center rounded-[3px] transition-colors duration-200',
                d === 18 && step === 2 ? 'bg-accent-soft text-accent' : d === 18 && step >= 3 ? 'bg-accent text-on-accent' : 'text-ink',
              )}
            >
              {d}
            </span>
          ))}
        </div>
      </div>
    </Stage>
  )
}

export function UploadDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(6, 800)
  const over = step === 1
  const dropped = step >= 2
  const pct = [0, 0, 35, 80, 100, 100][step]
  return (
    <Stage ref={ref}>
      <div className="relative w-48">
        <div
          className={cn(
            'flex h-[70px] flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed transition-colors duration-300',
            over ? 'border-accent bg-accent-soft' : 'border-ghost-strong bg-surface',
          )}
        >
          <IconUpload className={cn('size-4 transition-colors', over ? 'text-accent' : 'text-muted')} />
          <span className="text-[9px] text-muted">
            <b className="font-semibold text-accent">{tx('Elige un archivo', 'Choose a file')}</b> {tx('o arrástralo', 'or drag it here')}
          </span>
        </div>
        <span
          className={cn(
            'absolute flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-1 text-[8px] font-medium text-ink shadow-lg transition-all duration-700 ease-soft',
            step === 0 ? '-top-3 left-[150px] rotate-6' : over ? 'left-[62px] top-6 rotate-3' : 'left-[62px] top-6 scale-75 opacity-0',
          )}
        >
          <IconFile className="size-2.5 text-accent" />
          {tx('informe.pdf', 'report.pdf')}
        </span>
        <div
          className={cn(
            'mt-2 flex items-center gap-2 rounded-md border border-line bg-surface px-2 py-1.5 transition-[opacity,translate] duration-500 ease-soft',
            dropped ? 'opacity-100' : '-translate-y-1 opacity-0',
          )}
        >
          <IconFile className="size-3.5 shrink-0 text-accent" />
          <div className="flex-1">
            <div className="flex justify-between text-[8px]">
              <span className="font-medium text-ink">{tx('informe.pdf', 'report.pdf')}</span>
              <span className="font-mono text-muted">{pct}%</span>
            </div>
            <div className="mt-1 h-1 rounded-full bg-ghost">
              <div
                className={cn('h-full rounded-full transition-[width] duration-700 ease-soft', pct === 100 ? 'bg-emerald-500' : 'bg-accent')}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
          <IconCheck className={cn('size-3 text-emerald-500 transition-opacity', pct === 100 ? 'opacity-100' : 'opacity-0')} />
        </div>
      </div>
    </Stage>
  )
}

const CITIES = ['Caracas', 'Cartagena', 'Cali']

export function AutocompleteDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(8, 650)
  const q = ['', 'C', 'Ca', 'Ca', 'Ca', 'Cartagena', 'Cartagena', 'Cartagena'][step]
  const focused = step >= 1 && step <= 4
  const open = step >= 2 && step <= 4
  const hi = step === 3 ? 0 : step === 4 ? 1 : -1
  return (
    <Stage ref={ref} className="items-start pt-3">
      <div className="w-44">
        <p className="mb-1 text-[10px] font-medium text-ink">{tx('Ciudad', 'City')}</p>
        <div className="relative">
          <div
            className={cn(
              'flex h-7 items-center gap-1.5 rounded-md border bg-surface px-2 text-[10px] transition-[border-color,box-shadow] duration-300',
              focused ? 'border-accent ring-[3px] ring-accent/15' : 'border-line',
            )}
          >
            <IconSearch className="size-3 shrink-0 text-muted" />
            {q ? <span className="text-ink">{q}</span> : <span className="text-muted">{tx('Escribe una ciudad…', 'Type a city…')}</span>}
            {focused && <span className="-ml-1 h-3 w-px animate-blink bg-accent" />}
          </div>
          <div
            className={cn(
              'absolute inset-x-0 top-full z-10 mt-1 origin-top rounded-md border border-line bg-surface p-1 shadow-lg shadow-black/5 transition-[opacity,scale] duration-300 ease-soft',
              open ? 'scale-100 opacity-100' : 'scale-y-75 opacity-0',
            )}
          >
            {CITIES.map((c, i) => (
              <div key={c} className={cn('rounded px-1.5 py-1 text-[10px] transition-colors duration-200', hi === i ? 'bg-accent-soft text-ink' : 'text-muted')}>
                <b className="font-semibold text-ink">Ca</b>
                {c.slice(2)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Stage>
  )
}

export function RatingDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(8, 420)
  const r = Math.min(step, 4)
  const labels = ['', tx('Malo', 'Bad'), tx('Regular', 'Okay'), tx('Bueno', 'Good'), tx('Muy bueno', 'Very good')]
  return (
    <Stage ref={ref} className="flex-col gap-2">
      <p className="text-[11px] font-semibold text-ink">{tx('¿Qué te pareció?', 'How was it?')}</p>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <IconStar
            key={n}
            className={cn('size-6 transition-all duration-300 ease-soft', n <= r ? 'scale-110 text-amber-400' : 'scale-100 text-ghost-strong')}
          />
        ))}
      </div>
      <p className="h-3 font-mono text-[10px] text-muted">{r ? `${r}${tx(',0', '.0')} · ${labels[r]}` : ''}</p>
    </Stage>
  )
}

export function ChipsDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 900)
  const chips = [tx('Diseño', 'Design'), tx('Código', 'Code'), 'Marketing', 'UX', tx('Datos', 'Data')]
  const selected = [[], [0], [0, 1], [0, 1, 3], [1, 3]][step]
  const n = selected.length
  return (
    <Stage ref={ref}>
      <div className="w-56">
        <p className="mb-2 text-[10px] font-medium text-ink">{tx('Filtrar por tema', 'Filter by topic')}</p>
        <div className="flex flex-wrap gap-1.5">
          {chips.map((c, i) => {
            const on = selected.includes(i)
            return (
              <span
                key={c}
                className={cn(
                  'flex items-center rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors duration-300',
                  on ? 'border-accent bg-accent text-on-accent' : 'border-line bg-surface text-muted',
                )}
              >
                <span className={cn('grid transition-[grid-template-columns] duration-300 ease-soft', on ? 'grid-cols-[1fr]' : 'grid-cols-[0fr]')}>
                  <span className="overflow-hidden">
                    <IconCheck className="mr-1 size-2.5" />
                  </span>
                </span>
                {c}
              </span>
            )
          })}
        </div>
        <p className="mt-2.5 font-mono text-[9px] text-muted">{n ? tx(`${n} filtro${n > 1 ? 's' : ''} activo${n > 1 ? 's' : ''}`, `${n} active filter${n > 1 ? 's' : ''}`) : tx('Sin filtros', 'No filters')}</p>
      </div>
    </Stage>
  )
}
