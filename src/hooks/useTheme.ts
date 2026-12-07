import { useEffect, useState } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return [dark, () => setDark((d) => !d)] as const
}

export type Accent = 'blue' | 'violet'

export function useAccent() {
  const [accent, setAccent] = useState<Accent>(() =>
    document.documentElement.dataset.accent === 'violet' ? 'violet' : 'blue',
  )

  useEffect(() => {
    const root = document.documentElement
    if (accent === 'violet') root.dataset.accent = 'violet'
    else delete root.dataset.accent
    localStorage.setItem('accent', accent)
  }, [accent])

  return [accent, setAccent] as const
}
