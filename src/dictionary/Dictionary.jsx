import { useMemo, useState } from 'react'
import {
  ArrowLeft,
  BookOpenText,
  Check,
  ChevronRight,
  ChevronDown,
  Code2,
  Copy,
  X,
  Search,
  Lightbulb,
  ListFilter,
  Footprints,
  PencilLine,
  Play,
  Braces,
  AlertCircle,
} from 'lucide-react'
import Mascot from '../components/Mascot'
import { Question } from '../pages/Programming'
import { bank, byId, kindName, languages } from '../course'
import { books, categories, label, lookup, program } from './catalog.js'
import { referencesFor } from './match.js'
import { dictionaryMascots } from './mascots.js'

function Artwork({ lang, id }) {
  const art = lang && dictionaryMascots[lang]
  const src = art?.[id] || art?.default || dictionaryMascots.index
  return (
    <div className="dl-art" aria-hidden="true">
      <Mascot src={src} showBubble={false} />
    </div>
  )
}

function Locale({ locale, changeLocale }) {
  return (
    <div className="dl-switch dl-locale" role="group" aria-label="解説の言語 / 讲解语言">
      {['ja', 'zh'].map((key) => (
        <button key={key} lang={key} aria-pressed={locale === key} onClick={() => changeLocale(key)}>
          {key === 'ja' ? '日本語' : '中文'}
        </button>
      ))}
    </div>
  )
}

