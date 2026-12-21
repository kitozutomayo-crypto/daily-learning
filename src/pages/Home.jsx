import {
  BookOpen,
  BookOpenText,
  Check,
  ChevronRight,
  Code2,
  History,
  Library,
  Braces,
  MessageSquare,
} from 'lucide-react'
import { finished, getContent, prettyDate } from '../study'
import { completed } from '../course'
import Mascot from '../components/Mascot'
import Bar from '../components/ProgressBar'

function Module({ icon: Icon, title, text, value, max, onClick, type }) {
  return (
    <button className={'module ' + type} onClick={onClick}>
      <div className="module-title">
        <div className={'module-icon ' + type}>
          <Icon size={22} />
        </div>
        <h3>{title}</h3>
        <ChevronRight size={18} />
      </div>
      <div className="progress-text">
        <span>
          {max && value === max ? (
            <>
              <Check size={15} />
              完了
            </>
          ) : (
            text
          )}
        </span>
        <b>{max ? value + ' / ' + max : '400 問'}</b>
      </div>
      {max ? <Bar value={value} max={max} /> : <div className="practice-stripe" aria-hidden="true" />}
    </button>
  )
}

export default function Home({ session, sessions, go }) {
  if (!session) return null
  const { lesson, review, missing } = getContent(session)
  const count = session.completed_word_ids.length
  const py = completed(session, 'python').length,
    cpp = completed(session, 'cpp').length
  const total = count + Math.max(py, cpp)
  const solved = new Set(sessions.flatMap((s) => [...completed(s, 'python'), ...completed(s, 'cpp')]))
    .size
  const words = new Set(sessions.flatMap((s) => s.completed_word_ids)).size
  const achieved = finished(session)
  return (
    <>
      <div className="home-date">
        <span>{prettyDate(session.study_date)}</span>今日の学習
      </div>
      <section className="hero-stat">
        <div className="hero-copy">
          <div className="stat-label">
            {achieved ? '今日の目標を達成！' : review ? '復習テーマ' : '今日のテーマ'}
          </div>
          <h1>{lesson?.title || '日本語とプログラミング'}</h1>
          <p>
            日本語 10 語<span>・</span>Python または C++ 3 問
          </p>
          <div className="total-progress">
            <span className="big-progress">
              {Math.round((total / 13) * 100)}
              <small>%</small>
            </span>
            <Bar value={total} max={13} />
          </div>
        </div>
        <Mascot message={achieved ? 'おつかれさま！' : total ? 'その調子！' : '今日も、少しずつ。'} />
      </section>
      {missing && <p className="error">一部の教材が見つかりません。</p>}
      <nav className="module-grid four" aria-label="学習メニュー">
        <Module
          type="pink"
          icon={BookOpen}
          title={lesson ? 'IT日本語' : '日本語'}
          text="単語"
          value={count}
          max={10}
          onClick={() => go('japanese')}
        />
        <Module
          type="lavender"
          icon={Code2}
          title="Python"
          text="今日の問題"
          value={py}
          max={3}
          onClick={() => go('python')}
        />
        <Module
          type="sky"
          icon={Braces}
          title="C++"
          text="今日の問題"
          value={cpp}
          max={3}
          onClick={() => go('cpp')}
        />
        <Module
          type="honey"
          icon={Library}
          title="自由練習"
          text="問題集"
          onClick={() => go('practice')}
        />
      </nav>
      <button className="dl-home" onClick={() => go('dictionary')}>
        <span><BookOpenText size={23} /></span>
        <div><b>文法辞典</b><small>Python・C++　日本語 / 中文</small></div>
        <ChevronRight size={19} />
      </button>
      <div className="stats-grid">
        <div>
          <b>{sessions.filter(finished).length}</b>
          <span>目標達成日数</span>
        </div>
        <div>
          <b>{words}</b>
          <span>累計学習語数</span>
        </div>
        <div>
          <b>{solved}</b>
          <span>累計問題数</span>
        </div>
      </div>
      <nav className="home-links">
        <button className="history-link" onClick={() => go('history')}>
          <span>
            <History size={18} />
            学習履歴
          </span>
          <ChevronRight size={17} />
        </button>
        <button className="history-link" onClick={() => document.getElementById('feedback').showModal()}>
          <span>
            <MessageSquare size={18} />
            メッセージ
          </span>
          <ChevronRight size={17} />
        </button>
      </nav>
    </>
  )
}
