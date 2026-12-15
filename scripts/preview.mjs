// Build a shareable guest-only file without reading credentials or bundling the client.
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'

const result = await build({
  configFile: false,
  envFile: false,
  plugins: [
    react(),
    {
      name: 'local-guest',
      enforce: 'pre',
      load(id) {
        if (resolve(id) === resolve('src/supabase.js')) {
          return 'export const supabase = null; export const configured = false;'
        }
      },
    },
  ],
  build: {
    write: false,
    modulePreload: false,
    rollupOptions: { output: { inlineDynamicImports: true } },
  },
})
const js = result.output.find((x) => x.type === 'chunk' && x.isEntry).code
const css = result.output.find((x) => x.fileName.endsWith('.css')).source
let html = (await readFile('index.html', 'utf8'))
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace(
    '<script type="module" src="/src/main.jsx"></script>',
    () => '<script type="module">' + js.replaceAll('</script', '<\\/script') + '</script>',
  )
for (const image of [
  '/mascots/pink-idle-compatible.png',
  '/mascots/pink-loop.png',
  '/mascots/pink-dash.png',
  '/mascots/pink-flat.png',
]) {
  const bytes = await readFile('public' + image)
  html = html.replaceAll(image, 'data:image/png;base64,' + bytes.toString('base64'))
}
// Inert data blocks keep each runtime offline. Only the chosen language is decoded.
const blocks = []
for (const file of await readdir('public/engines')) {
  const bytes = await readFile('public/engines/' + file)
  blocks.push(
    '<script type="application/octet-stream" id="engine-' +
      file +
      '">' +
      bytes.toString('base64') +
      '</script>',
  )
}
const notices = await readFile('public/THIRD_PARTY.txt', 'utf8')
blocks.push(
  '<script type="text/plain" id="notices">' + notices.replaceAll('</script', '< /script') + '</script>',
)
html = html.replace('</body>', () => blocks.join('\n') + '</body>')
await mkdir('dist', { recursive: true })
await writeFile('dist/DailyLearning-Preview.html', html)
console.log('Created dist/DailyLearning-Preview.html')
