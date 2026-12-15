import evaluator from './evaluate.py'
import { WASI, File, OpenFile, ConsoleStdout } from '@bjorn3/browser_wasi_shim'
const decoder = new TextDecoder()
const encoder = new TextEncoder()
const limit = 16000
const scriptURL = (data) => URL.createObjectURL(new Blob([data], { type: 'text/javascript' }))
const report = self.postMessage.bind(self)

async function initialize(files) {
  const assets = new Map()
  for (const [name, compressed] of Object.entries(files)) {
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))
    assets.set(name, await new Response(stream).arrayBuffer())
  }
  // Only bundled files are available. The hosting frame also forbids remote connections via CSP.
  self.fetch = async (url) => {
    const path = String(url).split('/').pop()
    if (!assets.has(path)) throw new Error('利用できないファイルです ' + path)
    return new Response(assets.get(path), {
      headers: {
        'content-type': path.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream',
      },
    })
  }
  return assets
}
async function python(assets, code, inputs) {
  importScripts(scriptURL(assets.get('pyodide.js')), scriptURL(assets.get('pyodide.asm.js')))
  const py = await loadPyodide({ indexURL: 'https://engine.invalid/' })
  py.runPython(evaluator)
  const run = py.globals.get('_run')
  report({ stage: 'run' })
  return inputs.map((input) => JSON.parse(run(code, input)))
}
async function cpp(assets, code, inputs) {
  const { runClang } = await import(scriptURL(assets.get('bundle.js')))
  report({ stage: 'compile' })
  let log = ''
  let compiled
  const headers = [
    'iostream',
    'vector',
    'map',
    'set',
    'algorithm',
    'string',
    'iomanip',
    'numeric',
    'sstream',
    'cmath',
    'queue',
    'stack',
    'tuple',
    'utility',
    'array',
    'unordered_map',
    'unordered_set',
    'limits',
    'cctype',
    'functional',
    'deque',
  ]
  const compat = headers.map((h) => '#include <' + h + '>').join('\n')
  try {
    const result = await runClang(
      ['clang++', '-std=c++17', '-fno-exceptions', '-O0', '-I.', 'main.cpp', '-o', 'out.wasm'],
      { 'main.cpp': code, bits: { 'stdc++.h': compat } },
      {
        fetchProgress: () => {},
        stdout: null,
        stderr: (chunk) => {
          if (chunk && log.length < 5000) log += decoder.decode(chunk)
        },
      },
    )
    compiled = await WebAssembly.compile(result['out.wasm'])
  } catch (e) {
    throw new Error((log || String(e)).slice(0, 5000))
  }
  report({ stage: 'run' })
  const results = []
  for (const input of inputs) {
    const stdin = new OpenFile(new File(encoder.encode(input)))
    const out = [],
      err = []
    let size = 0
    const fd = (dest) =>
      new ConsoleStdout((chunk) => {
        if ((size += chunk.byteLength) > limit) throw new Error('出力が長すぎます。')
        dest.push(chunk.slice())
      })
    const wasi = new WASI(['main'], [], [stdin, fd(out), fd(err)])
    let error = ''
    try {
      const instance = await WebAssembly.instantiate(compiled, {
        wasi_snapshot_preview1: wasi.wasiImport,
      })
      const exit = wasi.start(instance)
      if (exit !== 0) error = '終了コード ' + exit
    } catch (e) {
      error = String(e)
    }
    results.push({ output: await new Blob(out).text(), error, stderr: await new Blob(err).text() })
  }
  return results
}
self.onmessage = async ({ data: { language, files, code, inputs } }) => {
  try {
    const assets = await initialize(files)
    const rows = await (language === 'cpp' ? cpp : python)(assets, code, inputs)
    report({ rows })
  } catch (e) {
    report({ error: String(e.message || e).slice(0, 5000) })
  }
}
