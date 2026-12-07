import { useLang, useUi, type Lang } from '../i18n'
import { useAccent, type Accent } from '../hooks/useTheme'
import { cn } from '../demos/kit'

const langs: Lang[] = ['es', 'en']

export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang()
  const ui = useUi()
  return (
    <div role="radiogroup" aria-label={ui.language} className={cn('flex shrink-0 items-center gap-0.5 rounded-lg border border-line bg-surface p-1', className)}>
      {langs.map((l) => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            'h-7 min-w-8 rounded-md px-2 text-xs font-semibold transition-colors',
            lang === l ? 'bg-ink text-bg' : 'text-muted hover:text-ink',
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function AccentSwitch({ className }: { className?: string }) {
  const [accent, setAccent] = useAccent()
  const ui = useUi()
  const accents: { id: Accent; color: string; label: string }[] = [
    { id: 'blue', color: '#4169e1', label: ui.accentBlue },
    { id: 'violet', color: '#4f46e5', label: ui.accentViolet },
  ]
  return (
    <div role="radiogroup" aria-label={ui.accentLabel} className={cn('flex shrink-0 items-center gap-0.5 rounded-lg border border-line bg-surface p-1', className)}>
      {accents.map((a) => (
        <button
          key={a.id}
          type="button"
          role="radio"
          aria-checked={accent === a.id}
          aria-label={a.label}
          onClick={() => setAccent(a.id)}
          className={cn('flex size-7 items-center justify-center rounded-md transition-colors', accent === a.id ? 'bg-ghost' : 'hover:bg-ghost/60')}
        >
          <span
            className={cn('size-3.5 rounded-full transition-transform duration-300', accent === a.id ? 'scale-110' : 'scale-90 opacity-60')}
            style={{ background: a.color }}
          />
        </button>
      ))}
    </div>
  )
}
