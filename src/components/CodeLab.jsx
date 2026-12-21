import { useEffect, useId, useRef, useState } from 'react'
import {
  EditorView,
  keymap,
  lineNumbers,
  highlightActiveLine,
  highlightActiveLineGutter,
} from '@codemirror/view'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { EditorState } from '@codemirror/state'
import {
  defaultKeymap,
  history,
  historyKeymap,
  indentWithTab,
  indentMore,
  indentLess,
  undo,
} from '@codemirror/commands'
import {
  indentUnit,
  bracketMatching,
  syntaxHighlighting,
  defaultHighlightStyle,
} from '@codemirror/language'
import { cpp } from '@codemirror/lang-cpp'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import {
  Play,
  CheckCheck,
  LoaderCircle,
  Undo2,
  IndentIncrease,
  IndentDecrease,
  RotateCcw,
  Check,
  X,
} from 'lucide-react'
import { runCode } from '../runner/run'
import { passedCase, languages } from '../course'

function starter(p) {
  if (p.kind === 'read') return p.code + (p.probe ? '\n' + p.probe : '')
  const first = p.no === '001'
  if (p.language === 'python')
    return (
      (first ? 'values = input().split()\na, b = map(int, values)\n' : '') +
      '# ここにコードを書いてください\n'
    )
  return (
    p.solution
      .split('\n')
      .filter((s) => s.startsWith('#include'))
      .join('\n') +
    '\nusing namespace std;\n\nint main() {\n' +
    (first ? '  long long a, b;\n  cin >> a >> b;\n' : '') +
    '  // ここにコードを書いてください\n  \n  return 0;\n}'
  )
}
function readDraft(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback
  } catch {
    return fallback
  }
}
function Result({ info }) {
  if (info.error)
    return (
      <div className="report fail">
        <b>実行できませんでした</b>
        <pre>{info.error}</pre>
      </div>
    )
  if (!info.grade) {
    const { output, error, stderr } = info.rows[0]
    return (
      <div className={'report' + (error ? ' fail' : '')}>
        <b>{error ? '実行エラー' : '標準出力'}</b>
        {(output || !error) && <pre>{output || '（出力なし）'}</pre>}
        {(error || stderr) && <pre className="trace">{error || stderr}</pre>}
        {!error && info.sample !== null && (
          <p>
            {info.sample
              ? '出力例と一致しました。3 件のテストで採点できます。'
              : '出力例と異なります。計算と表示形式を確認してください。'}
          </p>
        )}
      </div>
    )
  }
  const count = info.rows.filter((row) => row.ok).length
  return (
    <div className={'report ' + (count === info.rows.length ? 'pass' : 'fail')}>
      <b>
        {count === info.rows.length ? 'すべて正解！' : 'もう一度確認しよう'}　{count} /{' '}
        {info.rows.length} 件通過
      </b>
      {info.rows.map(({ ok, output, error, stderr, input, expected }, i) => (
        <details key={i} open={!ok}>
          <summary>
            {ok ? <Check size={16} /> : <X size={16} />}
            <span>テスト {i + 1}</span>
            {ok ? '正解' : error ? '実行エラー' : '出力が違います'}
          </summary>
          <div className="compare">
            <div>
              入力<pre>{input || '（なし）'}</pre>
            </div>
            <div>
              期待する出力<pre>{expected || '（なし）'}</pre>
            </div>
            <div>
              あなたの出力<pre>{output || '（なし）'}</pre>
            </div>
          </div>
          {(error || stderr) && <pre className="trace">{error || stderr}</pre>}
        </details>
      ))}
      {info.unsaved && <p>結果を保存できませんでした。もう一度採点してください。</p>}
    </div>
  )
}
export default function CodeLab({ problem: p, uid, onPass, saving, done }) {
  const stdinId = useId()
  const write = p.kind === 'write'
  const draftKey = 'daily-learning-code-v2:' + uid + ':' + p.id
  const host = useRef(null),
    editor = useRef(null),
    active = useRef(null)
  const results = useRef(null)
  const [input, setInput] = useState(p.cases?.[0].input || '')
  const [stage, setStage] = useState('')
  const [report, setReport] = useState(null)
  const [local, setLocal] = useState(true)
  const [reset, setReset] = useState(false)
  const sample = starter(p)
  const symbols =
    p.language === 'python'
      ? ['()', '[]', '""', ':', '=', '+', '_', ',']
      : ['()', '{}', '[]', '""', ';', '<<', '>>', '=']
  useEffect(() => {
    if (report) results.current?.scrollIntoView({ block: 'nearest' })
  }, [report])
  useEffect(() => {
    const view = new EditorView({
      parent: host.current,
      doc: readDraft(draftKey, sample),
      extensions: [
        lineNumbers(),
        highlightActiveLine(),
        highlightActiveLineGutter(),
        history(),
        bracketMatching(),
        EditorState.tabSize.of(p.language === 'cpp' ? 2 : 4),
        indentUnit.of(p.language === 'cpp' ? '  ' : '    '),
        closeBrackets(),
        keymap.of([...closeBracketsKeymap, indentWithTab, ...defaultKeymap, ...historyKeymap]),
        p.language === 'cpp' ? cpp() : python(),
        EditorView.lineWrapping,
        oneDark,
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),
        EditorView.contentAttributes.of({
          'aria-label': languages[p.language] + ' コード',
          autocorrect: 'off',
          autocapitalize: 'off',
          spellcheck: 'false',
        }),
        EditorView.updateListener.of((update) => {
          if (!update.docChanged) return
          setReport(null)
          setReset(false)
          try {
            localStorage.setItem(draftKey, update.state.doc.toString())
            setLocal(true)
          } catch {
            setLocal(false)
          }
        }),
      ],
    })
    editor.current = view
    try {
      localStorage.getItem(draftKey)
    } catch {
      setLocal(false)
    }
    return () => {
      active.current?.abort()
      active.current = null
      view.destroy()
    }
  }, [draftKey, sample, p.language])
  function act(command) {
    command(editor.current)
    editor.current.focus()
  }
  function insert(symbol) {
    const view = editor.current
    const { from, to } = view.state.selection.main
    const pair = ['()', '[]', '{}', '""'].includes(symbol)
    const text = pair ? symbol[0] + view.state.sliceDoc(from, to) + symbol[1] : symbol
    view.dispatch({
      changes: { from, to, insert: text },
      selection: { anchor: from + text.length - (pair ? 1 : 0) },
      scrollIntoView: true,
    })
    view.focus()
  }
  function restore() {
    const view = editor.current
    view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: sample } })
    setReset(false)
    view.focus()
  }
  async function run(grade) {
    if (active.current || saving) return
    const controller = new AbortController()
    active.current = controller
    setReport(null)
    setReset(false)
    const code = editor.current.state.doc.toString()
    const inputs = grade ? p.cases.map((c) => c.input) : [input]
    try {
      const result = await runCode(p.language, code, inputs, controller.signal, setStage)
      if (!active.current || controller.signal.aborted) return
      if (code !== editor.current.state.doc.toString()) {
        setReport({ error: '実行中にコードが変更されました。もう一度実行してください。' })
        return
      }
      const rows = result.map((row, i) =>
        grade
          ? {
              ...row,
              ok: passedCase(row, p.cases[i].output),
              input: inputs[i],
              expected: p.cases[i].output,
            }
          : row,
      )
      const unsaved = grade && rows.every((row) => row.ok) && !done && onPass && !(await onPass(p.id))
      const isSample = write && !grade && input === p.cases[0].input
      if (active.current)
        setReport({
          grade,
          rows,
          unsaved,
          sample: isSample ? passedCase(rows[0], p.cases[0].output) : null,
        })
    } catch (e) {
      if (active.current)
        setReport({ error: controller.signal.aborted ? '実行を中止しました。' : e.message })
    } finally {
      active.current = null
      setStage('')
    }
  }
  return (
    <section className="lab">
      <div className="lab-head">
        <strong>{p.language === 'cpp' ? 'コードを書く｜main.cpp' : 'コードを書く｜main.py'}</strong>
        <div>
          {[
            [indentLess, IndentDecrease, 'インデントを減らす'],
            [indentMore, IndentIncrease, 'インデントを増やす'],
            [undo, Undo2, '元に戻す'],
          ].map(([cmd, Icon, title]) => (
            <button key={title} title={title} aria-label={title} onClick={() => act(cmd)}>
              <Icon size={17} />
            </button>
          ))}
          <button
            title="初期コードに戻す"
            aria-label="初期コードに戻す"
            onClick={() => setReset(!reset)}
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
      {reset && (
        <div className="reset">
          初期コードに戻しますか？ <button onClick={restore}>戻す</button>
          <button onClick={() => setReset(false)}>キャンセル</button>
        </div>
      )}
      <div
        ref={host}
        className="editor"
        onKeyDownCapture={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault()
            e.stopPropagation()
            run(write && e.shiftKey)
          }
        }}
      />
      <div className="symbols" role="group" aria-label="記号を挿入">
        {symbols.map((char) => (
          <button key={char} onMouseDown={(e) => e.preventDefault()} onClick={() => insert(char)}>
            {char}
          </button>
        ))}
      </div>
      <div className="stdin">
        <label htmlFor={stdinId}>標準入力</label>
        {write && (
          <button
            onClick={() => {
              setInput(p.cases[0].input)
              setReport(null)
            }}
            disabled={!!stage}
          >
            入力例に戻す
          </button>
        )}
      </div>
      <p style={{ fontSize: '0.85rem', color: '#85736a', margin: '0 0 8px' }}>
  プログラムが読み込むデータです。自由に変更できます。
