import { useState } from 'react'
import { ChevronLeft, ChevronRight, Search, List } from 'lucide-react'
import { lessons } from '../data/itLessons'
import { bank, topics, kindName, languages } from '../course'
import Japanese from './Japanese'
import { Question } from './Programming'

function Collection({ uid, lang }) {
  const [filter, setFilter] = useState('all')
  const [topic, setTopic] = useState('all')
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(0)
  const [index, setIndex] = useState(null)
  const list = bank[lang].filter(
    (p) =>
      (filter === 'all' || p.kind === filter) &&
      (topic === 'all' || p.lesson === topic) &&
      [p.no, p.title, p.description, p.task, p.category, topics[p.lesson], p.hint, p.code]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  const size = 8
  const last = Math.max(0, Math.ceil(list.length / size) - 1)
  function choose(i) {
    if (i !== null) setPage(Math.floor(i / size))
    setIndex(i)
    window.scrollTo(0, 0)
  }
  function change(setter) {
    return (e) => {
      setter(e.target.value)
      setPage(0)
    }
  }
  if (index !== null)
    return (
      <>
        <div className="question-nav">
          <button onClick={() => choose(null)}>
            <List size={17} />
            一覧へ
          </button>
          <span>
            {index + 1} / {list.length}
          </span>
          <button aria-label="前の問題" disabled={index === 0} onClick={() => choose(index - 1)}>
            <ChevronLeft size={17} />
          </button>
          <button
            aria-label="次の問題"
            disabled={index === list.length - 1}
            onClick={() => choose(index + 1)}
          >
            <ChevronRight size={17} />
          </button>
        </div>
        <Question key={list[index].id} uid={uid} problem={list[index]} />
      </>
    )
  return (
    <>
      <div className="filters">
        <label>
          <Search size={18} />
          <input
            aria-label="問題を検索"
            type="search"
            placeholder="問題名・番号・キーワードで検索"
            value={query}
            onChange={change(setQuery)}
          />
        </label>
        <select aria-label="形式" value={filter} onChange={change(setFilter)}>
          <option value="all">すべての形式</option>
          <option value="write">実装</option>
          <option value="read">コード読解</option>
        </select>
        <select aria-label="テーマ" value={topic} onChange={change(setTopic)}>
          <option value="all">全テーマ</option>
          {Object.entries(topics).map(([id, title]) => (
            <option key={id} value={id}>
              {title}
            </option>
          ))}
        </select>
      </div>
      <div className="question-nav">
        <strong>
          {languages[lang]}　{list.length} 問
        </strong>
        <span>
          {list.length ? page + 1 : 0} / {list.length ? last + 1 : 0}
        </span>
        <button aria-label="前のページ" disabled={!page} onClick={() => setPage(page - 1)}>
          <ChevronLeft size={17} />
        </button>
        <button aria-label="次のページ" disabled={page === last} onClick={() => setPage(page + 1)}>
          <ChevronRight size={17} />
        </button>
      </div>
      <div className="question-list">
        {list.slice(page * size, (page + 1) * size).map((p, i) => (
          <button key={p.id} onClick={() => choose(page * size + i)}>
            <span className="number">{p.no}</span>
            <span>
              {p.title}
              <small>
                {kindName[p.kind]}　·　{topics[p.lesson]}
              </small>
            </span>
            <ChevronRight size={17} />
          </button>
        ))}
        {!list.length && <p>条件に合う問題がありません。検索条件を変えてみてください。</p>}
      </div>
    </>
  )
}
export default function Practice({ uid }) {
  const [lang, setLang] = useState('japanese')
  const [topic, setTopic] = useState(lessons[0].code)
  const lesson = lessons.find((l) => l.code === topic)
  return (
    <section className="study-column">
      <nav className="challenge-tabs" aria-label="練習する科目">
        {Object.entries({ japanese: 'IT日本語', ...languages }).map(([id, name]) => (
          <button key={id} aria-current={lang === id ? 'page' : undefined} onClick={() => setLang(id)}>
            {name}
          </button>
        ))}
      </nav>
      {lang === 'japanese' ? (
        <>
          <div className="selection">
            <label htmlFor="topic">テーマを選ぶ</label>
            <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
              {lessons.map((l, i) => (
                <option key={l.code} value={l.code}>
                  {i + 1}. {l.title}
                </option>
              ))}
            </select>
          </div>
          <Japanese key={topic} words={lesson.words} completed={[]} readOnly practice />
        </>
      ) : (
        <Collection key={lang} uid={uid} lang={lang} />
      )}
    </section>
  )
}