function Index({ view, locale, show, t }) {
  const [lang, setLang] = useState(view.lang)
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('')
  const groups = [...new Set(Object.values(books[lang]).map((e) => e.group))]
  const hits = lookup(lang, query, group)
  const sections = query.trim() ? ['search'] : group ? [group] : groups
  const hint = t('関数・キーワードで検索', '搜索函数或关键词')
  function clear() {
    setGroup('')
    setQuery('')
  }
  return (
    <>
      <div className="dl-intro">
        <div>
          <span className="dl-kicker">
            <BookOpenText size={17} />
            Daily Learning
          </span>
          <h1 tabIndex={-1}>{t('文法辞典', '语法辞典')}</h1>
          <div
            className="dl-switch dl-lang"
            role="group"
            aria-label={t('プログラミング言語', '编程语言')}
          >
            {Object.entries(languages).map(([key, name]) => (
              <button
                key={key}
                aria-pressed={lang === key}
                onClick={() => {
                  setLang(key)
                  setGroup('')
                }}
              >
                {key === 'python' ? <Code2 size={17} /> : <Braces size={17} />}
                {name}
              </button>
            ))}
          </div>
        </div>
        <Artwork />
      </div>
      <div className="dl-tools">
        <div className="dl-search">
          <Search size={19} />
          <input
            type="search"
            aria-label={hint}
            value={query}
            placeholder={hint}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button aria-label={t('検索を消す', '清空搜索')} onClick={() => setQuery('')}>
              <X size={17} />
            </button>
          )}
        </div>
        <label className="dl-filter">
          <ListFilter size={17} />
          <select
            aria-label={t('分類', '分类')}
            value={group}
            onChange={(e) => setGroup(e.target.value)}
          >
            <option value="">{t('すべての分類', '全部分类')}</option>
            {groups.map((key) => (
              <option key={key} value={key}>
                {label(categories[key], locale)}
              </option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
      </div>
      <div className="dl-quick">
        <span aria-live="polite">
          {hits.length} {t('項目', '个词条')}
        </span>
        {query || group ? (
          <button onClick={clear}>{t('条件をクリア', '清除筛选')}</button>
        ) : (
          <>
            <button onClick={() => setGroup('combo')}>{label(categories.combo, locale)}</button>
            {(lang === 'python' ? ['max', 'split', 'map'] : ['max', 'vector', 'sort']).map((key) => (
              <button key={key} onClick={() => show({ kind: 'detail', id: key, lang })}>
                {books[lang][key].name}
              </button>
            ))}
          </>
        )}
      </div>
      {!hits.length && (
        <div className="dl-empty">
          <Search size={24} />
          <p>
            {t(
              '該当する項目がありません。別のキーワードや分類を試してください。',
              '没有找到匹配的词条，试试其他关键词或分类。',
            )}
          </p>
          <button onClick={clear}>{t('全項目を表示', '查看全部词条')}</button>
        </div>
      )}
      {hits.length > 0 &&
        sections.map((key) => (
          <section className="dl-section" key={key}>
            <h2>{key === 'search' ? t('検索結果', '搜索结果') : label(categories[key], locale)}</h2>
            <div className="dl-entries">
              {hits
                .filter((e) => key === 'search' || e.group === key)
                .map((e) => (
                  <button key={e.id} onClick={() => show({ kind: 'detail', lang, id: e.id })}>
                    <span>
                      <code>{e.name}</code>
                      <small>{label(e.title, locale)}</small>
                    </span>
                    <ChevronRight size={17} />
                  </button>
                ))}
            </div>
          </section>
        ))}
    </>
  )
}

function Example({ entry, t }) {
  const [copy, setCopy] = useState('')
  const full = program(entry)
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(full)
      setCopy('ok')
    } catch {
      setCopy('manual')
    }
    setTimeout(() => setCopy(''), 3000)
  }
  return (
    <section className="dl-part">
      <div className="dl-between">
        <h2>
          <Play size={17} />
          {t('使用例', '常见例子')}
        </h2>
        <button className="dl-copy" onClick={copyCode}>
          {copy === 'ok' ? <Check size={15} /> : <Copy size={15} />}
          {copy === 'ok'
            ? t('コピーしました', '已复制')
            : entry.headers
              ? t('全体をコピー', '复制完整代码')
              : t('コピー', '复制代码')}
        </button>
      </div>
      {copy === 'manual' && (
        <small role="status">{t('コードを選択してコピーしてください。', '请选中代码手动复制。')}</small>
      )}
      <div className="dl-run">
        <pre>
          <code>{entry.example}</code>
        </pre>
        <div className="dl-io">
          {entry.input && (
            <div>
              <b>{t('入力', '输入')}</b>
              <pre>{entry.input}</pre>
            </div>
          )}
          <div>
            <b>{t('出力', '输出')}</b>
            <pre>{entry.output}</pre>
          </div>
        </div>
      </div>
      {entry.headers && (
        <details className="dl-full">
          <summary>{t('ヘッダーと main を含む全コード', '展开含头文件和 main 的完整程序')}</summary>
          <pre>
            <code>{full}</code>
          </pre>
        </details>
      )}
    </section>
  )
}

function LinkedExercises({ lang, id, t, show }) {
  const [limit, setLimit] = useState(3)
  const linked = useMemo(() => bank[lang].filter((p) => referencesFor(p).includes(id)), [lang, id])
  if (!linked.length) return null
  return (
    <section className="dl-part">
      <h2>
        <PencilLine size={18} />
        {t('関連練習', '相关练习')}
        <small>{linked.length}</small>
      </h2>
      <div className="dl-exercises">
        {linked.slice(0, limit).map((p) => (
          <button key={p.id} lang="ja" onClick={() => show({ kind: 'practice', lang, id: p.id })}>
            <b>#{p.no}</b>
            <span>{p.title}</span>
            <small>{kindName[p.kind]}</small>
            <ChevronRight size={16} />
          </button>
        ))}
      </div>
      {limit < linked.length && (
        <button className="dl-more" onClick={() => setLimit(limit + 8)}>
          {t('もっと見る', '查看更多')}
          <ChevronDown size={16} />
        </button>
      )}
    </section>
  )
}

