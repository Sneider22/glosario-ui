import { useTx } from '../i18n'
import { useLoop } from '../hooks/useLoop'
import { Check } from '../demos/formularios'
import { Cursor, cn } from '../demos/kit'
import { IconBell, IconCheck, IconChevron, IconMoon, IconSave, IconSun, IconX } from './icons'

const card = 'rounded-2xl border border-line bg-surface shadow-[0_28px_55px_-22px_rgb(0_0_0/0.65)]'

export function ToggleW() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1800)
  const on = step === 1
  return (
    <div ref={ref} className={cn(card, 'flex items-center gap-4 px-4 py-3')}>
      <div>
        <p className="text-[13px] font-semibold text-ink">{tx('Modo oscuro', 'Dark mode')}</p>
        <p className="text-[11px] text-muted">{on ? tx('Activado', 'On') : tx('Desactivado', 'Off')}</p>
      </div>
      <span className={cn('flex h-7 w-12 items-center rounded-full p-0.5 transition-colors duration-500', on ? 'bg-accent' : 'bg-ghost-strong')}>
        <span className={cn('flex size-6 items-center justify-center rounded-full bg-white shadow transition-transform duration-500 ease-soft', on && 'translate-x-5')}>
          {on ? <IconMoon className="size-3.5 text-accent" /> : <IconSun className="size-3.5 text-amber-500" />}
        </span>
      </span>
    </div>
  )
}

export function ToastW() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1400)
  const show = step >= 1
  return (
    <div ref={ref} className={cn('transition-[opacity,translate] duration-500 ease-soft', show ? 'opacity-100' : 'translate-y-2 opacity-0')}>
      <div className={cn(card, 'flex items-center gap-3 py-3 pl-3 pr-4')}>
        <span className="flex size-7 items-center justify-center rounded-full bg-emerald-500 text-white">
          <IconCheck className="size-3.5" />
        </span>
        <div>
          <p className="text-[13px] font-semibold text-ink">{tx('Cambios guardados', 'Changes saved')}</p>
          <p className="text-[11px] text-muted">{tx('Hace un momento', 'Just now')}</p>
        </div>
        <IconX className="ml-2 size-3 text-muted" />
      </div>
    </div>
  )
}

export function CheckboxW() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 800)
  const count = Math.min(step, 3)
  return (
    <div ref={ref} className={cn(card, 'space-y-2.5 px-4 py-3.5')}>
      {[tx('Diseñar', 'Design'), tx('Programar', 'Build'), tx('Publicar', 'Ship')].map((l, i) => (
        <div key={l} className={cn('flex items-center gap-2.5 text-[13px] transition-colors duration-300', i < count ? 'text-muted line-through' : 'text-ink')}>
          <Check on={i < count} />
          {l}
        </div>
      ))}
    </div>
  )
}

export function SliderW() {
  const tx = useTx()
  const { ref, step } = useLoop(4, 1200)
  const v = [30, 75, 50, 90][step]
  return (
    <div ref={ref} className={cn(card, 'w-56 px-4 py-3.5')}>
      <div className="mb-3 flex justify-between text-[12px]">
        <span className="font-semibold text-ink">{tx('Volumen', 'Volume')}</span>
        <span className="font-medium tabular-nums text-muted">{v}%</span>
      </div>
      <div className="relative h-1.5 rounded-full bg-ghost">
        <div className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-700 ease-soft" style={{ width: `${v}%` }} />
        <div
          className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-accent bg-white shadow-md transition-[left] duration-700 ease-soft"
          style={{ left: `${v}%` }}
        />
      </div>
    </div>
  )
}

