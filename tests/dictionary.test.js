import test from 'node:test'
import assert from 'node:assert/strict'
import { bank } from '../src/course.js'
import { referencesFor } from '../src/dictionary/match.js'
import { books, categories, label, lookup, program } from '../src/dictionary/catalog.js'

test('all dictionary entries are bilingual and the links stay within the language', () => {
  for (const [lang, book] of Object.entries(books)) {
    for (const [id, entry] of Object.entries(book)) {
      for (const field of ['title', 'summary', 'tip']) {
        for (const locale of ['ja', 'zh']) assert.ok(entry[field][locale]?.length, id + field)
      }
      for (const field of ['syntax', 'example', 'output', 'wrong', 'correct'])
        assert.ok(entry[field], id)
      for (const related of entry.related) assert.ok(book[related], id + ' => ' + related)
      assert.ok(categories[entry.group])
      if (entry.group === 'combo') assert.ok(entry.steps.length >= 2)
      if (lang === 'cpp') assert.match(program(entry), /int main\(\)/)
      else assert.equal(program(entry), entry.example)
    }
  }
  assert.equal(label({ ja: '日本語' }, 'zh'), '日本語')
})

test('search supports both languages, full-width punctuation, aliases, categories and empty results', () => {
  for (const lang of ['python', 'cpp']) {
    for (const q of ['最大', '最大値', '最大值', 'ＭＡＸ（）', 'max', 'Max()'])
      assert.equal(lookup(lang, q)[0].id, 'max')
    assert.equal(lookup(lang, 'min()')[0].id, 'min')
    assert.deepEqual(lookup(lang, 'notakeyword'), [])
    assert.ok(lookup(lang, '', 'combo').every((e) => e.group === 'combo'))
  }
  assert.equal(lookup('cpp', 'std::max')[0].id, 'max')
  assert.equal(lookup('python', 'list(map(int, input().split()))')[0].id, 'readlist')
  assert.equal(lookup('python', 'split()')[0].id, 'split')
  assert.equal(lookup('python', '最大值', 'text').length, 0)
})

test('every exercise has valid and unique references, including reading corrections', () => {
  for (const questions of Object.values(bank)) {
    for (const p of questions) {
      const refs = referencesFor(p)
      assert.ok(refs.length > 0 && refs.length === new Set(refs).size, p.id)
      for (const id of refs) assert.ok(books[p.language][id], p.id + ' ' + id)
    }
  }
  const py = referencesFor(bank.python[5])
  for (const id of ['int', 'input', 'list', 'map', 'split', 'print', 'max', 'readlist'])
    assert.ok(py.includes(id))
  assert.ok(referencesFor(bank.python[100]).includes('int'))
  assert.ok(referencesFor(bank.cpp[5]).includes('max'))
  assert.ok(!referencesFor(bank.cpp[133]).includes('max'))
  assert.ok(referencesFor(bank.cpp[133]).includes('max_element'))
})

test('differentiate C++ member functions, range algorithms, and plain text', () => {
  function tags(solution, language = 'cpp') {
    return referencesFor({ kind: 'write', language, solution })
  }
  assert.deepEqual(tags('s.count(3);'), ['has'])
  assert.deepEqual(tags('count(a,b,c);'), ['count'])
  assert.deepEqual(tags('s.find(x);'), ['strfind'])
  assert.deepEqual(tags('std::find(a,b,c);'), ['find'])
  assert.deepEqual(tags('#include <map>\ncout << "max(a,b)"; // min()'), ['cout'])
  assert.deepEqual(tags('print("max(a,b)") # min()', 'python'), ['print'])
  assert.deepEqual(tags('a.sort()', 'python'), ['sort'])
})
