import { Check, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// Keep wrong attempts local. Only a correct answer can mark the task complete.
export default function Choices({
  choices,
  answer,
  explanation,
  onCorrect,
  saving,
  completed,
  readOnly,
  name,
}) {
  const [selected, setSelected] = useState(null)
  const [failed, setFailed] = useState(false)
  const feedback = useRef(null)
  useEffect(() => {
    if (selected !== null) feedback.current?.scrollIntoView({ block: 'nearest' })
  }, [selected])
  const correct = selected === answer
  const reveal = correct || readOnly || completed
  const wrong = selected !== null && !correct && !reveal
  async function save() {
    setFailed(false)
    if (onCorrect && !(await onCorrect())) setFailed(true)
  }
  function choose(i) {
    if (saving || reveal) return
    setSelected(i)
    if (i === answer) save()
  }
  return (
    <>
      <div className="choices" role="group" aria-label={name}>
        {choices.map((choice, i) => {
          const good = reveal && i === answer
          const bad = wrong && selected === i
          return (
            <button
              key={i}
              className={good ? 'right' : bad ? 'wrong' : ''}
              disabled={saving || reveal}
              onClick={() => choose(i)}
            >
              <span>{'ABC'[i]}</span>
              {choice}
              {good && <Check aria-label="正解" size={18} />}
              {bad && <X aria-label="不正解" size={18} />}
            </button>
          )
        })}
      </div>
      <div className="answer-feedback" ref={feedback} aria-live="polite">
        {wrong && <p className="retry">もう一度考えてみましょう。別の答えを選べます。</p>}
        {reveal && (
          <div className="rationale">
            <strong>{correct ? '正解！' : '正解と解説'}</strong>
            {explanation}
            {failed && !saving && !completed && (
              <button className="subtle-btn" onClick={save}>
                保存を再試行
              </button>
            )}
          </div>
        )}
      </div>
    </>
  )
}
