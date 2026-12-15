import { useRef, useState } from 'react'
import { Mail, MessageSquare, X, Copy, ExternalLink } from 'lucide-react'
export const address = 'kitozutomayo@gmail.com'
export function Contact({ login = false }) {
  const dialog = useRef(null)
  const [category, setCategory] = useState('感想')
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')
  const link =
    'mailto:' +
    address +
    '?subject=' +
    encodeURIComponent('[Daily Learning] ' + category) +
    '&body=' +
    encodeURIComponent(message.trim())
  async function copy() {
    try {
      await navigator.clipboard.writeText(message.trim())
      setNotice('本文をコピーしました。')
    } catch {
      dialog.current.querySelector('textarea').select()
      setNotice('本文を選択しました。コピーしてメールに貼り付けてください。')
    }
  }
  return (
    <footer className={'contact' + (login ? ' auth-contact' : '')}>
      <button className="feedback-link" onClick={() => dialog.current.showModal()}>
        <MessageSquare size={17} />
        ご意見・ご要望
      </button>
      <a href={'mailto:' + address}>
        <Mail size={16} />
        {address}
      </a>
      {!login && <small className="update-note">毎日 0 時に更新（日本時間）</small>}
      <dialog
        ref={dialog}
        className="feedback panel"
        id="feedback"
        aria-labelledby="feedback-heading"
        onClick={(e) => {
          if (
            e.target === dialog.current &&
            (e.clientX < dialog.current.getBoundingClientRect().left ||
              e.clientX > dialog.current.getBoundingClientRect().right)
          )
            dialog.current.close()
        }}
      >
        <div className="row-title">
          <h2 id="feedback-heading">ご意見・お問い合わせ</h2>
          <button aria-label="閉じる" onClick={() => dialog.current.close()}>
            <X size={20} />
          </button>
        </div>
        <p>気づいたことや、追加してほしい問題を教えてください。</p>
        <label>
          種類
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {['感想', '問題の誤り', '機能の提案', '不具合', 'その他'].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
        <label>
          メッセージ
          <textarea
            maxLength={500}
            value={message}
            placeholder="例　C++ の入力方法をもう少し詳しく知りたいです。"
            onChange={(e) => {
              setMessage(e.target.value)
              setNotice('')
            }}
          />
        </label>
        <div className="counter">{message.length} / 500</div>
        <p>
          宛先　<a href={'mailto:' + address}>{address}</a>
        </p>
        <button
          className="primary"
          disabled={!message.trim()}
          onClick={() => {
            window.location.href = link
            setNotice('メールアプリで内容を確認して送信してください。')
          }}
        >
          <ExternalLink size={17} />
          メールアプリで開く
        </button>
        <button className="feedback-link" disabled={!message.trim()} onClick={copy}>
          <Copy size={15} />
          本文をコピー
        </button>
        <small role="status">{notice || 'この画面から自動送信されることはありません。'}</small>
      </dialog>
    </footer>
  )
}
