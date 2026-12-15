import assets from './assets.json'

const base = '/engines/'
const embedded = (file) => document.getElementById('engine-' + file)
async function asset(file, signal) {
  const inline = embedded(file)
  if (inline) {
    const bytes = atob(inline.textContent)
    const out = new Uint8Array(bytes.length)
    for (let i = 0; i < bytes.length; i++) out[i] = bytes.charCodeAt(i)
    return out.buffer
  }
  const res = await fetch(base + file, { signal })
  if (!res.ok) throw new Error('実行環境を読み込めません。')
  return res.arrayBuffer()
}

// An opaque-origin frame creates a fresh worker per run. The worker never receives app data or expected answers.
const runner =
  '<!doctype html><meta http-equiv="Content-Security-Policy" content="default-src \u0027none\u0027; script-src blob: \u0027unsafe-inline\u0027 \u0027unsafe-eval\u0027; worker-src blob:; connect-src blob:"><script>onmessage=({source,data})=>{if(source!==parent)return;const w=new Worker(URL.createObjectURL(new Blob([data.worker],{type:"text/javascript"}))); w.onmessage=e=>parent.postMessage(e.data,"*");w.onerror=e=>parent.postMessage({error:e.message||"起動できませんでした。"},"*");w.postMessage(data.job,Object.values(data.job.files));};parent.postMessage({ready:true},"*")<\/script>'

export async function runCode(language, code, inputs, signal, status) {
  if (!code.trim()) throw new Error('コードを入力してください。')
  if (!window.DecompressionStream)
    throw new Error('新しいバージョンの Chrome または Edge でお試しください。')
  status('実行環境を準備中…')
  const names = assets[language]
  const worker = await asset('worker.js', signal)
  const files = {}
  for (const name of names) {
    signal.throwIfAborted()
    files[name] = await asset(name + '.bin', signal)
  }
  signal.throwIfAborted()
  return new Promise((resolve, reject) => {
    const frame = document.createElement('iframe')
    frame.hidden = true
    frame.setAttribute('sandbox', 'allow-scripts')
    let sent = false
    let timer = setTimeout(
      () => done(null, '準備に時間がかかりすぎています。もう一度お試しください。'),
      90000,
    )
    function done(rows, msg) {
      clearTimeout(timer)
      window.removeEventListener('message', handle)
      signal.removeEventListener('abort', cancel)
      frame.remove()
      if (msg) reject(new Error(msg))
      else resolve(rows)
    }
    function cancel() {
      done(null, '実行を中止しました。')
    }
    function handle(event) {
      if (event.source !== frame.contentWindow || !event.data) return
      const { ready, stage, error, rows } = event.data
      if (ready && !sent) {
        sent = true
        frame.contentWindow.postMessage({ worker, job: { files, language, code, inputs } }, '*', [
          worker,
          ...Object.values(files),
        ])
      } else if (stage === 'compile') status('C++ をコンパイル中…')
      else if (stage === 'run') {
        clearTimeout(timer)
        timer = setTimeout(
          () => done(null, '実行時間が 6 秒を超えました。ループの条件を確認してください。'),
          6000,
        )
        status('実行中…')
      } else if (error) done(null, String(error))
      else if (
        Array.isArray(rows) &&
        rows.length === inputs.length &&
        rows.every(
          (x) =>
            typeof x.output === 'string' && typeof x.error === 'string' && typeof x.stderr === 'string',
        )
      )
        done(rows)
    }
    signal.addEventListener('abort', cancel, { once: true })
    window.addEventListener('message', handle)
    frame.srcdoc = runner
    document.body.appendChild(frame)
  })
}
