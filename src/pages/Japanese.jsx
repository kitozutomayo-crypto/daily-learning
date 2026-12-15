import { useState } from 'react'
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import WordCard from '../components/WordCard'
import Choices from '../components/Choices'

function VocabQuiz({ words, index, done, onCorrect, saving }) {
  const word = words[index]
  const choices = [words[(index + 3) % words.length].word, words[(index + 7) % words.length].word]
  const answer = (index * 7 + word.word.length) % 3
  choices.splice(answer, 0, word.word)
  return (
    <article className="word-card quiz-card">
      <span className="tag">この意味に合う言葉は？</span>
      <h3>{word.meaning}</h3>
      <Choices
        name="言葉の選択肢"
        choices={choices}
        answer={answer}
        saving={saving}
        onCorrect={done ? undefined : onCorrect}
        explanation={
          <>
            <p>
              {word.word}（{word.reading}）
            </p>
            <p>{word.example}</p>
          </>
        }
      />
    </article>
  )
}

export default function Japanese({
  words,
  completed,
  toggle,
  saving,
  readOnly,
  practice,
  onContinue,
  nextTitle,
}) {
  const [index, setIndex] = useState(() =>
    readOnly
      ? 0
      : Math.max(
          0,
          words.findIndex((w) => !completed.includes(w.id)),
        ),
  )
  const [quiz, setQuiz] = useState(false)
  const word = words[index]
  const done = completed.includes(word.id)
  const count = words.filter((w) => completed.includes(w.id)).length
  const all = count === words.length
  const remaining = words
    .map((_, i) => (index + i + 1) % words.length)
    .find((i) => i !== index && !completed.includes(words[i].id))
  const canQuiz = !!word.english && (!readOnly || practice)

  async function mark() {
    const saved = await toggle(word.id)
    if (saved && !done && remaining !== undefined) setIndex(remaining)
  }

  return (
    <section className="study-column">
      <div className="lesson-heading">
        {canQuiz ? (
          <div className="mode-switch">
            <button aria-pressed={!quiz} onClick={() => setQuiz(false)}>
              単語カード
            </button>
            <button aria-pressed={quiz} onClick={() => setQuiz(true)}>
              確認クイズ
            </button>
          </div>
        ) : (
          <strong>単語カード</strong>
        )}
        {!practice && (
          <span aria-live="polite">
            {count} / {words.length} 語完了
          </span>
        )}
      </div>
      <nav className="word-steps" aria-label="単語を選択">
        {words.map((w, i) => (
          <button
            key={w.id}
            aria-current={i === index ? 'step' : undefined}
            aria-label={i + 1 + ' 語目' + (completed.includes(w.id) ? ' 学習済み' : '')}
            className={completed.includes(w.id) ? 'learned' : ''}
            disabled={saving}
            onClick={() => setIndex(i)}
          >
            {completed.includes(w.id) ? <Check size={15} /> : i + 1}
          </button>
        ))}
      </nav>
      {quiz ? (
        <VocabQuiz
          key={word.id}
          words={words}
          index={index}
          done={done || practice}
          onCorrect={() => toggle(word.id)}
          saving={saving}
        />
      ) : (
        <WordCard word={word} done={done} onDone={mark} disabled={saving} readOnly={readOnly} />
      )}
      <div className="card-nav">
        <button onClick={() => setIndex(index - 1)} disabled={index === 0 || saving}>
          <ChevronLeft size={17} />
          前へ
        </button>
        <b>
          {index + 1} / {words.length}
        </b>
        {index === words.length - 1 && !readOnly && remaining !== undefined ? (
          <button disabled={saving} onClick={() => setIndex(remaining)}>
            未学習へ
            <ChevronRight size={17} />
          </button>
        ) : (
          <button onClick={() => setIndex(index + 1)} disabled={index === words.length - 1 || saving}>
            次へ
            <ChevronRight size={17} />
          </button>
        )}
      </div>
      {quiz && !practice && <p className="study-note">正解すると、その単語が学習済みになります。</p>}
      {onContinue && (all || readOnly) && (
        <button className="primary continue" disabled={saving} onClick={onContinue}>
          {nextTitle}
          <ArrowRight size={18} />
        </button>
      )}
    </section>
  )
}
