import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { byId, selected, completed, kindName, languages } from '../course'
import Choices from '../components/Choices'
import { GrammarLinks } from '../dictionary/Navigation'
import CodeLab from '../components/CodeLab'

export function Question({ uid, problem: p, readOnly = false, saving = false, onPass, done = false }) {
  const [open, setOpen] = useState(false)
  if (!p) return <p className="panel">この問題は表示できません。</p>
  const code = p.kind === 'write'
  const name = languages[p.language]
  const lab = <CodeLab uid={uid} problem={p} saving={saving} done={done} onPass={onPass} />
  return (
    <article className="problem-card">
      <div className="problem-head">
        <span className="tag blue">
          {name}　#{p.no}
        </span>
        <span className="tag">{kindName[p.kind]}</span>
        {done && (
          <span className="learned">
            <Check size={16} /> 完了
          </span>
        )}
      </div>
      <h2>{p.title}</h2>
      <p>{code ? p.description : p.task}</p>
      {code ? (
        <div className="sample-grid">
          <div>
            <b>入力例</b>
            <pre>{p.cases[0].input || '（なし）'}</pre>
          </div>
          <div>
            <b>出力例</b>
            <pre>{p.cases[0].output || '（なし）'}</pre>
          </div>
        </div>
      ) : (
        <pre className="solution">
          <code>{p.code}</code>
        </pre>
      )}
      {p.hint && (
        <details>
          <summary>ヒント</summary>
          <p>{p.hint}</p>
        </details>
      )}
      {code ? (
        <>
          {!readOnly && lab}
          <details>
            <summary>解答例</summary>
            <pre className="solution">{p.solution}</pre>
            <GrammarLinks problem={p} />
            {p.source && (
              <a href={p.source} target="_blank" rel="noopener noreferrer">
                関連問題を AtCoder で見る ↗
              </a>
            )}
          </details>
        </>
      ) : (
        <>
          <Choices
            name={name + ' の選択肢'}
            choices={p.choices}
            answer={p.answer}
            onCorrect={onPass ? () => onPass(p.id) : undefined}
            saving={saving}
            completed={done}
            readOnly={readOnly}
            explanation={
              <>
                <p>{p.why}</p>
                {p.fix && <pre>{p.fix}</pre>}
                <GrammarLinks problem={p} />
              </>
            }
          />
          {!readOnly && (
            <details onToggle={(e) => setOpen(e.currentTarget.open)}>
              <summary>このコードを編集して実行</summary>
              {open && lab}
            </details>
          )}
        </>
      )}
    </article>
  )
}
export default function DailyCode({ uid, lang, session, readOnly, saving, onPass, go }) {
  const ids = selected(session, lang)
  const solved = completed(session, lang)
  const [index, setIndex] = useState(() =>
    readOnly
      ? 0
      : Math.max(
          0,
          ids.findIndex((id) => !solved.includes(id)),
        ),
  )
  const id = ids[index]
  const done = solved.includes(id)
  const next = ids.map((_, i) => (index + i + 1) % ids.length).find((i) => !solved.includes(ids[i]))
  const target =
  session.completed_word_ids.length < 10
    ? 'japanese'
    : 'home'
  const label = {
  japanese: '単語の学習へ',
  home: 'ホームで達成を確認',
}
  function change(i) {
    setIndex(i)
    window.scrollTo(0, 0)
  }
  return (
    <section className="study-column">
      <nav className="challenge-tabs" aria-label="問題を選択">
        {ids.map((task, i) => (
          <button
            key={task}
            aria-current={i === index ? 'step' : undefined}
            onClick={() => change(i)}
            disabled={saving}
          >
            {solved.includes(task) ? <Check size={16} /> : <span>{i + 1}</span>}
            {kindName[byId.get(task)?.kind]}
          </button>
        ))}
      </nav>
      <Question
        key={id}
        uid={uid}
        problem={byId.get(id)}
        done={done}
        onPass={onPass}
        readOnly={readOnly}
        saving={saving}
      />
      {done && !readOnly && (
        <button
          className="primary continue"
          disabled={saving}
          onClick={() => (next === undefined ? go(target) : change(next))}
        >
          {next === undefined ? label[target] : '次の問題へ'}
          <ArrowRight size={18} />
        </button>
      )}
    </section>
  )
}
