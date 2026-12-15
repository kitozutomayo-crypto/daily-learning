// Run inside the local development site in a modern browser.
// Importing this module alone does not run any examples or change study progress.
import { bank, normalizeOutput } from '../src/course.js'
import { runCode } from '../src/runner/run.js'

function combinedCpp(snippets) {
  const includes = new Set(
    snippets.flatMap((s) => s.split('\n').filter((line) => line.startsWith('#include'))),
  )
  const functions = snippets.map((s, i) => {
    if (!s.includes('int main()')) throw new Error('main() is missing in snippet ' + i)
    const body = s
      .substring(0, s.lastIndexOf('}'))
      .split('\n')
      .filter((line) => !line.startsWith('#include'))
      .join('\n')
    return 'namespace q' + i + ' {\n' + body + '\nreturn 0;}\n}\n'
  })
  const calls = snippets.map((_, i) => 'case ' + i + ': return q' + i + '::main();')
  return [
    ...includes,
    'using namespace std;',
    ...functions,
    'int main(){int n;cin>>n;cin.ignore();switch(n){',
    ...calls,
    '}return 1;}',
  ].join('\n')
}

export async function verify() {
  const failures = []
  let tested = 0
  for (const language of ['python', 'cpp']) {
    for (const kind of ['write', 'read']) {
      const questions = bank[language].filter((p) => p.kind === kind)
      const snippets = questions.map((p) => p.solution || p.code + (p.probe ? '\n' + p.probe : ''))
      // Select one of the bundled examples with the first line of stdin.
      // A combined C++ unit avoids starting a compiler for each of the 200 questions.
      const code =
        language === 'cpp'
          ? combinedCpp(snippets)
          : 'exec(' + JSON.stringify(snippets) + '[int(input())])'
      const tests = questions.flatMap((p, i) =>
        (p.cases || [{ input: '', output: p.output, error: p.error }]).map((row) => ({
          ...row,
          id: p.id,
          input: i + '\n' + row.input,
        })),
      )
      const results = await runCode(
        language,
        code,
        tests.map((t) => t.input),
        new AbortController().signal,
        () => {},
      )
      tests.forEach((t, i) => {
        const r = results[i]
        const ok = t.error
          ? r.error.includes(t.error)
          : !r.error && normalizeOutput(r.output) === normalizeOutput(t.output)
        if (!ok) failures.push({ test: t, result: r })
        tested++
      })
      console.log(language, kind, tests.length)
    }
  }
  return { tested, failures }
}