function Entry({ view, locale, show, t }) {
  const { lang, id } = view
  const e = books[lang][id]
  return (
    <>
      <div className="dl-intro dl-entry">
        <div>
          <span className="dl-kicker">
            {languages[lang]}　/　{label(categories[e.group], locale)}
          </span>
          <h1 tabIndex={-1}>
            <code>{e.name}</code>
          </h1>
          <b>{label(e.title, locale)}</b>
        </div>
        <Artwork lang={lang} id={id} />
      </div>
      <article className="dl-paper">
        <section className="dl-part">
          <h2>
            <Code2 size={20} />
            {t('基本の書き方', '常见写法')}
          </h2>
          <p>{label(e.summary, locale)}</p>
          <pre className="dl-syntax">
            <code>{e.syntax}</code>
          </pre>
        </section>
        <Example entry={e} t={t} />
        {e.steps && (
          <section className="dl-part">
            <h2>
              <Footprints size={18} />
              {t('順番に読んでみよう', '一步一步看')}
            </h2>
            <ol className="dl-steps">
              {e.steps.map((step, i) => (
                <li key={i}>
                  <code>{step.code}</code>
                  <p>{label(step, locale)}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
        <section className="dl-part">
          <h2>
            <Lightbulb size={19} />
            {t('よくある間違い', '常见错误')}
          </h2>
          <div className="dl-fix">
            <div>
              <b>
                <AlertCircle size={15} />
                {t('間違えやすい例', '易错写法')}
              </b>
              <pre>{e.wrong}</pre>
            </div>
            <div>
              <b>
                <Check size={16} />
                {t('直し方', '推荐改法')}
              </b>
              <pre>{e.correct}</pre>
            </div>
          </div>
          <p>{label(e.tip, locale)}</p>
        </section>
        <section className="dl-part">
          <h2>
            <BookOpenText size={18} />
            {t('関連する文法', '相关语法')}
          </h2>
          <div className="dl-tags">
            {e.related.map((key) => (
              <button key={key} onClick={() => show({ kind: 'detail', lang, id: key })}>
                {books[lang][key].name}
              </button>
            ))}
          </div>
        </section>
        <LinkedExercises {...{ lang, id, t, show }} />
      </article>
    </>
  )
}

export default function Dictionary(props) {
  const { view, uid, locale, changeLocale, show, back, from, previous, hidden } = props
  const t = (ja, zh) => (locale === 'zh' ? zh : ja)
  const origin = ['python', 'cpp', 'practice'].includes(from)
    ? t('問題に戻る', '返回原题')
    : from === 'home'
      ? t('ホームに戻る', '返回首页')
      : t('元の画面に戻る', '返回原页面')
  const backText = !previous
    ? origin
    : previous.kind === 'list'
      ? t('一覧に戻る', '返回列表')
      : previous.kind === 'practice'
        ? t('練習に戻る', '返回练习')
        : t('前の項目へ', '返回上个词条')
  return (
    <main hidden={hidden} lang={locale} className="dl-book">
      <header className="dl-top">
        <button onClick={() => back()}>
          <ArrowLeft size={17} />
          {backText}
        </button>
        {previous && (
          <button className="dl-exit" onClick={() => back(0)}>
            {origin}
          </button>
        )}
        <Locale {...{ locale, changeLocale }} />
      </header>
      {view.kind !== 'list' && previous?.kind !== 'list' && (
        <button className="dl-browse" onClick={() => show({ kind: 'list', lang: view.lang })}>
          <Search size={16} />
          {t('文法辞典で検索', '搜索语法辞典')}
        </button>
      )}
      {view.kind === 'list' ? (
        <Index {...{ view, locale, show, t }} />
      ) : view.kind === 'detail' ? (
        <Entry {...{ view, locale, show, t }} />
      ) : (
        <section className="study-column dl-practice">
          <h1 tabIndex={-1}>{t('関連練習', '相关练习')}</h1>
          <p>{t('今日の進み具合には反映されません。', '这里的练习不计入每日进度。')}</p>
          <div lang="ja">
            <Question uid={uid + ':dictionary'} problem={byId.get(view.id)} />
          </div>
        </section>
      )}
    </main>
  )
}
