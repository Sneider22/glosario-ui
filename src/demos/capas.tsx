import { useTx } from '../i18n'
import { useLoop } from '../hooks/useLoop'
import { IconCheck, IconChevron, IconSave, IconX } from '../components/icons'
import { Cursor, Ghost, Line, Screen, Stage, cn } from './kit'

export function ModalDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1800)
  const open = step === 1
  return (
    <Screen ref={ref}>
      <Ghost />
      <div className={cn('absolute inset-0 bg-black/45 transition-opacity duration-500', open ? 'opacity-100' : 'opacity-0')} />
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={cn(
            'w-36 rounded-lg bg-surface p-2.5 shadow-2xl transition-[opacity,scale,translate] duration-500 ease-soft',
            open ? 'scale-100 opacity-100' : 'translate-y-2 scale-95 opacity-0',
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-ink">{tx('¿Eliminar archivo?', 'Delete file?')}</span>
            <IconX className="size-2.5 text-muted" />
          </div>
          <Line className="mt-1.5" />
          <Line className="mt-1 w-2/3" />
          <div className="mt-2.5 flex justify-end gap-1">
            <span className="rounded border border-line px-1.5 py-0.5 text-[8px] text-muted">{tx('Cancelar', 'Cancel')}</span>
            <span className="rounded bg-accent px-1.5 py-0.5 text-[8px] font-medium text-on-accent">{tx('Eliminar', 'Delete')}</span>
          </div>
        </div>
      </div>
    </Screen>
  )
}

export function PopupDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1300)
  const open = step >= 1
  return (
    <Screen ref={ref}>
      <Ghost />
      <div className={cn('absolute inset-0 bg-black/20 transition-opacity duration-500', open ? 'opacity-100' : 'opacity-0')} />
      <div className="absolute inset-0 flex items-center justify-center">
        {open && (
          <div className="relative flex w-44 animate-pop overflow-hidden rounded-lg bg-surface shadow-2xl">
            <div className="flex w-12 shrink-0 items-center justify-center bg-accent text-[11px] font-bold text-on-accent">-20%</div>
            <div className="flex-1 p-2">
              <p className="text-[9px] font-semibold text-ink">{tx('¡Oferta de bienvenida!', 'Welcome offer!')}</p>
              <Line className="mt-1 h-1" />
              <div className="mt-1.5 flex gap-1">
                <span className="h-4 flex-1 rounded border border-line" />
                <span className="h-4 w-6 rounded bg-accent" />
              </div>
            </div>
            <span className="absolute right-1 top-1 flex size-3 items-center justify-center rounded-full bg-ghost">
              <IconX className="size-2 text-muted" />
            </span>
          </div>
        )}
      </div>
    </Screen>
  )
}

export function TooltipDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1200)
  const hover = step >= 1
  return (
    <Stage ref={ref}>
      <div className="relative">
        <div
          className={cn(
            'absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-[9px] font-medium text-bg shadow-lg transition-[opacity,translate] duration-300 ease-soft',
            hover ? 'opacity-100' : 'translate-y-1 opacity-0',
          )}
        >
          {tx('Guardar cambios', 'Save changes')}
          <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-ink" />
        </div>
        <span
          className={cn(
            'flex size-9 items-center justify-center rounded-lg border bg-surface transition-colors duration-300',
            hover ? 'border-accent text-accent' : 'border-line text-muted',
          )}
        >
          <IconSave className="size-4" />
        </span>
        <Cursor className="transition-[left,top] duration-700 ease-soft" style={hover ? { left: 20, top: 20 } : { left: 78, top: 46 }} />
      </div>
    </Stage>
  )
}

export function ToastDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 900)
  const toasts = [
    { text: tx('Cambios guardados', 'Changes saved'), color: 'bg-emerald-500' },
    { text: tx('Mensaje enviado', 'Message sent'), color: 'bg-accent' },
  ]
  return (
    <Screen ref={ref}>
      <Ghost />
      <div className="absolute bottom-2 right-2 flex flex-col items-end gap-1">
        {toasts.map((t, i) => {
          const vis = step >= i + 1 && step <= 3
          return (
            <div
              key={t.text}
              className={cn(
                'flex w-32 items-center gap-1.5 rounded-md border border-line bg-surface px-2 py-1.5 shadow-lg shadow-black/10 transition-[opacity,translate] duration-500 ease-soft',
                vis ? 'opacity-100' : 'translate-x-[120%] opacity-0',
              )}
            >
              <span className={cn('flex size-3 shrink-0 items-center justify-center rounded-full text-white', t.color)}>
                <IconCheck className="size-2" />
              </span>
              <span className="text-[9px] font-medium text-ink">{t.text}</span>
            </div>
          )
        })}
      </div>
    </Screen>
  )
}

