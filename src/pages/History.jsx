import { finished, getContent, prettyDate } from '../study'
import { completed } from '../course'

export default function History({ sessions, go }) {
  return (
    <div className="history-list">
      {sessions.map((s) => (
        <div className="history-row" key={s.study_date}>
          <div>
            <strong>
              {s.study_date.slice(0, 4)}年{prettyDate(s.study_date)}
              {finished(s) ? '　✓ 達成' : ''}
            </strong>
            <p>{getContent(s).lesson?.title || '日本語と Python'}</p>
            <small>
              {s.completed_word_ids.length}/10 語　Python {completed(s, 'python').length}/
              {s.programming ? 3 : 1}
              {s.programming && '　C++ ' + completed(s, 'cpp').length + '/3'}
            </small>
          </div>
          <div className="history-actions">
            <button onClick={() => go('japanese', s.study_date)}>単語</button>
            <button onClick={() => go('python', s.study_date)}>Python</button>
            {s.programming && <button onClick={() => go('cpp', s.study_date)}>C++</button>}
          </div>
        </div>
      ))}
    </div>
  )
}
