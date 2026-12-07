import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Avanza un contador de pasos en bucle mientras el elemento está en pantalla.
 * Con movimiento reducido se queda fijo en el paso `still`.
 */
export function useLoop(steps: number, ms = 1200, still = steps - 1) {
  const ref = useRef<HTMLDivElement>(null)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!visible || reducedMotion) return
    const id = window.setInterval(() => setStep((s) => (s + 1) % steps), ms)
    return () => window.clearInterval(id)
  }, [visible, steps, ms])

  return { ref, step: reducedMotion ? still : step }
}

/** Cuánto sobresale un contenido de su contenedor (para simular scroll). */
export function useOverflow() {
  const ref = useRef<HTMLDivElement>(null)
  const [max, setMax] = useState(0)

  useLayoutEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    const measure = () => setMax(Math.max(0, el.scrollHeight - parent.clientHeight))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(parent)
    return () => ro.disconnect()
  }, [])

  return [ref, max] as const
}
