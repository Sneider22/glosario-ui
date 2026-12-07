import { Fragment } from 'react'
import { useTx } from '../i18n'
import { useLoop } from '../hooks/useLoop'
import { IconCheck, IconChevron, IconFile, IconHeart, IconHome, IconImage, IconPlus, IconSearch, IconUser } from '../components/icons'
import { Ghost, Line, Phone, Screen, Stage, cn } from './kit'

export function NavbarDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1200)
  const links = [tx('Inicio', 'Home'), tx('Servicios', 'Services'), tx('Contacto', 'Contact')]
  return (
    <Screen ref={ref}>
      <div className="flex h-8 items-center justify-between border-b border-accent/20 bg-accent-soft px-2.5">
        <div className="flex items-center gap-1.5">
          <span className="size-3 rounded-[3px] bg-accent" />
          <Line className="w-8 bg-accent/35" />
        </div>
        <nav className="relative flex self-stretch">
          {links.map((l, i) => (
            <span
              key={l}
              className={cn(
                'flex w-12 items-center justify-center text-[9px] font-medium transition-colors duration-300',
                step === i ? 'text-accent' : 'text-muted',
              )}
            >
              {l}
            </span>
          ))}
          <span
            className="absolute bottom-0 left-0 h-0.5 w-12 rounded-full bg-accent transition-transform duration-500 ease-soft"
            style={{ transform: `translateX(${step * 100}%)` }}
          />
        </nav>
      </div>
      <Ghost />
    </Screen>
  )
}

export function HamburgerDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(2, 1600)
  const open = step === 1
  const bar = 'absolute h-[2px] w-3.5 rounded-full bg-accent'
  return (
    <Phone ref={ref}>
      <div className="relative z-20 flex h-7 items-center justify-between border-b border-line bg-surface px-2">
        <span className="size-2.5 rounded-[3px] bg-ghost-strong" />
        <span className="relative flex size-4 items-center justify-center">
          <span className={cn(bar, 'transition-transform duration-500 ease-soft', open ? 'rotate-45' : '-translate-y-[4px]')} />
          <span className={cn(bar, 'transition-opacity duration-300', open && 'opacity-0')} />
          <span className={cn(bar, 'transition-transform duration-500 ease-soft', open ? '-rotate-45' : 'translate-y-[4px]')} />
        </span>
      </div>
      <Ghost />
      <div
        className={cn(
          'absolute inset-x-0 bottom-0 top-7 z-10 space-y-2.5 bg-surface px-3 py-3 transition-[opacity,translate] duration-500 ease-soft',
          open ? 'opacity-100' : '-translate-y-3 opacity-0',
        )}
      >
        {[tx('Inicio', 'Home'), tx('Menú', 'Menu'), tx('Reservas', 'Bookings'), tx('Contacto', 'Contact')].map((l, i) => (
          <div
            key={l}
            className={cn(
              'text-[10px] font-medium text-ink transition-[opacity,translate] duration-500 ease-soft',
              open ? 'opacity-100' : '-translate-x-2 opacity-0',
            )}
            style={{ transitionDelay: open ? `${120 + i * 70}ms` : '0ms' }}
          >
            {l}
          </div>
        ))}
      </div>
    </Phone>
  )
}

export function SidebarDemo() {
  const { ref, step } = useLoop(4, 1100)
  const collapsed = step === 3
  const active = collapsed ? 0 : step
  return (
    <Screen ref={ref}>
      <div className="flex h-full">
        <aside
          className={cn(
            'flex shrink-0 flex-col gap-1 border-r border-accent/20 bg-accent-soft p-1.5 transition-[width] duration-500 ease-soft',
            collapsed ? 'w-8' : 'w-24',
          )}
        >
          <span className="mb-1 ml-1 size-3 rounded-[3px] bg-accent" />
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={cn(
                'flex items-center gap-1.5 rounded px-1 py-1 transition-colors duration-300',
                active === i && 'bg-accent',
              )}
            >
              <span className={cn('size-2.5 shrink-0 rounded-[3px]', active === i ? 'bg-on-accent' : 'bg-accent/40')} />
              <Line
                className={cn(
                  'h-1 flex-1 transition-opacity duration-300',
                  collapsed ? 'opacity-0' : 'opacity-100',
                  active === i ? 'bg-on-accent/70' : 'bg-accent/30',
                )}
              />
            </div>
          ))}
        </aside>
        <div className="min-w-0 flex-1">
          <Ghost />
        </div>
      </div>
    </Screen>
  )
}

