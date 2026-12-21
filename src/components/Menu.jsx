import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  BookOpenText,
  Menu as Bars,
  X,
  Code2,
  Braces,
  Library,
  MessageSquare,
  History,
  House,
  Settings,
  ChevronRight,
  Type,
  LogOut,
} from 'lucide-react'
import Brand from './Brand'

const pages = [
  ['home', 'ホーム', House],
  ['japanese', 'IT日本語', BookOpen],
  ['python', 'Python', Code2],
  ['cpp', 'C++', Braces],
  ['practice', '自由練習', Library],
  ['dictionary', '文法辞典', BookOpenText],
  ['history', '学習履歴', History],
]
const fontKey = 'dl-font-v2'
function savedFont() {
  try {
    return ['standard', 'large', 'larger'].includes(localStorage.getItem(fontKey))
      ? localStorage.getItem(fontKey)
      : 'standard'
  } catch {
    return 'standard'
  }
}
export default function Menu({ page, go, account = false, leave, saving }) {
  const ref = useRef(null)
  const [size, setSize] = useState(savedFont)
  useEffect(() => {
    document.documentElement.dataset.font = size
    try {
      localStorage.setItem(fontKey, size)
    } catch {}
  }, [size])
  function open(target) {
    ref.current.close()
    if (target === 'feedback') document.getElementById('feedback').showModal()
    else if (target === 'exit') leave()
    else go(target)
  }
  const links = [...pages, ['feedback', 'ご意見・お問い合わせ', MessageSquare]]
  if (account) links.push(['account', 'アカウント設定', Settings])
  return (
    <>
      <button
        className="menu-btn"
        aria-label="メニュー"
        aria-haspopup="dialog"
        onClick={() => ref.current.showModal()}
      >
        <Bars size={19} />
        <span>メニュー</span>
      </button>
      <dialog
        className="drawer"
        ref={ref}
        aria-label="メニュー"
        onClick={(e) => {
          if (e.clientX < ref.current.getBoundingClientRect().left) ref.current.close()
        }}
      >
        <div className="row-title">
          <Brand />
          <button aria-label="閉じる" onClick={() => ref.current.close()}>
            <X size={20} />
          </button>
        </div>
        <nav>
          {links.map(([id, name, Icon]) => (
            <button key={id} aria-current={id === page ? 'page' : undefined} onClick={() => open(id)}>
              <Icon size={19} />
              {name}
              <ChevronRight size={16} />
            </button>
          ))}
        </nav>
        <div className="font-settings">
          <strong>
            <Type size={17} />
            文字サイズ
          </strong>
          <div className="mode-switch">
            {[
              ['standard', '標準'],
              ['large', '大'],
              ['larger', '特大'],
            ].map(([id, label]) => (
              <button key={id} aria-pressed={size === id} onClick={() => setSize(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        {leave && (
          <button className="menu-exit" disabled={saving} onClick={() => open('exit')}>
            <LogOut size={17} />
            {account ? 'ログアウト' : 'ゲストモードを終了'}
          </button>
        )}
        {!leave && <p className="study-note">学習メニューを選ぶとゲストとして始められます。</p>}
      </dialog>
    </>
  )
}
