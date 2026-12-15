import { ChevronRight } from 'lucide-react'
import { guestStorageAvailable } from '../study'
import Brand from '../components/Brand'
import Menu from '../components/Menu'
import { Contact } from '../components/Contact'
import Mascot from '../components/Mascot'

// Login only handles presentation. Auth operations and state remain in App.jsx.
export default function Login({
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
}) {
  function switchMode() {
    setMode(mode === 'login' ? 'register' : 'login')
    setError('')
    setNotice('')
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div className={configured ? 'shell auth-shell' : 'shell auth-shell local-only'}>
      <div className="auth-brand">
        <Brand />
        <Menu page="login" go={enterGuest} />
      </div>
      <main className="auth-stage">
        <div className="auth-decor auth-decor-left" aria-hidden="true">
          <Mascot src="/mascots/pink-loop.png" showBubble={false} />
        </div>
        <div className="auth-decor auth-decor-right" aria-hidden="true">
          <Mascot src="/mascots/pink-dash.png" showBubble={false} />
        </div>
        <div className="auth-decor auth-decor-third" aria-hidden="true">
          <Mascot src="/mascots/pink-flat.png" showBubble={false} />
        </div>
        <div className="panel login auth-card">
          <span className="eyebrow">留学生のための IT 基礎</span>
          <h1>{mode === 'register' ? 'アカウントを作成' : 'IT日本語とプログラミング'}</h1>
          <p>
            {mode === 'register'
              ? '登録すると、複数の端末で学習記録を共有できます。'
              : '毎日、IT日本語を 10 語。Python と C++ は 3 問ずつ。ここでコードを書いて、動かしてみよう。'}
          </p>
          {configured && (
            <>
              <form onSubmit={submitAuth}>
                {mode === 'register' && (
                  <>
                    <label htmlFor="nickname">ニックネーム（任意）</label>
                    <input
                      id="nickname"
                      autoComplete="nickname"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      placeholder="ニックネーム"
                      maxLength={40}
                    />
                  </>
                )}
                <label htmlFor="email">メールアドレス</label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <label htmlFor="password">パスワード</label>
                <input
                  id="password"
                  type="password"
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  placeholder="6文字以上"
                />
                {mode === 'register' && (
                  <>
                    <label htmlFor="confirm-password">パスワード（確認）</label>
                    <input
                      id="confirm-password"
                      type="password"
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      minLength={6}
                    />
                  </>
                )}
                <button className="primary" type="submit" disabled={authBusy}>
                  {authBusy ? '処理中…' : mode === 'register' ? '新規登録' : 'ログイン'}{' '}
                  <ChevronRight size={17} />
                </button>
              </form>
              <button className="text-button" type="button" onClick={switchMode}>
                {mode === 'login' ? 'アカウントをお持ちでない方はこちら' : 'ログインに戻る'}
              </button>
              <div className="auth-divider">または</div>
            </>
          )}
          <button className="guest-button" type="button" onClick={enterGuest}>
            ゲストとして試す <ChevronRight size={18} />
          </button>
          <p className="auth-note">
            {guestStorageAvailable()
              ? 'ゲストの学習記録はこのブラウザにのみ保存されます。'
              : 'このブラウザでは学習記録は一時的にしか保存できません。'}
          </p>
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
      </main>
      <Contact login />
    </div>
  )
}