export function BreadcrumbDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(4, 1000)
  const crumbs = [tx('Inicio', 'Home'), tx('Tienda', 'Shop'), tx('Zapatos', 'Shoes')]
  const count = Math.min(step + 1, 3)
  return (
    <Screen ref={ref}>
      <div className="flex h-8 items-center gap-1 border-b border-line bg-accent-soft px-2.5 text-[9px]">
        {crumbs.map((c, i) => (
          <span
            key={c}
            className={cn(
              'flex items-center gap-1 transition-[opacity,translate] duration-500 ease-soft',
              i < count ? 'opacity-100' : '-translate-x-1 opacity-0',
            )}
          >
            {i > 0 && <span className="text-muted">›</span>}
            <span className={i === count - 1 ? 'font-semibold text-ink' : 'text-accent underline underline-offset-2'}>{c}</span>
          </span>
        ))}
      </div>
      <div className="flex gap-2.5 p-2.5">
        <div className="h-16 w-16 shrink-0 rounded bg-ghost" />
        <div className="flex-1 space-y-1.5">
          <Line className="h-2 w-3/4 bg-ghost-strong" />
          <Line className="w-1/3" />
          <Line className="w-full" />
          <div className="mt-2 h-4 w-12 rounded bg-ghost-strong" />
        </div>
      </div>
    </Screen>
  )
}

