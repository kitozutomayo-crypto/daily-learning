import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BookOpenText } from 'lucide-react'
import { books } from './catalog.js'
import { referencesFor } from './match.js'
import './dictionary.css'

const OpenBook = createContext(null)
export const useDictionary = () => useContext(OpenBook)
const localeKey = 'daily-learning-dictionary-locale'
function savedLocale() {
  try {
    return localStorage.getItem(localeKey) === 'zh' ? 'zh' : 'ja'
  } catch {
    return 'ja'
  }
}

// Keep the study page and any practice editor mounted while a reference is open.
// Only the position in the in-memory stack goes into browser history.
export function DictionaryHost({ children, screen: Screen, uid, from, start }) {
  const [locale, setLocale] = useState(savedLocale)
  const [depth, setDepth] = useState(0)
  const views = useRef([])
  const positions = useRef([])
  const root = useRef(null)
  const first = useRef(start)
  const session = useRef(null)
  const mode = useRef('browser')
  const scroll = useRef(null)
  function changeLocale(next) {
    setLocale(next)
    try {
      localStorage.setItem(localeKey, next)
    } catch {
      /* Session only. */
    }
  }
  function show(view = {}) {
    if (!depth) {
      session.current = Date.now()
      scroll.current = history.scrollRestoration
      history.scrollRestoration = 'manual'
    }
    positions.current[depth] = { y: window.scrollY, focus: document.activeElement }
    positions.current.length = depth + 1
    views.current.length = depth
    views.current.push({ kind: 'list', lang: 'python', ...view })
    if (mode.current === 'browser') {
      try {
        history.pushState({ dlReference: session.current, depth: depth + 1 }, '')
      } catch {
        mode.current = 'memory'
      }
    }
    setDepth(depth + 1)
  }
  function back(to = depth - 1) {
    if (mode.current === 'memory') setDepth(to)
    else history.go(to - depth)
  }
  useEffect(() => {
    function pop(e) {
      const n = e.state?.dlReference === session.current ? e.state.depth : 0
      if (n > views.current.length) return
      if (n) history.scrollRestoration = 'manual'
      setDepth(n)
    }
    window.addEventListener('popstate', pop)
    return () => {
      window.removeEventListener('popstate', pop)
      if (scroll.current != null) history.scrollRestoration = scroll.current
    }
  }, [])
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      show()
      return
    }
    if (!session.current) return
    const pos = positions.current[depth]
    const target = pos?.focus?.isConnected
      ? pos.focus
      : root.current?.querySelector('main:not([hidden]) h1')
    target?.focus({ preventScroll: true })
    window.scrollTo({ top: pos?.y || 0, behavior: 'instant' })
    if (!depth && scroll.current != null) history.scrollRestoration = scroll.current
  }, [depth])
  return (
    <OpenBook.Provider value={show}>
      <div hidden={depth > 0}>{children}</div>
      <div ref={root}>
        {views.current.slice(0, depth).map((view, i) => (
          <Screen
            key={i}
            {...{ view, uid, locale, changeLocale, show, back, from }}
            previous={views.current[i - 1]}
            hidden={i + 1 !== depth}
          />
        ))}
      </div>
    </OpenBook.Provider>
  )
}

export function GrammarLinks({ problem }) {
  const show = useDictionary()
  const lang = problem.language
  const ids = referencesFor(problem)
  if (!show || !ids.length) return null
  return (
    <section className="dl-refs">
      <h3>
        <BookOpenText size={17} />
        {problem.kind === 'write' ? 'この解答で使われる文法' : 'このコードの文法'}
      </h3>
      <div className="dl-tags">
        {ids.map((id) => (
          <button key={id} onClick={() => show({ kind: 'detail', lang, id })}>
            {books[lang][id].name}
          </button>
        ))}
      </div>
    </section>
  )
}
