import test from 'node:test'
import assert from 'node:assert/strict'
import { finished, getContent, makeSession, todayJapan } from '../src/study.js'
import { words } from '../src/data/words.js'
import { problems } from '../src/data/problems.js'
import { lessons } from '../src/data/itLessons.js'
import { codeChecks } from '../src/data/codeChecks.js'

const uid = 'guest'
const old = {
  user_id: uid,
  study_date: '2026-12-13',
  word_ids: words.slice(0, 10).map((w) => w.id),
  completed_word_ids: ['w001', 'w008'],
  problem_id: 'p070',
  problem_done: true,
}

test('Japanese day boundary is independent of the client timezone', () => {
  assert.equal(todayJapan(new Date('2026-12-13T14:59:59Z')), '2026-12-13')
  assert.equal(todayJapan(new Date('2026-12-13T15:00:00Z')), '2026-12-14')
})

test('preserve assigned IDs and progress on upgrade, start IT on the next visit', () => {
  assert.equal(makeSession(uid, old.study_date, [old]), old)
  assert.equal(getContent(old).problem.id, 'p070')
  assert.equal(getContent(old).words[0].word, '取り繕う')
  assert.equal(makeSession(uid, '2026-12-21', [old]).problem_id, 'py-types-1')
  assert.equal(getContent({ ...old, problem_id: 'absent' }).missing, true)
})

test('all new and legacy IDs are unique and all legacy material still resolves', () => {
  const ids = [...words, ...problems, ...lessons.flatMap((l) => l.words), ...codeChecks].map((x) => x.id)
  assert.equal(new Set(ids).size, ids.length)
  for (const [i, w] of words.entries()) {
    const p = problems[i % problems.length]
    const course = getContent({ word_ids: [w.id], problem_id: p.id })
    assert.equal(course.words[0], w)
    assert.equal(course.problem, p)
  }
})

test('every lesson pairs ten distinct terms and two valid checks', () => {
  for (const l of lessons) {
    assert.equal(new Set(l.words.map((w) => w.word)).size, 10)
    assert.equal(l.words.length, 10)
    assert.equal(codeChecks.filter((c) => c.lesson === l.code).length, 2)
    for (const w of l.words) assert.ok(w.meaning && w.english && w.reading && w.example)
  }
  for (const c of codeChecks) {
    assert.equal(new Set(c.choices).size, 3)
    assert.ok(c.choices[c.answer] && c.hint && c.why && c.code && c.fix)
  }
})

test('fourteen study days, gaps, review, repeat and separation by user', () => {
  const all = [old]
  for (let i = 0; i < 30; ++i) {
    const day = new Date(Date.UTC(2027, 0, 1 + i * 2)).toISOString().slice(0, 10)
    const s = makeSession(uid, day, all)
    const content = getContent(s)
    assert.equal(content.missing, false)
    assert.equal(content.problem, codeChecks[i % 14])
    assert.equal(content.lesson, lessons[i % 7])
    assert.equal(content.review, i % 14 >= 7)
    assert.deepEqual(
      s.word_ids,
      content.lesson.words.map((w) => w.id),
    )
    assert.equal(s.completed_word_ids.length, 0)
    assert.equal(s.problem_done, false)
    all.push(s)
    assert.equal(makeSession(uid, day, all), s)
    assert.equal(makeSession('other', day, all).problem_id, 'py-types-1')
  }
})

test('completion needs every assigned word and the problem', () => {
  assert.equal(finished(old), false)
  const complete = { ...old, completed_word_ids: [...old.word_ids] }
  assert.equal(finished(complete), true)
  assert.equal(finished({ ...complete, problem_done: false }), false)
  assert.equal(finished({ ...complete, completed_word_ids: Array(10).fill('w001') }), false)
})

import { assign, bank, byId, completed, passedCase, topics } from '../src/course.js'
test('two banks of 200, each with 100 reading and 100 coding exercises', () => {
  assert.equal(byId.size, 400)
  for (const lang of ['cpp', 'python']) {
    const set = bank[lang]
    assert.equal(set.length, 200)
    assert.equal(new Set(set.map((p) => p.code || p.solution)).size, 200)
    assert.equal(set.filter((p) => p.kind === 'read').length, 100)
    for (const p of set) {
      assert.ok(p.title && topics[p.lesson] && p.hint, p.id)
      if (p.kind === 'read') {
        assert.equal(new Set(p.choices).size, p.choices.length)
        assert.ok(p.choices[p.answer] && p.why && p.task && p.code, p.id)
        if (!codeChecks.some((q) => q.id === p.id)) assert.equal(p.choices[p.answer], p.output, p.id)
      } else {
        assert.ok(p.description && p.solution, p.id)
        assert.equal(p.cases.length, 3)
        assert.equal(new Set(p.cases.map((c) => c.input)).size, 3, p.id)
        assert.ok(new Set(p.cases.map((c) => c.output)).size >= 2, p.id)
      }
    }
  }
})
test('rotate 3 questions per language per study day with full coverage by day 67', () => {
  const days = []
  for (let i = 0; i < 67; i++) {
    const day = new Date(Date.UTC(2026, 11, 15 + i)).toISOString().slice(0, 10)
    const s = makeSession(uid, day, days)
    s.programming = assign(s, days)
    assert.equal(assign(s, days), s.programming)
    for (const lang of ['cpp', 'python']) {
      const ids = s.programming[lang]
      assert.equal(ids.length, 3)
      assert.equal(new Set(ids).size, 3)
      assert.ok(ids.every((id) => byId.get(id).language === lang))
      assert.equal(new Set(ids.map((id) => byId.get(id).kind)).size, 2)
    }
    days.push(s)
  }
  for (const lang of ['cpp', 'python']) {
    assert.equal(new Set(days.slice(0, 66).flatMap((s) => s.programming[lang])).size, 198)
    assert.equal(new Set(days.flatMap((s) => s.programming[lang])).size, 200)
  }
})
test('v2 progress requires 3 in either language and 10 terms, legacy progress survives', () => {
  const s = { ...old, completed_word_ids: old.word_ids, programming: assign(old, []) }
  assert.deepEqual(completed(s, 'python'), [old.problem_id])
  assert.deepEqual(completed(s, 'cpp'), [])
  assert.equal(finished(s), false)
  const all = [...s.programming.python, ...s.programming.cpp]
  s.programming.done = [all[0], all[1], all[3], all[4], all[0]]
  assert.equal(finished(s), false)
  for (const lang of ['python', 'cpp']) {
    s.programming.done = [...s.programming[lang]]
    assert.equal(finished(s), true)
    assert.equal(finished({ ...s, completed_word_ids: old.word_ids.slice(1) }), false)
  }
  s.programming.done = all
  assert.equal(finished(s), true)
  assert.equal(finished({ ...s, completed_word_ids: old.word_ids.slice(1) }), false)
})
test('ignore trailing whitespace and line endings but preserve wrong answers and failures', () => {
  assert.ok(passedCase({ output: '10  \r\n20\n' }, '10\n20'))
  assert.ok(!passedCase({ output: '10 20' }, '10\n20'))
  assert.ok(!passedCase({ output: '20' }, '10'))
  assert.ok(!passedCase({ output: '10', error: 'failure' }, '10'))
})