export function TabsDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(3, 1400)
  const tabs = [tx('Resumen', 'Overview'), tx('Detalles', 'Details'), tx('Reseñas', 'Reviews')]
  return (
    <Screen ref={ref}>
      <div className="relative flex border-b border-line px-2">
        {tabs.map((t, i) => (
          <span
            key={t}
            className={cn(
              'w-14 py-1.5 text-center text-[9px] font-medium transition-colors duration-300',
              step === i ? 'text-accent' : 'text-muted',
            )}
          >
            {t}
          </span>
        ))}
        <span
          className="absolute bottom-0 left-2 h-0.5 w-14 rounded-full bg-accent transition-transform duration-500 ease-soft"
          style={{ transform: `translateX(${step * 100}%)` }}
        />
      </div>
      <div key={step} className="animate-fade-in p-2.5">
        {step === 0 && (
          <div className="space-y-1.5">
            <Line className="h-2 w-1/2 bg-ghost-strong" />
            <Line />
            <Line className="w-5/6" />
            <Line className="w-2/3" />
          </div>
        )}
        {step === 1 && (
          <div className="grid grid-cols-2 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between rounded bg-ghost px-1.5 py-2">
                <Line className="h-1 w-6 bg-ghost-strong" />
                <Line className="h-1 w-4 bg-accent/40" />
              </div>
            ))}
          </div>
        )}
        {step === 2 && (
          <div className="space-y-2">
            {[0, 1].map((i) => (
              <div key={i} className="flex gap-1.5">
                <span className="size-4 shrink-0 rounded-full bg-ghost-strong" />
                <div className="flex-1 space-y-1">
                  <span className="block text-[8px] tracking-widest text-amber-500">★★★★★</span>
                  <Line className="w-5/6" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Screen>
  )
}

export function PaginationDemo() {
  const { ref, step } = useLoop(4, 1100)
  const btn = 'flex size-4 items-center justify-center rounded text-[8px] font-medium transition-colors duration-300'
  return (
    <Screen ref={ref}>
      <div key={step} className="grid animate-fade-in grid-cols-3 gap-1.5 p-2.5">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-8 rounded bg-ghost" />
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-2 flex justify-center gap-1">
        <span className={cn(btn, 'border border-line text-muted')}>‹</span>
        {[1, 2, 3, 4].map((n, i) => (
          <span key={n} className={cn(btn, i === step ? 'bg-accent text-on-accent' : 'border border-line text-muted')}>
            {n}
          </span>
        ))}
        <span className={cn(btn, 'border border-line text-muted')}>›</span>
      </div>
    </Screen>
  )
}

export function DropdownDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(5, 900)
  const open = step >= 1 && step <= 3
  const hover = step - 1
  const items = [tx('Perfil', 'Profile'), tx('Ajustes', 'Settings'), tx('Cerrar sesión', 'Log out')]
  return (
    <Screen ref={ref}>
      <div className="flex h-8 items-center justify-between border-b border-line px-2.5">
        <span className="size-3 rounded-[3px] bg-ghost-strong" />
        <div className="relative">
          <span
            className={cn(
              'flex items-center gap-1 rounded-md border px-1.5 py-0.5 text-[9px] font-medium transition-colors duration-300',
              open ? 'border-accent text-accent' : 'border-line text-ink',
            )}
          >
            <span className="size-2.5 rounded-full bg-accent/60" />
            {tx('Cuenta', 'Account')}
            <IconChevron className={cn('size-2.5 transition-transform duration-300', open && 'rotate-180')} />
          </span>
          <div
            className={cn(
              'absolute right-0 top-full z-10 mt-1 w-24 origin-top-right rounded-md border border-line bg-surface p-1 shadow-lg shadow-black/5 transition-[opacity,scale] duration-300 ease-soft',
              open ? 'scale-100 opacity-100' : 'scale-90 opacity-0',
            )}
          >
            {items.map((it, i) => (
              <div
                key={it}
                className={cn(
                  'rounded px-1.5 py-1 text-[9px] transition-colors duration-200',
                  hover === i ? 'bg-accent-soft text-accent' : 'text-ink',
                )}
              >
                {it}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Ghost />
    </Screen>
  )
}

export function StepperDemo() {
  const tx = useTx()
  const { ref, step } = useLoop(4, 1000)
  const labels = [tx('Carrito', 'Cart'), tx('Envío', 'Shipping'), tx('Pago', 'Payment')]
  return (
    <Stage ref={ref}>
      <div className="flex w-60 items-start">
        {labels.map((l, i) => {
          const done = step > i
          const current = step === i
          return (
            <Fragment key={l}>
              <div className="flex w-12 shrink-0 flex-col items-center gap-1.5">
                <span
                  className={cn(
                    'flex size-7 items-center justify-center rounded-full border-2 text-[10px] font-semibold transition-all duration-500',
                    done
                      ? 'border-accent bg-accent text-on-accent'
                      : current
                        ? 'border-accent bg-surface text-accent ring-4 ring-accent/15'
                        : 'border-ghost-strong bg-surface text-muted',
                  )}
                >
                  {done ? <IconCheck className="size-3.5" /> : i + 1}
                </span>
                <span className={cn('text-[9px] font-medium transition-colors', done || current ? 'text-ink' : 'text-muted')}>{l}</span>
              </div>
              {i < labels.length - 1 && (
                <div className="relative mt-3.5 h-0.5 flex-1 rounded-full bg-ghost-strong">
                  <div className={cn('absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-700 ease-soft', done ? 'w-full' : 'w-0')} />
                </div>
              )}
            </Fragment>
          )
        })}
      </div>
    </Stage>
  )
}

export function BottomNavDemo() {
  const { ref, step } = useLoop(4, 1100)
  const icons = [IconHome, IconSearch, IconHeart, IconUser]
  return (
    <Phone ref={ref}>
      <div className="flex h-6 items-center border-b border-line px-2">
        <Line className="w-10 bg-ghost-strong" />
      </div>
      <div key={step} className="animate-fade-in space-y-1.5 p-2">
        <div className="h-10 rounded bg-ghost" />
        <Line className="w-3/4" />
        <Line className="w-1/2" />
      </div>
      <div className="absolute inset-x-0 bottom-0 border-t border-line bg-surface p-1">
        <div className="relative grid grid-cols-4">
          <span
            className="absolute inset-y-0 left-0 w-1/4 transition-transform duration-500 ease-soft"
            style={{ transform: `translateX(${step * 100}%)` }}
          >
            <span className="mx-auto block h-full w-[18px] rounded-full bg-accent-soft" />
          </span>
          {icons.map((I, i) => (
            <span key={i} className="relative flex h-6 items-center justify-center">
              <I className={cn('size-3 transition-colors duration-300', step === i ? 'text-accent' : 'text-muted')} />
            </span>
          ))}
        </div>
      </div>
    </Phone>
  )
}

export function FabDemo() {
  const { ref, step } = useLoop(4, 900)
  const open = step === 1 || step === 2
  const actions = [IconImage, IconFile, IconUser]
  return (
    <Phone ref={ref}>
      <div className="flex h-6 items-center border-b border-line px-2">
        <Line className="w-10 bg-ghost-strong" />
      </div>
      <div className="space-y-2 p-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span className="size-4 shrink-0 rounded-full bg-ghost" />
            <div className="flex-1 space-y-1">
              <Line />
              <Line className="h-1 w-1/2" />
            </div>
          </div>
        ))}
      </div>
      <div className={cn('absolute inset-0 bg-black/25 transition-opacity duration-300', open ? 'opacity-100' : 'opacity-0')} />
      <div className="absolute bottom-2 right-2 flex flex-col items-center gap-1.5">
        {actions.map((I, i) => (
          <span
            key={i}
            className={cn(
              'flex size-5 items-center justify-center rounded-full bg-surface text-accent shadow-md transition-[opacity,scale,translate] duration-300 ease-soft',
              open ? 'scale-100 opacity-100' : 'translate-y-2 scale-50 opacity-0',
            )}
            style={{ transitionDelay: open ? `${(actions.length - 1 - i) * 60}ms` : '0ms' }}
          >
            <I className="size-2.5" />
          </span>
        ))}
        <span
          className={cn(
            'flex size-8 items-center justify-center rounded-full bg-accent text-on-accent shadow-lg shadow-accent/40 transition-transform duration-300 ease-soft',
            open && 'rotate-45',
            step === 1 && 'scale-95',
          )}
        >
          <IconPlus className="size-4" />
        </span>
      </div>
    </Phone>
  )
}
