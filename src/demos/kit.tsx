import type { CSSProperties, ReactNode, Ref } from 'react'

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

type BoxProps = { ref?: Ref<HTMLDivElement>; children?: ReactNode; className?: string }

/** Ventana de navegador en miniatura. */
export function Screen({ ref, children, className }: BoxProps) {
  return (
    <div
      ref={ref}
      className={cn(
        'relative flex h-full w-full flex-col overflow-hidden rounded-md border border-line bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.04)]',
        className,
      )}
    >
      <div className="flex h-3.5 shrink-0 items-center gap-1 border-b border-line px-1.5">
        <span className="size-1 rounded-full bg-ghost-strong" />
        <span className="size-1 rounded-full bg-ghost-strong" />
        <span className="size-1 rounded-full bg-ghost-strong" />
      </div>
      <div className="relative min-h-0 flex-1">{children}</div>
    </div>
  )
}

/** Escenario centrado sin marco, para controles sueltos. */
export function Stage({ ref, children, className }: BoxProps) {
  return (
    <div ref={ref} className={cn('flex h-full w-full items-center justify-center', className)}>
      {children}
    </div>
  )
}

/** Teléfono en miniatura. */
export function Phone({ ref, children }: BoxProps) {
  return (
    <Stage ref={ref}>
      <div className="relative h-[136px] w-[78px] shrink-0 overflow-hidden rounded-[14px] border-[3px] border-ghost-strong bg-surface">
        {children}
      </div>
    </Stage>
  )
}

/** Línea de texto simulada. Altura y color por defecto si no se pasan. */
export function Line({ className = '' }: { className?: string }) {
  const h = /(^|\s)h-/.test(className) ? '' : 'h-1.5'
  const bg = /(^|\s)bg-/.test(className) ? '' : 'bg-ghost'
  return <div className={cn('rounded-full', h, bg, className)} />
}

/** Contenido de relleno de una página. */
export function Ghost() {
  return (
    <div className="space-y-1.5 p-2.5">
      <Line className="h-2 w-1/2 bg-ghost-strong" />
      <Line className="w-5/6" />
      <Line className="w-2/3" />
      <div className="grid grid-cols-3 gap-1.5 pt-1">
        <div className="h-9 rounded bg-ghost" />
        <div className="h-9 rounded bg-ghost" />
        <div className="h-9 rounded bg-ghost" />
      </div>
    </div>
  )
}

export function Cursor({ style, className }: { style?: CSSProperties; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={cn('pointer-events-none absolute z-30 size-4 drop-shadow', className)}
      style={style}
    >
      <path d="M5 3l14 8-6.5 1.5L9.5 19z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}
