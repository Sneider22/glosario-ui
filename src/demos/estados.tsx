import { useTx } from '../i18n'
import { useLoop } from '../hooks/useLoop'
import { IconAlert, IconBell, IconCheck, IconInbox, IconInfo, IconPlus, IconX } from '../components/icons'
import { Line, Screen, Stage, cn } from './kit'

export function SpinnerDemo() {
  const tx = useTx()
  return (
    <Stage className="flex-col gap-3">
      <span className="size-9 animate-spin rounded-full border-[3px] border-ghost border-t-accent" />
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className="size-1.5 animate-bounce rounded-full bg-accent" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
      <span className="text-[10px] text-muted">{tx('Cargando…', 'Loading…')}</span>
    </Stage>
  )
}

export function SkeletonDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1900)
  const loading = step === 0
  return (
    <Screen ref={ref}>
      <div className="p-2.5">
        <div className="flex items-center gap-2">
          <span className={cn('size-7 shrink-0 rounded-full', loading ? 'skeleton' : 'animate-fade-in bg-accent')} />
          {loading ? (
            <div className="flex-1 space-y-1.5">
              <span className="skeleton block h-2 w-1/2 rounded" />
              <span className="skeleton block h-1.5 w-1/3 rounded" />
            </div>
          ) : (
            <div className="flex-1 animate-fade-in">
              <p className="text-[10px] font-semibold text-ink">Laura Méndez</p>
              <p className="text-[8.5px] text-muted">{tx('hace 2 minutos', '2 minutes ago')}</p>
            </div>
          )}
        </div>
        <div className={cn('mt-2.5 h-12 rounded-md', loading ? 'skeleton' : 'animate-fade-in bg-linear-to-br from-accent/70 to-accent/25')} />
        <div className="mt-2 space-y-1">
          {loading ? (
            <>
              <span className="skeleton block h-1.5 rounded" />
              <span className="skeleton block h-1.5 w-2/3 rounded" />
            </>
          ) : (
            <div className="animate-fade-in space-y-1">
              <Line className="bg-ink/25" />
              <Line className="w-2/3 bg-ink/25" />
            </div>
          )}
        </div>
      </div>
    </Screen>
  )
}

export function ProgressDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(6, 700)
  const v = [0, 18, 46, 73, 100, 100][step]
  const done = v === 100
  return (
    <Stage ref={ref}>
      <div className="w-48 rounded-lg border border-line bg-surface p-3">
        <div className="mb-2 flex items-center justify-between text-[10px]">
          <span className="font-medium text-ink">{tx('foto-perfil.png', 'profile-photo.png')}</span>
          <span className="font-mono tabular-nums text-muted">{v}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-ghost">
          <div
            className={cn('h-full rounded-full transition-[width,background-color] duration-600 ease-soft', done ? 'bg-emerald-500' : 'bg-accent')}
            style={{ width: `${v}%` }}
          />
        </div>
        <p className="mt-1.5 text-[9px] text-muted">{done ? tx('Completado', 'Complete') : tx('Subiendo…', 'Uploading…')}</p>
      </div>
    </Stage>
  )
}

export function BadgeDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 900)
  const n = Math.min(step, 3)
  return (
    <Stage ref={ref} className="gap-7">
      <span className="relative flex size-11 items-center justify-center rounded-xl border border-line bg-surface text-ink">
        <IconBell key={n} className={cn('size-5 origin-[50%_10%]', n > 0 && 'animate-ring')} />
        {n > 0 && (
          <span
            key={`b${n}`}
            className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 animate-pop items-center justify-center rounded-full bg-accent px-1 text-[9px] font-bold text-on-accent ring-2 ring-stage"
          >
            {n}
          </span>
        )}
      </span>
      <div className="flex flex-col items-start gap-1.5">
        <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[9px] font-semibold text-accent">{tx('Nuevo', 'New')}</span>
        <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-[9px] font-semibold text-amber-600 dark:text-amber-400">{tx('Oferta', 'Sale')}</span>
        <span className="rounded-full bg-ghost px-2 py-0.5 text-[9px] font-semibold text-muted">{tx('Agotado', 'Sold out')}</span>
      </div>
    </Stage>
  )
}

