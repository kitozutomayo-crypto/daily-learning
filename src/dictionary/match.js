// Match the displayed exercises, never the learner's draft. Comments, header
// names and strings do not count as calls or operators.
const pythonRules = {
  readlist: /\blist\s*\(\s*map\s*\(\s*int\s*,\s*input\s*\(\s*\)\.split\s*\(/,
  readpair: /\b\w+\s*,\s*\w+\s*=\s*map\s*\(\s*int\s*,\s*input\s*\(\s*\)\.split/,
  indices: /\brange\s*\(\s*len\s*\(/,
  sortkey: /\bsorted\s*\(.*?\bkey\s*=\s*lambda\b/,
  frequency: /\.get\([^)]*,\s*0\)\s*\+\s*1\b/,
  unpack: /\bprint\s*\(\s*\*/,
  generator: /\bsum\s*\(.*\bfor\b/,
  int: /\bint\s*\(|\bmap\s*\(\s*int\b/,
  dict: /\{|\bdict\s*\(/,
  list: /\blist\s*\(|(?:^|[=(,]|\bin)\s*\[/m,
  delete: /\bdel\b/,
  if: /(?:^|\n)\s*(?:if|elif)\b/,
  ternary: /\S\s+if\b.*\belse\b/,
  in: /\b(?:not\s+)?in\b/,
  logic: /\b(?:and|or|not|True|False)\b/,
  for: /\bfor\b/,
  while: /\bwhile\b/,
  break: /\b(?:continue|break)\b/,
  lambda: /\blambda\b/,
  function: /\b(?:def|return)\b/,
  slice: /\[[^\]\n]*:[^\]\n]*\]/,
  subscript: /(?:\w|\])\[\s*(?:-?\d|\w+(?:\s*[-+*/%]|\s*\]))(?![^\]\n]*:)/,
  total: /[+*-]=/,
  intersection: /&/,
  power: /\*\*/,
  mod: /%/,
  division: /\//,
  compare: /==|!=|[<>]/,
}
const cppRules = {
  readvec: /\bfor\s*\(\s*(?:int|auto)\s*&\s*\w+\s*:[^)]*\)\s*cin\s*>>/,
  frequency: /\w+\[[^\]]+\]\s*\+\+/,
  has: /\.count\s*\(/,
  strfind: /\.find\s*\(|\bnpos\b/,
  begin: /\.(?:begin|end)\s*\(/,
  reverse_it: /\.(?:rbegin|rend)\s*\(/,
  stream: /\bistringstream\b/,
  precision: /\b(?:fixed|setprecision)\b/,
  type: /\b(?:int|long|double|size_t)\b/,
  auto: /\b(?:auto|const)\b|\bint\s*&/,
  string: /\b(?:char|string)\b/,
  pair: /\bpair\s*<|\.(?:first|second)\b|\bauto\s*&?\s*\[\w/,
  vector: /\bvector\s*</,
  map: /\bmap\s*</,
  set: /\bset\s*</,
  cin: /\bcin\b/,
  cout: /\b(?:cout|endl)\b/,
  if: /\b(?:if|else)\b/,
  for: /\bfor\s*\([^;:)]*;/,
  rangefor: /\bfor\s*\([^;:)]*:(?!:)/,
  break: /\b(?:break|continue)\b/,
  subscript: /\w\[(?!\])/,
  lambda: /\[\s*\]\s*\(/,
  ternary: /\?/,
  logic: /\b(?:true|false|bool)\b|&&|\|\||!(?!=)/,
  compare: /==|!=|>=|<=|[<>]/,
  mod: /%/,
  division: /\//,
  update: /\+\+|--|[+*-]=/,
}
const calls = {
  python: 'max min sum abs len input print map set sorted range enumerate str float ord gcd lcm',
  cpp: 'min max abs gcd lcm sqrt clamp getline stoi to_string sort reverse count find max_element binary_search next swap while',
}
const methods = {
  python:
    'split count index append insert pop sort copy clear get keys values items add setdefault join replace',
  cpp: 'size empty at back push_back pop_back insert erase emplace clear substr',
}
const rules = { python: pythonRules, cpp: cppRules }
for (const lang of ['python', 'cpp']) {
  for (const id of calls[lang].split(' '))
    rules[lang][id] = new RegExp('(?:^|[^.\\w])' + id + '\\s*\\(')
  for (const id of methods[lang].split(' ')) rules[lang][id] = new RegExp('\\.' + id + '\\s*\\(')
}

export function referencesFor(p) {
  const lang = p.language
  const raw = p.kind === 'write' ? p.solution : [p.code, p.fix].filter(Boolean).join('\n')
  let source = raw.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|#[^\n]*/g, ' ')
  const ids = []
  if (lang === 'cpp') {
    source = source.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '').replace(/\bstd::/g, '')
    if (/\bmain\s*\(/.test(source)) ids.push('main')
    source = source.replace(/\bint\s+main\s*\(\s*\)/g, '')
  } else if (/\bf["']/.test(raw)) ids.push('fstring')
  for (const [id, pattern] of Object.entries(rules[lang])) {
    let text = source
    if (id === 'in') text = source.replace(/\bfor\s+[\w, ]+\s+in\b/g, '')
    if (id === 'compare' && lang === 'cpp')
      text = source.replace(/\b(?:pair|map|vector|set)\s*<[^;{}()]*?>+|<<|>>/g, '')
    if (
      id === 'subscript' &&
      /\bmap\s*<|\{\s*\}/.test(source) &&
      !/\bvector\s*<|\blist\s*\(|\.split\(/.test(source)
    )
      continue
    if (pattern.test(text)) ids.push(id)
  }
  // Cover numeric and assignment questions without crowding longer solutions
  // with generic operators beside their more specific concepts.
  const basics = ['input', 'int', 'print', 'cin', 'cout', 'type', 'main', 'string', 'function']
  if (/\b0[bB][01]+\b/.test(source)) ids.push('binary')
  if (ids.every((id) => basics.includes(id))) {
    if (/[^\s(=,]\s*[-+*](?![+=*-])/.test(source)) ids.push('arith')
    else if (/\w+\s*=\s*\w+/.test(source)) ids.push('assign')
  }
  const secondary = ['input', 'int', 'print', 'cin', 'cout', 'type', 'main']
  const rank = (id) =>
    secondary.includes(id) ? 1000 + secondary.indexOf(id) : (rules[lang][id]?.exec(source)?.index ?? 0)
  return ids.sort((a, b) => rank(a) - rank(b))
}
