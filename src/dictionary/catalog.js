import { python } from './python.js'
import { cpp } from './cpp.js'
import { categories } from './categories.js'
export { categories }

export const books = { python, cpp }
export const label = (pair, locale) => pair?.[locale] || pair?.ja || pair?.zh || ''

export function program(entry) {
  if (!entry.headers) return entry.example
  return [
    ...entry.headers.map((header) => '#include <' + header + '>'),
    'using namespace std;',
    '',
    'int main() {',
    ...entry.example.split('\n').map((line) => '    ' + line),
    '}',
  ].join('\n')
}

const aliases = {
  max: '最大 最大値 最大值 最大数 最大要素 いちばん大きい',
  min: '最小 最小値 最小值 最小数 いちばん小さい',
  readlist: 'list(map(int,input().split())) 读入数组 读取列表 一行输入 整数列',
  readpair: 'a,b=map(int,input().split()) 解包 アンパック',
  sortkey: 'sorted(a,key=lambda 多条件排序 タプル',
  indices: 'for i in range(len(a)) 下标循环',
  sort: '排序 昇順 降順 升序 降序 並び替え ソート',
  sorted: '排序 昇順 降順 升序 降序 並び替え ソート',
  subscript: '下标 索引 インデックス 添字 []',
  fstring: 'f-string f文字列 格式化 小数点',
  frequency: '频率 出现次数 计数 頻度 カウント',
  division: '除法 商 除算 整除',
  mod: '剰余 余り 取模 整除 余数 偶数 奇数',
  type: '整数 小数 类型转换 型変換 キャスト',
  compare: '比较 比較 大于 小于 等于 等号 等しい',
  rangefor: 'range based for 范围for 範囲for',
  ternary: '三項演算子 条件演算子 三目运算符',
  lambda: 'ラムダ lambda ラムダ式 匿名函数',
  vector: '数组 配列 ベクター',
  readvec: '读入数组 数列の入力',
  logic: '布尔值 逻辑运算子 論理演算子',
  arith: '足し算 引き算 掛け算 运算顺序 乘法 加法 减法 字符串拼接 優先順位',
  binary: '二进制 2進数 二進数',
  assign: '赋值 代入 变量 変数',
  main: '#include using namespace std return 0 头文件 ヘッダ',
}
const normalize = (value) => value.normalize('NFKC').toLowerCase().replace(/\s+/g, '')
export function lookup(lang, query = '', group = '') {
  const q = normalize(query).replace(/^std::/, '')
  const result = []
  for (const [id, e] of Object.entries(books[lang])) {
    if (group && e.group !== group) continue
    const name = normalize(e.name)
    const token = name.replace(/^\./, '').replace(/\(\)$/, '')
    const match = (text) => normalize(text).includes(q)
    const rank =
      !q || name === q || token === q || token + '()' === q
        ? 0
        : token.startsWith(q)
          ? 1
          : [name, e.title.ja, e.title.zh, aliases[id] || ''].some(match)
            ? 2
            : [e.syntax, categories[e.group].ja, categories[e.group].zh].some(match)
              ? 3
              : [e.summary.ja, e.summary.zh].filter(Boolean).some(match)
                ? 4
                : -1
    if (rank >= 0) result.push({ id, rank, ...e })
  }
  return result.sort((a, b) => a.rank - b.rank)
}