const ALERTS = [
  { t: ['Pago realizado', 'Payment complete'], d: ['Te enviamos el recibo por correo.', 'We emailed you the receipt.'], Icon: IconCheck, box: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200', dot: 'bg-emerald-500' },
  { t: ['Nueva versión disponible', 'New version available'], d: ['Actualiza para ver las mejoras.', 'Update to see what’s new.'], Icon: IconInfo, box: 'border-accent/40 bg-accent-soft text-ink', dot: 'bg-accent' },
  { t: ['Tu sesión está por vencer', 'Your session is expiring'], d: ['Guarda tus cambios en 5 minutos.', 'Save your changes within 5 minutes.'], Icon: IconAlert, box: 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200', dot: 'bg-amber-500' },
  { t: ['No se pudo guardar', 'Couldn’t save'], d: ['Revisa tu conexión e inténtalo de nuevo.', 'Check your connection and try again.'], Icon: IconX, box: 'border-red-500/40 bg-red-500/10 text-red-800 dark:text-red-200', dot: 'bg-red-500' },
]

export function AlertDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(4, 1500)
  const a = ALERTS[step]
  return (
    <Screen ref={ref}>
      <div className="p-2.5">
        <div key={step} className={cn('flex animate-fade-in items-start gap-2 rounded-md border px-2 py-1.5', a.box)}>
          <span className={cn('mt-px flex size-3.5 shrink-0 items-center justify-center rounded-full text-white', a.dot)}>
            <a.Icon className="size-2" />
          </span>
          <div>
            <p className="text-[9.5px] font-semibold">{tx(a.t[0], a.t[1])}</p>
            <p className="text-[8.5px] opacity-80">{tx(a.d[0], a.d[1])}</p>
          </div>
        </div>
        <div className="mt-2.5 space-y-1.5">
          <Line className="h-2 w-1/2 bg-ghost-strong" />
          <Line className="w-5/6" />
          <Line className="w-2/3" />
        </div>
      </div>
    </Screen>
  )
}

export function EmptyStateDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1200)
  return (
    <Screen ref={ref}>
      <div className="flex h-full flex-col items-center justify-center gap-1 text-center">
        <span className="relative flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
          <span className="absolute -inset-1.5 animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-accent/40" />
          <IconInbox className="size-4" />
        </span>
        <p className="mt-2 text-[10px] font-semibold text-ink">{tx('Aún no hay proyectos', 'No projects yet')}</p>
        <p className="text-[8.5px] text-muted">{tx('Crea el primero para empezar.', 'Create your first one to get started.')}</p>
        <span
          className={cn(
            'mt-1.5 inline-flex items-center gap-1 rounded-md bg-accent px-2 py-1 text-[8.5px] font-semibold text-on-accent transition-transform duration-200',
            step === 2 ? 'scale-95' : 'animate-ripple',
          )}
        >
          <IconPlus className="size-2.5" />
          {tx('Crear proyecto', 'New project')}
        </span>
      </div>
    </Screen>
  )
}

export function ErrorPageDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 2200)
  const e = step === 0 ? { code: '404', t: tx('Página no encontrada', 'Page not found') } : { code: '500', t: tx('Error del servidor', 'Server error') }
  return (
    <Screen ref={ref}>
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p key={e.code} className="animate-word font-display text-5xl leading-none tracking-tight text-accent">
          {e.code}
        </p>
        <p className="mt-1.5 text-[10px] font-semibold text-ink">{e.t}</p>
        <Line className="mt-1.5 w-28" />
        <span className="mt-2.5 rounded-md border border-line px-2 py-1 text-[8.5px] font-medium text-ink">← {tx('Volver al inicio', 'Back to home')}</span>
      </div>
    </Screen>
  )
}