export function BadgeW() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 1000)
  const n = Math.min(step, 3)
  return (
    <div ref={ref} className={cn(card, 'flex items-center gap-3 py-3 pl-3 pr-5')}>
      <span className="relative flex size-10 items-center justify-center rounded-xl bg-ghost text-ink">
        <IconBell key={n} className={cn('size-5 origin-[50%_10%]', n > 0 && 'animate-ring')} />
        {n > 0 && (
          <span key={`b${n}`} className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] animate-pop items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-on-accent ring-2 ring-white">
            {n}
          </span>
        )}
      </span>
      <div>
        <p className="text-[13px] font-semibold text-ink">{tx('Notificaciones', 'Notifications')}</p>
        <p className="text-[11px] text-muted">{n === 0 ? tx('Todo al día', 'All caught up') : tx(`${n} nueva${n > 1 ? 's' : ''}`, `${n} new`)}</p>
      </div>
    </div>
  )
}

export function DropdownW() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 900)
  const open = step >= 1 && step <= 3
  const hover = step - 1
  return (
    <div ref={ref} className="relative w-44">
      <div className={cn(card, 'flex items-center gap-2 px-3 py-2.5 text-[13px] font-semibold text-ink')}>
        <span className="size-5 rounded-full bg-linear-to-br from-accent to-hero-tint" />
        {tx('Mi cuenta', 'My account')}
        <IconChevron className={cn('ml-auto size-3.5 text-muted transition-transform duration-300', open && 'rotate-180')} />
      </div>
      <div
        className={cn(
          card,
          'absolute inset-x-0 top-full z-10 mt-1.5 origin-top p-1.5 transition-[opacity,scale] duration-300 ease-soft',
          open ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
        )}
      >
        {[tx('Perfil', 'Profile'), tx('Ajustes', 'Settings'), tx('Cerrar sesión', 'Log out')].map((it, i) => (
          <div key={it} className={cn('rounded-lg px-2.5 py-1.5 text-[12px] transition-colors duration-200', hover === i ? 'bg-accent-soft text-accent' : 'text-ink')}>
            {it}
          </div>
        ))}
      </div>
    </div>
  )
}

export function TooltipW() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1200)
  const hover = step >= 1
  return (
    <div ref={ref} className="relative pt-10">
      <div
        className={cn(
          'absolute left-1/2 top-0 -translate-x-1/2 whitespace-nowrap rounded-lg bg-hero px-2.5 py-1.5 text-[11px] font-medium text-white shadow-lg ring-1 ring-white/15 transition-[opacity,translate] duration-300 ease-soft',
          hover ? 'opacity-100' : 'translate-y-1 opacity-0',
        )}
      >
        {tx('Guardar cambios', 'Save changes')}
      </div>
      <span className={cn(card, 'flex size-12 items-center justify-center transition-colors duration-300', hover ? 'text-accent' : 'text-muted')}>
        <IconSave className="size-5" />
      </span>
      <Cursor className="transition-[left,top] duration-700 ease-soft" style={hover ? { left: 28, top: 66 } : { left: 70, top: 86 }} />
    </div>
  )
}


export function InputW() {
  const tx = useTx()
  const EMAIL = tx('hola@tuweb.com', 'hi@yoursite.com')
  const { ref, step } = useLoop(EMAIL.length + 14, 110)
  const focused = step >= 2
  const typed = EMAIL.slice(0, Math.max(0, step - 3))
  return (
    <div ref={ref} className={cn(card, 'w-60 px-4 py-3.5')}>
      <p className="mb-1.5 text-[12px] font-semibold text-ink">{tx('Correo electrónico', 'Email')}</p>
      <div
        className={cn(
          'flex h-9 items-center rounded-lg border bg-white px-2.5 text-[13px] transition-[border-color,box-shadow] duration-300',
          focused ? 'border-accent ring-4 ring-accent/15' : 'border-line',
        )}
      >
        {typed ? <span className="text-ink">{typed}</span> : !focused && <span className="text-muted">{tx('tu@correo.com', 'you@mail.com')}</span>}
        {focused && <span className="ml-px h-4 w-px animate-blink bg-accent" />}
      </div>
    </div>
  )
}
