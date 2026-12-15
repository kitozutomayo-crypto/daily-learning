// Generate same-origin, lazy runtime assets. Nothing in this script uses API keys.
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises'
import { gzipSync } from 'node:zlib'
import { build } from 'esbuild'

const dir = 'public/engines'
await mkdir(dir, { recursive: true })
const python = [
  'pyodide.js',
  'pyodide.asm.js',
  'pyodide.asm.wasm',
  'python_stdlib.zip',
  'pyodide-lock.json',
]
const cpp = [
  'bundle.js',
  'llvm.core.wasm',
  'llvm.core2.wasm',
  'llvm.core3.wasm',
  'llvm.core4.wasm',
  'llvm-resources.tar',
]
for (const [base, names] of [
  ['pyodide', python],
  ['@yowasp/clang/gen', cpp],
]) {
  for (const name of names) {
    const src = 'node_modules/' + base + '/' + name
    const dest = dir + '/' + name + '.bin'
    const prev = await stat(dest).catch(() => null)
    if (prev?.mtimeMs >= (await stat(src)).mtimeMs) continue
    let data = await readFile(src)
    if (name === 'bundle.js') {
      // Relative URLs cannot be resolved against a blob: URL. Requests are served by the worker's in-memory loader.
      data = Buffer.from(data.toString().replaceAll('import.meta.url', '"https://engine.invalid/"'))
    }
    await writeFile(dest, gzipSync(data, { level: 5 }))
  }
}
await build({
  entryPoints: ['src/runner/worker.js'],
  loader: { '.py': 'text' },
  bundle: true,
  format: 'iife',
  target: 'es2020',
  outfile: dir + '/worker.js',
  minify: true,
})
await writeFile('src/runner/assets.json', JSON.stringify({ python, cpp }, null, 2) + '\n')