</p>
      <textarea
        id={stdinId}
        value={input}
        disabled={!!stage}
        placeholder="入力がない場合は空欄のまま実行"
        rows={Math.min(5, Math.max(2, input.split('\n').length))}
        onChange={(e) => {
          setInput(e.target.value)
          setReport(null)
        }}
        spellCheck={false}
        autoCapitalize="off"
      />
      <div className="run-actions">
        <button
          title="Ctrl + Enter"
          className="run"
          disabled={!!stage || saving}
          onClick={() => run(false)}
        >
          <Play size={16} />
          実行する
        </button>
        {write && (
          <button
            title="Ctrl + Shift + Enter"
            className="primary grade"
            disabled={!!stage || saving}
            onClick={() => run(true)}
          >
            <CheckCheck size={19} />
            採点する
          </button>
        )}
      </div>
      <div ref={results} role="status" aria-live="polite">
        {stage ? (
          <div className="running">
            <LoaderCircle className="spin" size={16} />
            {stage}
            <button onClick={() => active.current?.abort()}>中止</button>
          </div>
        ) : (
          report && <Result info={report} />
        )}
      </div>
      <p className="study-note">
        {write ? '採点では上の入力を使わず、3 つのテストで出力を確認します。 ' : ''}
        {local ? 'コードはこのブラウザに自動保存されます。' : 'コードは保存されません。'}
      </p>
    </section>
  )
}
