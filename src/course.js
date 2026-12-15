import { codeChecks } from './data/codeChecks.js'
import { problems } from './data/problems.js'
import { lessons } from './data/itLessons.js'
import reading from './data/reading.json' with { type: 'json' }
import coding from './data/coding.json' with { type: 'json' }

export const languages = { python: 'Python', cpp: 'C++' }
export const topics = Object.fromEntries(lessons.map((x) => [x.code, x.title]))
const old = new Map(problems.map((x) => [x.id, x]))
function build(language) {
  const cpp = language === 'cpp'
  const write = coding.map((row) => {
    const p = { ...old.get(row.id), ...row }
    return {
      ...p,
      language,
      kind: 'write',
      id: cpp ? 'cpp-' + p.id : p.id,
      description: cpp ? p.cppDescription || p.description : p.description,
      solution: cpp ? p.cppSolution : p.solution,
      hint: cpp ? p.cppHint : p.hint,
    }
  })
  const read = (cpp ? reading.cpp : [...codeChecks, ...reading.python]).map((p) => ({
    ...p,
    kind: 'read',
    language,
    level: '基礎',
  }))
  return [...write, ...read].map((p, i) => ({ ...p, no: String(i + 1).padStart(3, '0') }))
}
export const bank = { python: build('python'), cpp: build('cpp') }
export const byId = new Map(
  Object.values(bank)
    .flat()
    .map((p) => [p.id, p]),
)
export const kindName = { read: 'コード読解', write: '実装' }
export const selected = (session, lang) =>
  session?.programming?.[lang] || (lang === 'python' && session ? [session.problem_id] : [])
export function completed(s, lang) {
  const ids = s?.programming?.done || (s?.problem_done ? [s.problem_id] : [])
  return selected(s, lang).filter((id) => ids.includes(id))
}
export function assign(session, history) {
  if (session.programming) return session.programming
  const prev = history.filter(
    (r) => r.user_id === session.user_id && r.study_date < session.study_date && r.programming,
  )
  const lesson = byId.get(session.problem_id)?.lesson || 'types'
  const index = prev.length
  const plan = { done: [], version: 2 }
  for (const lang of Object.keys(bank)) {
    const used = new Map()
    for (const s of prev)
      for (const id of selected(s, lang)) {
        if (!used.has(id) || used.get(id) < s.study_date) used.set(id, s.study_date)
      }
    const list = bank[lang].slice().sort((a, b) => {
      const date = (used.get(a.id) || '').localeCompare(used.get(b.id) || '')
      if (date) return date
      const priority = (p) =>
        (p.lesson === lesson ? 0 : 10) + ({ 入門: 0, 基礎: 1, 応用: 2 }[p.level] ?? 1)
      return priority(a) - priority(b)
    })
    // Use two coding tasks on odd study days, two reading tasks on even days.
    const pick = (kind) =>
      list.splice(
        list.findIndex((p) => p.kind === kind),
        1,
      )[0].id
    const ids = [pick('write'), pick('read'), pick(index % 2 ? 'read' : 'write')]
    if (!prev.length && lang === 'python' && session.problem_done && byId.has(session.problem_id)) {
      if (!ids.includes(session.problem_id)) ids[1] = session.problem_id
      plan.done.push(session.problem_id)
    }
    plan[lang] = ids
  }
  return plan
}

export function normalizeOutput(value) {
  return value
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trimEnd()
}
export const passedCase = (run, expected) =>
  !run.error && normalizeOutput(run.output) === normalizeOutput(expected)