export function DrawerDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1800)
  const open = step === 1
  return (
    <Screen ref={ref}>
      <Ghost />
      <div className={cn('absolute inset-0 bg-black/35 transition-opacity duration-500', open ? 'opacity-100' : 'opacity-0')} />
      <aside
        className={cn(
          'absolute inset-y-0 right-0 flex w-[46%] flex-col border-l border-line bg-surface p-2 transition-transform duration-600 ease-soft',
          open ? 'translate-x-0 shadow-2xl' : 'translate-x-full',
        )}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[9px] font-semibold text-ink">{tx('Carrito (2)', 'Cart (2)')}</span>
          <IconX className="size-2.5 text-muted" />
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="mb-1.5 flex items-center gap-1.5">
            <span className="size-5 shrink-0 rounded bg-ghost" />
            <div className="flex-1 space-y-1">
              <Line />
              <Line className="h-1 w-1/2" />
            </div>
          </div>
        ))}
        <span className="mt-auto rounded bg-accent py-1 text-center text-[8px] font-semibold text-on-accent">{tx('Pagar', 'Checkout')}</span>
      </aside>
    </Screen>
  )
}

export function CookieDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1700)
  const show = step === 1
  return (
    <Screen ref={ref}>
      <Ghost />
      <div
        className={cn(
          'absolute inset-x-1.5 bottom-1.5 flex items-center gap-2 rounded-md bg-ink px-2 py-1.5 shadow-xl transition-[translate,opacity] duration-600 ease-soft',
          show ? 'opacity-100' : 'translate-y-[130%] opacity-0',
        )}
      >
        <span className="text-[11px]">🍪</span>
        <span className="flex-1 text-[8.5px] leading-tight text-bg">{tx('Usamos cookies para mejorar tu experiencia.', 'We use cookies to improve your experience.')}</span>
        <span className="rounded bg-accent px-1.5 py-0.5 text-[8px] font-medium text-on-accent">{tx('Aceptar', 'Accept')}</span>
      </div>
    </Screen>
  )
}

const TONES = [
  'from-accent/70 to-accent/30',
  'from-ink/60 to-ink/25',
  'from-accent/50 to-ink/40',
  'from-ink/40 to-accent/40',
  'from-accent/80 to-accent/40',
  'from-ink/50 to-accent/20',
]

export function LightboxDemo() {
  const { ref, step } = useLoop(5, 1000)
  const open = step >= 1 && step <= 3
  const img = step >= 2 ? 2 : 1
  return (
    <Screen ref={ref}>
      <div className="grid grid-cols-3 gap-1.5 p-2.5">
        {TONES.map((t, i) => (
          <div
            key={i}
            className={cn('h-[50px] rounded bg-linear-to-br transition-shadow duration-300', t, step === 0 && i === 1 && 'ring-2 ring-accent ring-offset-1 ring-offset-surface')}
          />
        ))}
      </div>
      <div className={cn('absolute inset-0 flex items-center justify-center bg-black/85 transition-opacity duration-500', open ? 'opacity-100' : 'opacity-0')}>
        <div
          key={img}
          className={cn('h-[68%] w-[55%] animate-fade-in rounded-md bg-linear-to-br shadow-2xl transition-[scale] duration-500 ease-soft', TONES[img], open ? 'scale-100' : 'scale-75')}
        />
        <IconChevron className="absolute left-2 top-1/2 size-3.5 -translate-y-1/2 rotate-90 text-white/70" />
        <IconChevron className="absolute right-2 top-1/2 size-3.5 -translate-y-1/2 -rotate-90 text-white/70" />
        <IconX className="absolute right-2 top-1.5 size-3 text-white/70" />
        <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 font-mono text-[8px] text-white/70">{img + 1} / 6</span>
      </div>
    </Screen>
  )
}
