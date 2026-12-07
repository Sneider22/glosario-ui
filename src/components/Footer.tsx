import { useUi } from '../i18n'

export function Footer() {
  const ui = useUi()
  const shortcuts = [
    ['/', ui.scSearch],
    ['Esc', ui.scClose],
    ['← →', ui.scNavigate],
  ]
  return (
    <footer className="border-t border-white/10 bg-hero text-[#f4f2ee] transition-colors duration-700">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f4f2ee] font-mono text-[13px] font-semibold text-hero">
            g/
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold">{ui.docTitle}</p>
            <p className="mt-0.5 text-xs text-[#f4f2ee]/55">© 2026 · React · TypeScript · Tailwind</p>
          </div>
        </div>

        {/* Atajos: solo tiene sentido con teclado */}
        <ul className="hidden items-center gap-5 pointer-fine:md:flex" aria-label={ui.shortcuts}>
          {shortcuts.map(([k, l]) => (
            <li key={k} className="flex items-center gap-2 text-xs text-[#f4f2ee]/65">
              <kbd className="rounded-md border border-white/20 bg-white/5 px-1.5 py-0.5 font-mono text-[11px] text-[#f4f2ee]">{k}</kbd>
              {l}
            </li>
          ))}
        </ul>

        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="inline-flex h-10 w-fit items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-sm font-medium transition-colors hover:bg-white/10"
        >
          {ui.backToTop} <span aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  )
}
