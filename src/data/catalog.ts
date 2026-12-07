import { useMemo } from 'react'
import { useLang } from '../i18n'
import { categories, terms } from './terms'
import { categoriesEn, termsEn } from './terms-en'

/** Categorías y términos en el idioma activo. */
export function useCatalog() {
  const { lang } = useLang()
  return useMemo(() => {
    if (lang === 'es') return { categories, terms }
    return {
      categories: categories.map((c) => ({ ...c, name: categoriesEn[c.id] })),
      terms: terms.map((t) => ({ ...t, ...termsEn[t.id] })),
    }
  }, [lang])
}
