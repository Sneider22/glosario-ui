import type { Term } from './terms'

export const normalize = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export type MatchField = 'name' | 'alias' | 'description'

export interface Match {
  term: Term
  score: number
  field: MatchField
}

const words = (s: string) => s.split(/[^a-z0-9]+/).filter(Boolean)

/** Puntúa un término: primero el nombre, luego el alias y al final la descripción. */
export function scoreTerm(t: Term, q: string): Match | null {
  if (!q) return null
  const name = normalize(t.name)
  const alias = normalize(t.alias)
  const desc = normalize(t.description)

  if (name === q) return { term: t, score: 100, field: 'name' }
  if (name.startsWith(q)) return { term: t, score: 90, field: 'name' }
  if (words(name).some((w) => w.startsWith(q))) return { term: t, score: 80, field: 'name' }
  if (name.includes(q)) return { term: t, score: 70, field: 'name' }
  if (alias.startsWith(q) || words(alias).some((w) => w.startsWith(q))) return { term: t, score: 55, field: 'alias' }
  if (alias.includes(q)) return { term: t, score: 45, field: 'alias' }
  if (words(desc).some((w) => w.startsWith(q))) return { term: t, score: 30, field: 'description' }
  if (desc.includes(q)) return { term: t, score: 20, field: 'description' }
  return null
}

export function search(query: string, list: Term[], limit = 5): Match[] {
  const q = normalize(query.trim())
  if (!q) return []
  return list
    .map((t) => scoreTerm(t, q))
    .filter((m): m is Match => m !== null)
    .sort((a, b) => b.score - a.score || a.term.name.localeCompare(b.term.name, 'es'))
    .slice(0, limit)
}

/** Parte un texto en [antes, coincidencia, después] respetando tildes. */
export function splitMatch(text: string, query: string): [string, string, string] | null {
  const q = normalize(query.trim())
  if (!q) return null
  const i = normalize(text).indexOf(q)
  if (i < 0) return null
  return [text.slice(0, i), text.slice(i, i + q.length), text.slice(i + q.length)]
}
