import { lessons } from './data/itLessons.js'
import { codeChecks } from './data/codeChecks.js'
import { words } from './data/words.js'
import { problems } from './data/problems.js'

export const guestKey = 'daily-learning-guest-sessions-v1'
const dateFormat = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
export const todayJapan = (date = new Date()) => dateFormat.format(date)
export const prettyDate = (day) =>
  new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'UTC',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  }).format(new Date(day + 'T12:00:00Z'))

const byId = (rows) => new Map(rows.map((row) => [row.id, row]))
const wordMap = byId([...words, ...lessons.flatMap((l) => l.words)])
const problemMap = byId([...problems, ...codeChecks])

export function getContent(session) {
  const problem = problemMap.get(session?.problem_id)
  const lesson = lessons.find((item) => item.code === problem?.lesson)
  const assigned = (session?.word_ids || []).map((id) => wordMap.get(id))
  return {
    problem,
    lesson,
    words: assigned.filter(Boolean),
    missing: !problem || assigned.length !== 10 || assigned.some((word) => !word),
    review: codeChecks.indexOf(problem) >= lessons.length,
  }
}

// Advance on actual study days only. An old w... / p... session is never replaced.
export function makeSession(uid, date, history) {
  const previous = history
    .filter((s) => s.user_id === uid && s.study_date <= date)
    .sort((a, b) => b.study_date.localeCompare(a.study_date))
  if (previous[0]?.study_date === date) return previous[0]
  const last = previous.find((s) => problemMap.get(s.problem_id)?.lesson)
  const index = codeChecks.findIndex((p) => p.id === last?.problem_id)
  const problem = codeChecks[(index + 1) % codeChecks.length]
  const lesson = lessons.find((l) => l.code === problem.lesson)
  return {
    user_id: uid,
    study_date: date,
    word_ids: lesson.words.map((w) => w.id),
    problem_id: problem.id,
    completed_word_ids: [],
    problem_done: false,
  }
}

export function finished(s) {
  return (
    (s?.programming
      ? ['python', 'cpp'].some(
          (lang) =>
            s.programming[lang]?.length === 3 &&
            s.programming[lang].every((id) => s.programming.done.includes(id)),
        )
      : !!s?.problem_done) &&
    s.word_ids.length === 10 &&
    s.word_ids.every((id) => s.completed_word_ids.includes(id))
  )
}

export function guestStorageAvailable() {
  try {
    const probe = guestKey + '-probe'
    localStorage.setItem(probe, '1')
    localStorage.removeItem(probe)
    return true
  } catch {
    return false
  }
}

export function readGuestSessions() {
  const rows = JSON.parse(localStorage.getItem(guestKey) || '[]')
  if (
    !Array.isArray(rows) ||
    rows.some(
      (s) => !s?.study_date || !Array.isArray(s.word_ids) || !Array.isArray(s.completed_word_ids),
    )
  ) {
    throw new Error('保存された学習記録を読み込めません。')
  }
  return rows
}

export const saveGuestSessions = (rows) => localStorage.setItem(guestKey, JSON.stringify(rows))
