import { useLayoutEffect, useRef, useState, type ComponentType } from 'react'

const BASE_H = 144
const BASE_W = 300
/** Ancho de referencia para demos angostas (teléfonos). */
const NARROW_W = 120

/** Dibuja una demo pensada para la tarjeta, ampliada para llenar su contenedor. */
export function ScaledDemo({ Demo, narrow = false }: { Demo: ComponentType; narrow?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const s = size.w && size.h ? Math.max(1, Math.min(size.h / BASE_H, size.w / (narrow ? NARROW_W : BASE_W), 2.4)) : 1

  return (
    <div ref={ref} className="relative h-full w-full">
      {size.w > 0 && (
        <div
          className="absolute left-0 origin-top-left"
          style={{
            width: size.w / s,
            height: Math.min(size.h / s, BASE_H * 1.2),
            top: Math.max(0, (size.h - Math.min(size.h / s, BASE_H * 1.2) * s) / 2),
            transform: `scale(${s})`,
          }}
        >
          <Demo />
        </div>
      )}
    </div>
  )
}
