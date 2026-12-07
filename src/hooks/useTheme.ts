import { useEffect, useState, useSyncExternalStore } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return [dark, () => setDark((d) => !d)] as const
}

export type Accent = 'blue' | 'violet'

// Estado global del acento: varios selectores (header y menú móvil) se mantienen sincronizados.
// Siempre arranca en azul; el cambio dura solo la visita.
const accentListeners = new Set<() => void>()
const readAccent = (): Accent => (document.documentElement.dataset.accent === 'violet' ? 'violet' : 'blue')

function writeAccent(a: Accent) {
  const root = document.documentElement
  if (a === 'violet') root.dataset.accent = 'violet'
  else delete root.dataset.accent
  accentListeners.forEach((l) => l())
}

function subscribeAccent(cb: () => void) {
  accentListeners.add(cb)
  return () => {
    accentListeners.delete(cb)
  }
}

export function useAccent() {
  const accent = useSyncExternalStore(subscribeAccent, readAccent)
  return [accent, writeAccent] as const
}
