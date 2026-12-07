import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export type Lang = 'es' | 'en'

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({ lang: 'es', setLang: () => {} })

export function LangProvider({ children }: { children: ReactNode }) {
  // Siempre arranca en español; el cambio dura solo la visita
  const [lang, setLang] = useState<Lang>('es')

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = UI[lang].docTitle
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

/** Texto corto en ambos idiomas, para las demos. */
export function useTx() {
  const { lang } = useLang()
  return (es: string, en: string) => (lang === 'en' ? en : es)
}

const es = {
  docTitle: 'Glosario de componentes UI',
  openIndex: 'Abrir índice',
  goHome: 'Ir al inicio',
  searchLabel: 'Buscar componente',
  searchPlaceholder: 'Buscar componente…',
  clearSearch: 'Limpiar búsqueda',
  suggestions: 'Sugerencias',
  noMatchesFor: 'Sin coincidencias para',
  fieldName: 'Nombre',
  fieldAlias: 'También se dice',
  fieldDescription: 'En la descripción',
  accentLabel: 'Color de acento',
  accentBlue: 'Acento azul',
  accentViolet: 'Acento morado',
  toLight: 'Cambiar a modo claro',
  toDark: 'Cambiar a modo oscuro',
  language: 'Idioma',
  color: 'Color',
  preferences: 'Preferencias',
  heroLead: 'Esto se llama',
  heroSr: 'Glosario de componentes de interfaz',
  heroSub: 'El vocabulario de las interfaces, explicado con cada componente en movimiento.',
  heroHint: ' Pasa el cursor por uno para conocer su nombre.',
  explore: 'Explorar',
  search: 'Buscar',
  components: 'componentes',
  categories: 'categorías',
  lightAndDark: 'claro y oscuro',
  viewDetail: 'Ver detalle',
  index: 'Índice',
  viewSection: 'Ver toda la sección',
  terms: 'términos',
  noResults: 'Sin resultados',
  noTermMatches: 'Ningún término coincide con',
  viewAll: 'Ver todo',
  brandTop: 'Glosario de',
  brandBottom: 'componentes UI',
  related: 'Relacionados',
  previous: 'Anterior',
  next: 'Siguiente',
  prevTerm: 'Término anterior',
  nextTerm: 'Término siguiente',
  close: 'Cerrar',
  shortcuts: 'Atajos de teclado',
  scSearch: 'Buscar',
  scClose: 'Cerrar',
  scNavigate: 'Navegar',
  backToTop: 'Volver arriba',
}

const en: typeof es = {
  docTitle: 'UI Components Glossary',
  openIndex: 'Open index',
  goHome: 'Go to top',
  searchLabel: 'Search component',
  searchPlaceholder: 'Search component…',
  clearSearch: 'Clear search',
  suggestions: 'Suggestions',
  noMatchesFor: 'No matches for',
  fieldName: 'Name',
  fieldAlias: 'Also called',
  fieldDescription: 'In the description',
  accentLabel: 'Accent color',
  accentBlue: 'Blue accent',
  accentViolet: 'Violet accent',
  toLight: 'Switch to light mode',
  toDark: 'Switch to dark mode',
  language: 'Language',
  color: 'Color',
  preferences: 'Preferences',
  heroLead: 'This is called',
  heroSr: 'UI components glossary',
  heroSub: 'The vocabulary of interfaces, explained with every component in motion.',
  heroHint: ' Hover over one to learn its name.',
  explore: 'Explore',
  search: 'Search',
  components: 'components',
  categories: 'categories',
  lightAndDark: 'light and dark',
  viewDetail: 'View details',
  index: 'Index',
  viewSection: 'View whole section',
  terms: 'terms',
  noResults: 'No results',
  noTermMatches: 'No term matches',
  viewAll: 'View all',
  brandTop: 'UI components',
  brandBottom: 'glossary',
  related: 'Related',
  previous: 'Previous',
  next: 'Next',
  prevTerm: 'Previous term',
  nextTerm: 'Next term',
  close: 'Close',
  shortcuts: 'Keyboard shortcuts',
  scSearch: 'Search',
  scClose: 'Close',
  scNavigate: 'Navigate',
  backToTop: 'Back to top',
}

export const UI = { es, en }

export function useUi() {
  return UI[useLang().lang]
}
