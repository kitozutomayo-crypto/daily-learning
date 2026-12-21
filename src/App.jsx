import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import { configured, supabase } from './supabase'
import { getContent, prettyDate } from './study'
import { useSessions } from './useSessions'
import Brand from './components/Brand'
import Login from './pages/Login'
import Home from './pages/Home'
import History from './pages/History'
import Japanese from './pages/Japanese'
import DailyCode from './pages/Programming'
import Menu from './components/Menu'
import { Contact } from './components/Contact'
import { completed } from './course'
import Practice from './pages/Practice'
import { DictionaryHost, useDictionary } from './dictionary/Navigation'
import Dictionary from './dictionary/Dictionary'

function Loading() {
  return (
    <div className="panel loading" role="status">
      <RefreshCw className="spin" /> 学習記録を読み込んでいます…
    </div>
  )
}

export default function App() {
  const [auth, setAuth] = useState(null)
  const [checking, setChecking] = useState(configured)
  const [guest, setGuest] = useState(false)
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [nickname, setNickname] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!configured) return
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuth(session)
      setChecking(false)
    })
    return () => subscription.unsubscribe()
  }, [])

  async function submitAuth(e) {
    e.preventDefault()
    if (!configured) return
    setError('')
    setNotice('')
    setAuthBusy(true)
    try {
      const cleanEmail = email.trim()
      if (mode === 'register') {
        if (password !== confirmPassword) throw new Error('パスワードが一致しません。')
        if (password.length < 6) throw new Error('パスワードは6文字以上で入力してください。')
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: { data: { nickname: nickname.trim() }, emailRedirectTo: window.location.origin },
        })
        if (error) throw error
        if (!data.session) {
          setNotice('登録を受け付けました。確認メールが届いたら、リンクを開いてください。')
          setMode('login')
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password })
        if (error) throw error
      }
      setPassword('')
      setConfirmPassword('')
    } catch (e) {
      setError(e.message || '操作に失敗しました。')
    } finally {
      setAuthBusy(false)
    }
  }

  const [start, setStart] = useState('home')
  function enterGuest(target = 'home') {
    setStart(typeof target === 'string' ? target : 'home')
    setError('')
    setNotice('')
    setPassword('')
    setConfirmPassword('')
    setGuest(true)
  }
  async function exitApp() {
    setNotice('')
    setMode('login')
    if (guest) setGuest(false)
    else {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
    }
  }

  if (checking)
    return (
      <main className="shell centered">
        <Brand />
        <Loading />
      </main>
    )
  if (!auth && !guest)
    return (
      <Login
        {...{
          mode,
          email,
          setEmail,
          password,
          setPassword,
          confirmPassword,
          setConfirmPassword,
          nickname,
          setNickname,
          authBusy,
          submitAuth,
          setMode,
          setError,
          setNotice,
          enterGuest,
          notice,
          error,
          configured,
        }}
      />
    )
  const uid = guest ? 'guest' : auth.user.id
  return (
    <StudyApp
      key={uid}
      initial={guest ? start : 'home'}
      uid={uid}
      guest={guest}
      email={auth?.user.email}
      exitApp={exitApp}
    />
  )
}

function Account({ email }) {
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  async function change(e) {
    e.preventDefault()
    setError('')
    setNotice('')
    setBusy(true)
    try {
      const { error } = await supabase.auth.updateUser({ password: value })
      if (error) throw error
      setValue('')
      setNotice('パスワードを設定しました。次回からメールアドレスとパスワードでログインできます。')
    } catch (e) {
      setError(e.message || 'パスワードの設定に失敗しました。')
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="panel account-panel">
      <h2>パスワードを設定</h2>
      <p>Magic Link で登録した場合も、ここでパスワードを設定できます。学習記録はそのまま残ります。</p>
      <p>
        現在のメールアドレス　<strong>{email}</strong>
      </p>
      <form onSubmit={change}>
        <label htmlFor="new-password">新しいパスワード</label>
        <input
          id="new-password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          required
          placeholder="6文字以上"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button className="primary" disabled={busy}>
          {busy ? '保存中…' : 'パスワードを設定'}
        </button>
      </form>
      {notice && (
        <p className="success" role="status">
          {notice}
        </p>
      )}
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function StudyApp({ uid, guest, email, exitApp, initial }) {
  const [page, setPage] = useState(initial === 'dictionary' ? 'home' : initial)
  return (
    <DictionaryHost uid={uid} screen={Dictionary} from={page} start={initial === 'dictionary'}>
      <StudyContent {...{ uid, guest, email, exitApp, page, setPage }} />
    </DictionaryHost>
  )
}

function StudyContent({ uid, guest, email, exitApp, page, setPage }) {
  const { sessions, loading, saving, today, error, load, update, temporary } = useSessions(uid)
  const openDictionary = useDictionary()
  const [selectedDate, setSelectedDate] = useState(today)
  const [fromHistory, setFromHistory] = useState(false)
  const [exitError, setExitError] = useState('')
  const session = sessions.find((s) => s.study_date === selectedDate)
  const latest = sessions.find((s) => s.study_date === today)
  const { lesson, words, missing } = getContent(session)
  const readOnly = today !== selectedDate
  const study = ['japanese', 'python', 'cpp'].includes(page)
  const title = {
    japanese: lesson ? 'IT日本語' : '日本語の単語',
    python: 'Python',
    cpp: 'C++',
    history: '学習履歴',
    practice: '自由練習',
    account: 'アカウント設定',
  }[page]
  const description = {
    history: '日付ごとに単語や問題を見直せます。',
    practice: 'ここでの練習は、今日の進み具合には反映されません。',
  }[page]

  function go(target, day) {
    if (target === 'dictionary') return openDictionary({ lang: page === 'cpp' ? 'cpp' : 'python' })
    setPage(target)
    setFromHistory(
      !!day && (page === 'history' || fromHistory) && ['japanese', 'python', 'cpp'].includes(target),
    )
    setSelectedDate(day || today)
    window.scrollTo(0, 0)
  }
  const dateRef = useRef(today)
  useEffect(() => {
    if (dateRef.current !== today) {
      dateRef.current = today
      go('home')
    }
  }, [today])
  function toggleWord(id) {
    const ids = session.completed_word_ids
    return update(selectedDate, {
      completed_word_ids: ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    })
  }
  async function pass(id) {
    const plan = session.programming
    if (readOnly || !plan?.[page]?.includes(id)) return false
    if (plan.done.includes(id)) return true
    return update(selectedDate, { programming: { ...plan, done: [...plan.done, id] } })
  }
  const pyCount = completed(session, 'python').length
const cppCount = completed(session, 'cpp').length

const next = readOnly
  ? 'python'
  : pyCount >= 3 || cppCount >= 3
    ? 'home'
    : cppCount > pyCount
      ? 'cpp'
      : 'python'
  return (
    <div className="shell">
      <header className="topbar">
        <button className="brand-home" onClick={() => go('home')} aria-label="ホームに戻る">
          <Brand />
        </button>
        <div className="header-actions">
          {guest && (
            <span className="guest-badge">
              ゲスト<span>{temporary ? ' · 一時利用' : ' · 端末に保存'}</span>
            </span>
          )}
          <Menu
            page={page}
            go={go}
            account={!guest}
            saving={saving}
            leave={() => exitApp().catch((e) => setExitError(e.message))}
          />
        </div>
      </header>
      <main>
        {page !== 'home' && (
          <div className="page-title">
            <button className="back" onClick={() => go(fromHistory ? 'history' : 'home')}>
              <ArrowLeft size={16} />
              {fromHistory ? '学習履歴に戻る' : 'ホームに戻る'}
            </button>
            <h1>{title}</h1>
            {study && (
              <p>
                {prettyDate(selectedDate)}
                {page === 'japanese' && lesson && ' · ' + lesson.title}
                {readOnly ? ' · 閲覧のみ' : page !== 'japanese' ? ' · 今日の 3 問' : ''}
              </p>
            )}
            {description && <p>{description}</p>}
          </div>
        )}
        {temporary && (
          <p className="banner" role="status">
            ブラウザの保存機能が無効です。この画面を閉じると進み具合が消えます。
          </p>
        )}
        {latest?.localOnly && (
          <p className="banner">プログラミングの記録は、このブラウザにのみ保存されます。</p>
        )}
        {(error || exitError) && (
          <div className="banner error" role="alert">
            {error || exitError}
            {error && !latest && (
              <button className="subtle-btn" onClick={load}>
                再試行
              </button>
            )}
          </div>
        )}
        {loading ? (
          <Loading />
        ) : (
          <>
            {page === 'home' && <Home session={latest} sessions={sessions} go={go} />}
            {page === 'history' && <History sessions={sessions} go={go} />}
            {page === 'account' && !guest && <Account email={email} />}
            {page === 'practice' && <Practice uid={uid} />}
            {study &&
              (missing ? (
                <p className="panel">この日の教材が見つかりません。学習記録は保持されています。</p>
              ) : page === 'japanese' ? (
                <Japanese
                  key={selectedDate}
                  words={words}
                  completed={session.completed_word_ids}
                  toggle={toggleWord}
                  saving={saving}
                  readOnly={readOnly}
                  nextTitle={
                    readOnly
                      ? 'この日の問題を見る'
                      : { python: 'Python に進む', cpp: 'C++ に進む', home: 'ホームに戻る' }[next]
                  }
                  onContinue={() => go(next, selectedDate)}
                />
              ) : (
                <DailyCode
                  key={page + selectedDate}
                  uid={uid}
                  lang={page}
                  session={session}
                  readOnly={readOnly}
                  saving={saving}
                  onPass={pass}
                  go={go}
                />
              ))}
          </>
        )}
      </main>
      <Contact />
    </div>
  )
}
