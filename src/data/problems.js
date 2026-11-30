// Daily Learning — original Japanese practice prompts.
// Keep existing IDs stable: daily_sessions stores problem_id values.
// Problems with a source URL are inspired by beginner coding skills; descriptions are rewritten.
export const problems = [
  {
    id: 'p001', title: '2つの整数の和', category: '入出力', level: '入門',
    description: '1行に整数 a と b が空白区切りで与えられます。a + b を出力してください。',
    input: '3 7', output: '10', hint: 'input().split() で分割し、map(int, ...) で整数に変換します。',
    concept: '入力・変数・print', solution: 'a, b = map(int, input().split())\nprint(a + b)'
  },
  {
    id: 'p002', title: '奇数か偶数か', category: '条件分岐', level: '入門',
    description: '整数 n が1つ与えられます。偶数なら Even、奇数なら Odd と出力してください。',
    input: '13', output: 'Odd', hint: '2で割った余りを % 演算子で調べます。',
    concept: 'if・else・剰余', solution: 'n = int(input())\nprint("Even" if n % 2 == 0 else "Odd")'
  },
  {
    id: 'p003', title: '積の偶奇', category: '条件分岐', level: '入門',
    description: '整数 a と b が与えられます。積 a × b が偶数なら Even、奇数なら Odd と出力してください。',
    input: '3 4', output: 'Even', hint: '少なくとも一方が偶数なら、積も偶数です。',
    concept: '条件式・剰余', solution: 'a, b = map(int, input().split())\nprint("Even" if a * b % 2 == 0 else "Odd")',
    source: 'https://atcoder.jp/contests/abs/tasks/abc086_a'
  },
  {
    id: 'p004', title: '1の個数', category: '文字列', level: '入門',
    description: '0と1だけからなる長さ3の文字列 s が与えられます。文字 1 が何個含まれるか出力してください。',
    input: '101', output: '2', hint: '文字列の count() メソッドが使えます。',
    concept: '文字列・count', solution: 's = input()\nprint(s.count("1"))',
    source: 'https://atcoder.jp/contests/abs/tasks/abc081_a'
  },
  {
    id: 'p005', title: '1からNまでの合計', category: '繰り返し', level: '入門',
    description: '正の整数 n が与えられます。1 + 2 + … + n の値を出力してください。',
    input: '5', output: '15', hint: 'for i in range(1, n + 1) で順番に足してみましょう。',
    concept: 'for・range・累積和', solution: 'n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)'
  },
  {
    id: 'p006', title: '最大値を探す', category: 'リスト', level: '入門',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。その最大値を出力してください。',
    input: '4\n2 9 1 5', output: '9', hint: 'リストに変換して max() を使います。',
    concept: 'list・map・max', solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(max(a))'
  },
  {
    id: 'p007', title: '60点以上の人数', category: 'リスト', level: '入門',
    description: '1行目に正の整数 n、2行目に n 人の点数が与えられます。60点以上の人数を出力してください。',
    input: '5\n80 55 60 42 91', output: '3', hint: '各点数について 60 以上かを判定して数えます。',
    concept: 'for・条件分岐・カウント', solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(sum(x >= 60 for x in a))'
  },
  {
    id: 'p008', title: '異なる整数の個数', category: '集合', level: '入門',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。異なる値が何種類あるか出力してください。',
    input: '6\n1 2 2 3 1 4', output: '4', hint: 'set() は重複した値を1つにまとめます。',
    concept: 'set・重複除去', solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(len(set(a)))'
  },
  {
    id: 'p009', title: '文字 a の出現回数', category: '文字列', level: '入門',
    description: '小文字の英字だけからなる文字列 s が与えられます。文字 a の出現回数を出力してください。',
    input: 'banana', output: '3', hint: 'count("a") を使うと簡単です。',
    concept: '文字列・文字の出現回数', solution: 's = input()\nprint(s.count("a"))'
  },
  {
    id: 'p010', title: '昇順に並べ替える', category: 'リスト', level: '入門',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。小さい順に空白区切りで出力してください。',
    input: '5\n9 1 4 2 7', output: '1 2 4 7 9', hint: 'sorted() で並べ替え、print(*a) で空白区切りに表示します。',
    concept: 'sorted・アンパック', solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(*sorted(a))'
  },
  {
    id: 'p011', title: '正・負・ゼロを判定', category: '条件分岐', level: '入門',
    description: '整数 n が与えられます。正なら Positive、負なら Negative、0なら Zero と出力してください。',
    input: '-4', output: 'Negative', hint: 'if・elif・else を使って3つの場合に分けます。',
    concept: 'if・elif・else', solution: 'n = int(input())\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")'
  },
  {
    id: 'p012', title: '文字列を逆順にする', category: '文字列', level: '入門',
    description: '空白を含まない文字列 s が与えられます。文字の順序を逆にして出力してください。',
    input: 'python', output: 'nohtyp', hint: 'スライス [::-1] を試してみましょう。',
    concept: 'スライス', solution: 's = input()\nprint(s[::-1])'
  },
  {
    id: 'p013', title: '偶数の合計', category: '繰り返し', level: '入門',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。偶数だけを足した合計を出力してください。偶数がなければ0を出力します。',
    input: '5\n3 8 4 7 2', output: '14', hint: 'x % 2 == 0 を満たす値だけ合計します。',
    concept: '繰り返し・条件・sum', solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(sum(x for x in a if x % 2 == 0))'
  },
  {
    id: 'p014', title: '3の倍数はいくつ？', category: '繰り返し', level: '入門',
    description: '正の整数 n が与えられます。1以上 n 以下にある3の倍数の個数を出力してください。',
    input: '10', output: '3', hint: '1から n まで順に調べても解けます。',
    concept: 'range・剰余', solution: 'n = int(input())\ncount = 0\nfor x in range(1, n + 1):\n    if x % 3 == 0:\n        count += 1\nprint(count)'
  },
  {
    id: 'p015', title: '文字列の長さ', category: '文字列', level: '入門',
    description: '空白を含まない文字列 s が与えられます。文字数を出力してください。',
    input: 'learning', output: '8', hint: 'len() を使います。',
    concept: 'len・文字列', solution: 's = input()\nprint(len(s))'
  },
  {
    id: 'p016', title: '平均値（小数第2位まで）', category: 'リスト', level: '基礎',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。算術平均を小数第2位まで出力してください。',
    input: '4\n1 2 3 6', output: '3.00', hint: 'sum(a) / len(a) を計算し、f文字列で桁数を指定します。',
    concept: '平均・f文字列', solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(f"{sum(a) / n:.2f}")'
  },
  {
    id: 'p017', title: '単語の出現回数', category: '辞書', level: '基礎',
    description: '1行目に正の整数 n、2行目に n 個の英単語が空白区切りで与えられます。3行目に指定された単語 q が与えられます。q が何回現れるか出力してください。',
    input: '5\ncat dog cat bird cat\ncat', output: '3', hint: '辞書の get() を使って出現回数を記録できます。',
    concept: 'dict・頻度表', solution: 'n = int(input())\na = input().split()\nq = input()\nfreq = {}\nfor word in a:\n    freq[word] = freq.get(word, 0) + 1\nprint(freq.get(q, 0))'
  },
  {
    id: 'p018', title: '2番目に大きい異なる数', category: '集合', level: '基礎',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。異なる値が2種類以上あると保証されます。2番目に大きい異なる値を出力してください。',
    input: '6\n8 2 8 7 3 7', output: '7', hint: 'set() で重複を消してから降順に並べます。',
    concept: 'set・sorted', solution: 'n = int(input())\na = list(map(int, input().split()))\nb = sorted(set(a), reverse=True)\nprint(b[1])'
  },
  {
    id: 'p019', title: '回文判定', category: '文字列', level: '基礎',
    description: '小文字の英字だけからなる文字列 s が与えられます。前から読んでも後ろから読んでも同じなら Yes、違えば No を出力してください。',
    input: 'level', output: 'Yes', hint: 's と s[::-1] を比較します。',
    concept: '文字列・条件判定', solution: 's = input()\nprint("Yes" if s == s[::-1] else "No")'
  },
  {
    id: 'p020', title: '重複を残さず元の順番で出力', category: 'リスト', level: '基礎',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。各値の最初の出現だけを残し、元の順番で空白区切りに出力してください。',
    input: '7\n4 2 4 3 2 1 3', output: '4 2 3 1', hint: 'すでに見た数を set に記録しながら、新しい数だけリストに入れます。',
    concept: 'set・順序保持', solution: 'n = int(input())\na = list(map(int, input().split()))\nseen = set()\nresult = []\nfor x in a:\n    if x not in seen:\n        seen.add(x)\n        result.append(x)\nprint(*result)'
  },
  {
    id: 'p021', title: '指定した値の位置', category: 'リスト', level: '基礎',
    description: '1行目に正の整数 n、2行目に n 個の整数、3行目に整数 x が与えられます。x が最初に現れる位置を0から数えて出力してください。存在しなければ -1 を出力します。',
    input: '5\n9 4 7 4 1\n4', output: '1', hint: 'enumerate() で位置と値を同時に調べます。',
    concept: 'enumerate・探索', solution: 'n = int(input())\na = list(map(int, input().split()))\nx = int(input())\nanswer = -1\nfor i, value in enumerate(a):\n    if value == x:\n        answer = i\n        break\nprint(answer)'
  },
  {
    id: 'p022', title: '各文字の出現回数', category: '辞書', level: '基礎',
    description: '小文字の英字だけからなる文字列 s が与えられます。登場した文字をアルファベット順に並べ、各行に「文字 回数」の形式で出力してください。',
    input: 'banana', output: 'a 3\nb 1\nn 2', hint: '文字をキーとする辞書を作り、sorted() でキーを並べます。',
    concept: 'dict・sorted', solution: 's = input()\nfreq = {}\nfor c in s:\n    freq[c] = freq.get(c, 0) + 1\nfor c in sorted(freq):\n    print(c, freq[c])'
  },
  {
    id: 'p023', title: '累積和を出力', category: 'リスト', level: '基礎',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。先頭から順に足した累積和を空白区切りで出力してください。',
    input: '5\n2 1 3 4 2', output: '2 3 6 10 12', hint: '合計を1つの変数で持ち、各ステップでリストに追加します。',
    concept: '累積和・append', solution: 'n = int(input())\na = list(map(int, input().split()))\ntotal = 0\nresult = []\nfor x in a:\n    total += x\n    result.append(total)\nprint(*result)'
  },
  {
    id: 'p024', title: '関数で最大公約数', category: '関数', level: '基礎',
    description: '正の整数 a と b が与えられます。2数の最大公約数を出力してください。',
    input: '18 24', output: '6', hint: '余りを使って (a, b) を (b, a % b) に更新すると求められます。',
    concept: '関数・ユークリッドの互除法', solution: 'def gcd(a, b):\n    while b:\n        a, b = b, a % b\n    return a\n\na, b = map(int, input().split())\nprint(gcd(a, b))'
  },
  {
    id: 'p025', title: '隣り合う要素の差', category: 'リスト', level: '基礎',
    description: '1行目に2以上の整数 n、2行目に n 個の整数が与えられます。隣り合う要素について「後ろ − 前」の差を順に空白区切りで出力してください。',
    input: '5\n3 8 6 6 10', output: '5 -2 0 4', hint: '添字 i と i+1 の要素を比較します。',
    concept: '添字・差分', solution: 'n = int(input())\na = list(map(int, input().split()))\nprint(*(a[i + 1] - a[i] for i in range(n - 1)))'
  },
  {
    id: 'p026', title: '2つのリストの共通要素', category: '集合', level: '基礎',
    description: '1行目に正の整数 n と m、2行目に n 個、3行目に m 個の整数が与えられます。両方に含まれる異なる整数を昇順で出力してください。共通要素がなければ空行を出力します。',
    input: '4 5\n1 4 6 8\n4 4 7 8 9', output: '4 8', hint: '2つの set の積集合を使いましょう。',
    concept: 'set・積集合', solution: 'n, m = map(int, input().split())\na = set(map(int, input().split()))\nb = set(map(int, input().split()))\nprint(*sorted(a & b))'
  },
  {
    id: 'p027', title: '単語を長さ順に並べる', category: 'ソート', level: '基礎',
    description: '1行目に正の整数 n、2行目に n 個の小文字の英単語が与えられます。文字数の短い順、同じ長さなら辞書順に、1行1単語で出力してください。',
    input: '4\npear fig apple ant', output: 'ant\nfig\npear\napple', hint: 'sorted() の key に (len(x), x) を渡します。',
    concept: 'ソートキー・タプル', solution: 'n = int(input())\na = input().split()\nfor word in sorted(a, key=lambda x: (len(x), x)):\n    print(word)'
  },
  {
    id: 'p028', title: '母音の数を数える', category: '文字列', level: '基礎',
    description: '小文字の英字だけからなる文字列 s が与えられます。母音 a, e, i, o, u が合計何個あるか出力してください。',
    input: 'education', output: '5', hint: '各文字が "aeiou" に含まれるかを調べます。',
    concept: 'in・文字列走査', solution: 's = input()\nprint(sum(c in "aeiou" for c in s))'
  },
  {
    id: 'p029', title: '各行の合計', category: '二次元配列', level: '基礎',
    description: '1行目に正の整数 h と w が与えられ、続く h 行にはそれぞれ w 個の整数が並びます。各行の合計を1行ずつ出力してください。',
    input: '2 3\n1 2 3\n4 5 6', output: '6\n15', hint: 'h 回だけ input() して、それぞれ sum() を使います。',
    concept: '二重データ・sum', solution: 'h, w = map(int, input().split())\nfor _ in range(h):\n    row = list(map(int, input().split()))\n    print(sum(row))'
  },
  {
    id: 'p030', title: '区間内の数を数える', category: '条件分岐', level: '基礎',
    description: '1行目に正の整数 n と整数 l, r（l ≤ r）、2行目に n 個の整数が与えられます。l 以上 r 以下の整数が何個あるか出力してください。',
    input: '6 3 7\n2 3 7 9 5 1', output: '3', hint: 'l <= x <= r の比較式を使います。',
    concept: '比較演算・カウント', solution: 'n, l, r = map(int, input().split())\na = list(map(int, input().split()))\nprint(sum(l <= x <= r for x in a))'
  },
  {
    id: 'p031', title: '二分探索で存在判定', category: '探索', level: '応用',
    description: '1行目に正の整数 n、2行目に昇順（重複可）の n 個の整数、3行目に整数 x が与えられます。x が含まれれば Yes、なければ No と出力してください。',
    input: '6\n1 2 2 4 7 9\n4', output: 'Yes', hint: '探索範囲の中央の値と x を比較して、範囲を半分に縮めます。',
    concept: '二分探索・O(log n)', solution: 'n = int(input())\na = list(map(int, input().split()))\nx = int(input())\nleft, right = 0, n\nwhile left < right:\n    mid = (left + right) // 2\n    if a[mid] < x:\n        left = mid + 1\n    else:\n        right = mid\nprint("Yes" if left < n and a[left] == x else "No")'
  },
  {
    id: 'p032', title: '最も頻出する整数', category: '辞書', level: '応用',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。最も出現回数の多い整数を出力してください。回数が同じなら小さい整数を選びます。',
    input: '7\n4 2 4 3 2 2 4', output: '2', hint: '辞書で回数を数え、回数の降順・数値の昇順で比較します。',
    concept: '頻度表・複数条件の比較', solution: 'n = int(input())\na = list(map(int, input().split()))\nfreq = {}\nfor x in a:\n    freq[x] = freq.get(x, 0) + 1\nprint(min(freq, key=lambda x: (-freq[x], x)))'
  },
  {
    id: 'p033', title: '素数判定', category: '数学', level: '応用',
    description: '1以上の整数 n が与えられます。n が素数なら Yes、そうでなければ No と出力してください。',
    input: '29', output: 'Yes', hint: '2以上で、√n 以下の整数に割り切れるものがないか確認します。',
    concept: '試し割り・計算量', solution: 'n = int(input())\nif n < 2:\n    print("No")\nelse:\n    prime = True\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            prime = False\n            break\n        d += 1\n    print("Yes" if prime else "No")'
  },
  {
    id: 'p034', title: '連続する部分列の最大和', category: 'アルゴリズム', level: '応用',
    description: '1行目に正の整数 n、2行目に n 個の整数が与えられます。空でない連続部分列の和の最大値を出力してください。',
    input: '7\n-2 3 -1 5 -6 2 4', output: '7', hint: '「この位置で終わる最大和」を更新します。',
    concept: '動的計画法・Kadane法', solution: 'n = int(input())\na = list(map(int, input().split()))\nbest = current = a[0]\nfor x in a[1:]:\n    current = max(x, current + x)\n    best = max(best, current)\nprint(best)'
  },
  {
    id: 'p035', title: '括弧列の正しさ', category: 'スタック', level: '応用',
    description: '文字 ( と ) だけからなる文字列 s が与えられます。すべての括弧が正しく対応している場合は Yes、そうでなければ No と出力してください。',
    input: '(()())', output: 'Yes', hint: '左括弧でカウントを増やし、右括弧で減らします。途中で負になると不正です。',
    concept: 'スタックの考え方・カウンタ', solution: 's = input()\nbalance = 0\nvalid = True\nfor c in s:\n    balance += 1 if c == "(" else -1\n    if balance < 0:\n        valid = False\n        break\nprint("Yes" if valid and balance == 0 else "No")'
  },
  {
    id: 'p036', title: '区間和クエリ', category: '累積和', level: '応用',
    description: '1行目に正の整数 n と q、2行目に n 個の整数が与えられます。続く q 行に1始まりの区間 l, r（1 ≤ l ≤ r ≤ n）が与えられるので、各区間の和を1行ずつ出力してください。',
    input: '5 3\n2 4 1 3 6\n1 3\n2 5\n4 4', output: '7\n14\n3', hint: '先頭からの累積和を用意すると、区間和は2つの累積和の差で求められます。',
    concept: '累積和・複数クエリ', solution: 'n, q = map(int, input().split())\na = list(map(int, input().split()))\nprefix = [0]\nfor x in a:\n    prefix.append(prefix[-1] + x)\nfor _ in range(q):\n    l, r = map(int, input().split())\n    print(prefix[r] - prefix[l - 1])'
  },
  {
    id: 'p037', title: '最長の連続同一文字', category: '文字列', level: '応用',
    description: '空でない小文字の英字文字列 s が与えられます。同じ文字が連続する最長の長さを出力してください。',
    input: 'aaabbccccd', output: '4', hint: '直前の文字と同じなら連続数を増やし、違えば1に戻します。',
    concept: 'ランレングス・1回走査', solution: 's = input()\ncurrent = best = 1\nfor i in range(1, len(s)):\n    current = current + 1 if s[i] == s[i - 1] else 1\n    best = max(best, current)\nprint(best)'
  },
  {
    id: 'p038', title: '2数の和が目標になる組', category: '探索', level: '応用',
    description: '1行目に正の整数 n と整数 t、2行目に n 個の整数が与えられます。異なる位置の2要素の和が t になる組が存在すれば Yes、なければ No と出力してください。',
    input: '5 10\n3 8 4 6 1', output: 'Yes', hint: 'これまでに見た値を set に入れ、t - x があるかを確認します。',
    concept: 'ハッシュ集合・2数の和', solution: 'n, t = map(int, input().split())\na = list(map(int, input().split()))\nseen = set()\nfound = False\nfor x in a:\n    if t - x in seen:\n        found = True\n        break\n    seen.add(x)\nprint("Yes" if found else "No")'
  },
  {
    id: 'p039', title: 'フィボナッチ数列', category: '動的計画法', level: '応用',
    description: '0以上の整数 n が与えられます。F(0)=0、F(1)=1、F(n)=F(n-1)+F(n-2) で定義される F(n) を出力してください。',
    input: '8', output: '21', hint: '直前の2項だけを記録して繰り返し更新できます。',
    concept: '反復・メモリ効率', solution: 'n = int(input())\na, b = 0, 1\nfor _ in range(n):\n    a, b = b, a + b\nprint(a)'
  },
  {
    id: 'p040', title: '連続した異なる文字の数', category: '文字列', level: '応用',
    description: '小文字の英字だけからなる文字列 s が与えられます。異なる文字だけで構成される連続部分文字列の最大の長さを出力してください。空文字列は与えられません。',
    input: 'abcaef', output: '5', hint: '各文字が直前に現れた位置を記録し、重複したら左端を動かします。',
    concept: '尺取り法・辞書', solution: 's = input()\nlast = {}\nleft = 0\nbest = 0\nfor right, c in enumerate(s):\n    if c in last and last[c] >= left:\n        left = last[c] + 1\n    last[c] = right\n    best = max(best, right - left + 1)\nprint(best)'
  },
  {
    "id": "p041",
    "title": "各要素を2倍にする",
    "category": "リスト",
    "level": "入門",
    "description": "1行に1個以上の整数が空白区切りで与えられます。各整数を2倍にし、元の順番で1行ずつ出力してください。",
    "input": "3 1 -2",
    "output": "6\n2\n-4",
    "hint": "for x in a で取り出すのはリスト全体ではなく、現在の要素です。",
    "concept": "for・ループ変数",
    "solution": "a = list(map(int, input().split()))\nfor x in a:\n    print(x * 2)"
  },
  {
    "id": "p042",
    "title": "最初の値を繰り返す",
    "category": "リスト",
    "level": "入門",
    "description": "1行に1個以上の整数が与えられます。要素の個数と同じ回数だけ、先頭の整数を1行ずつ出力してください。",
    "input": "10 20 30",
    "output": "10\n10\n10",
    "hint": "ループ変数 x と固定の a[0] は異なります。",
    "concept": "for・固定の添字",
    "solution": "a = list(map(int, input().split()))\nfor x in a:\n    print(a[0])"
  },
  {
    "id": "p043",
    "title": "負の数だけを数える",
    "category": "繰り返し",
    "level": "入門",
    "description": "1行に1個以上の整数が与えられます。負の数の個数を出力してください。",
    "input": "-3 0 4 -1 -8",
    "output": "3",
    "hint": "count を0にして、x が負の場合だけ1増やします。",
    "concept": "for・if・カウンタ",
    "solution": "a = list(map(int, input().split()))\ncount = 0\nfor x in a:\n    if x < 0:\n        count = count + 1\nprint(count)"
  },
  {
    "id": "p044",
    "title": "各要素と先頭の値の差",
    "category": "リスト",
    "level": "入門",
    "description": "1行に1個以上の整数が与えられます。各整数から先頭の整数を引いた値を、元の順番で1行ずつ出力してください。",
    "input": "5 8 2 10",
    "output": "0\n3\n-3\n5",
    "hint": "a[0] は一定ですが、x は毎回変わります。",
    "concept": "for・変数と添字",
    "solution": "a = list(map(int, input().split()))\nfor x in a:\n    print(x - a[0])"
  },
  {
    "id": "p045",
    "title": "途中までの最大値",
    "category": "繰り返し",
    "level": "基礎",
    "description": "1行に1個以上の整数が与えられます。先頭から各位置までに現れた最大値を、空白区切りで出力してください。",
    "input": "-3 2 1 7 4",
    "output": "-3 2 2 7 7",
    "hint": "最大値は a[0] で初期化し、各要素と比較します。",
    "concept": "max・状態の更新・append",
    "solution": "a = list(map(int, input().split()))\nbest = a[0]\nresult = []\nfor x in a:\n    best = max(best, x)\n    result.append(best)\nprint(*result)"
  },
  {
    "id": "p046",
    "title": "各行の2番目の値",
    "category": "二次元配列",
    "level": "入門",
    "description": "1行目に正の整数 n が与えられます。続く n 行には整数が2個ずつ並びます。各行の2番目の値を1行ずつ出力してください。",
    "input": "3\n10 20\n30 40\n50 60",
    "output": "20\n40\n60",
    "hint": "行をリストに追加した後、for x in a で各行を取り出します。",
    "concept": "二次元リスト・x[1]",
    "solution": "n = int(input())\na = []\nfor i in range(n):\n    a.append(list(map(int, input().split())))\nfor x in a:\n    print(x[1])"
  },
  {
    "id": "p047",
    "title": "各ペアの差",
    "category": "二次元配列",
    "level": "入門",
    "description": "1行目に正の整数 n、続く n 行に2個の整数が与えられます。二次元リストに保存し、各行について2番目の値から1番目の値を引いた結果を1行ずつ出力してください。",
    "input": "3\n2 9\n8 3\n4 4",
    "output": "7\n-5\n0",
    "hint": "x[0] は現在の行の1番目、x[1] は2番目です。",
    "concept": "二次元リスト・添字",
    "solution": "n = int(input())\na = []\nfor i in range(n):\n    a.append(list(map(int, input().split())))\nfor x in a:\n    print(x[1] - x[0])"
  },
  {
    "id": "p048",
    "title": "最後の行の合計",
    "category": "二次元配列",
    "level": "入門",
    "description": "1行目に正の整数 n、続く n 行に2個の整数が与えられます。二次元リストに保存し、最後の行の2個の整数の合計を出力してください。",
    "input": "3\n1 9\n4 5\n7 8",
    "output": "15",
    "hint": "a[-1] は最後の行です。その行の2要素を取り出します。",
    "concept": "負の添字・二次元リスト",
    "solution": "n = int(input())\na = []\nfor i in range(n):\n    a.append(list(map(int, input().split())))\nx = a[-1]\nprint(x[0] + x[1])"
  },
  {
    "id": "p049",
    "title": "点数で行を選ぶ",
    "category": "二次元配列",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に学生番号と点数（ともに整数）が与えられます。60点以上の学生番号を入力順に1行ずつ出力してください。該当者がいなければ何も出力しません。",
    "input": "4\n101 55\n102 80\n103 60\n104 40",
    "output": "102\n103",
    "hint": "条件は x[1]、出力する値は x[0] です。",
    "concept": "二次元リスト・if",
    "solution": "n = int(input())\na = []\nfor i in range(n):\n    a.append(list(map(int, input().split())))\nfor x in a:\n    if x[1] >= 60:\n        print(x[0])"
  },
  {
    "id": "p050",
    "title": "ペアを昇順に並べる",
    "category": "ソート",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に2個の整数が与えられます。1番目の値の昇順、同じ場合は2番目の値の昇順に並べ、各行を空白区切りで出力してください。",
    "input": "4\n2 9\n1 7\n2 3\n1 2",
    "output": "1 2\n1 7\n2 3\n2 9",
    "hint": "二次元リストの sorted() は先頭の値から順に比較します。",
    "concept": "sorted・再代入・二次元リスト",
    "solution": "n = int(input())\na = []\nfor i in range(n):\n    a.append(list(map(int, input().split())))\na = sorted(a)\nfor x in a:\n    print(x[0], x[1])"
  },
  {
    "id": "p051",
    "title": "商品名から価格を調べる",
    "category": "辞書",
    "level": "入門",
    "description": "1行目に商品名と整数の価格、2行目にも別の商品名と整数の価格が与えられます。3行目の商品名の価格を出力してください。商品名に空白はなく、指定の商品は必ず存在します。",
    "input": "apple 100\nbanana 200\nbanana",
    "output": "200",
    "hint": "商品名をキーにし、価格を値にして辞書に登録します。",
    "concept": "dict・変数をキーにする",
    "solution": "d = {}\nfor i in range(2):\n    a = input().split()\n    d[a[0]] = int(a[1])\nq = input()\nprint(d[q])"
  },
  {
    "id": "p052",
    "title": "商品の価格を変更する",
    "category": "辞書",
    "level": "入門",
    "description": "1行目に商品名と整数の価格、2行目に同じ商品名と変更後の整数の価格が与えられます。辞書に登録して価格を更新し、変更後の価格を出力してください。",
    "input": "apple 100\napple 180",
    "output": "180",
    "hint": "同じキーに値を代入すると上書きされます。キーに変数を使います。",
    "concept": "dict・上書き",
    "solution": "d = {}\na = input().split()\nd[a[0]] = int(a[1])\nb = input().split()\nd[b[0]] = int(b[1])\nprint(d[b[0]])"
  },
  {
    "id": "p053",
    "title": "登録済みか確認する",
    "category": "辞書",
    "level": "入門",
    "description": "1行目に異なる2個の商品名が空白区切りで与えられます。2行目に商品名 q が与えられます。2個の商品を値1で辞書に登録し、q が登録済みなら Yes、そうでなければ No を出力してください。",
    "input": "apple banana\npear",
    "output": "No",
    "hint": "q in d は辞書のキーを調べます。",
    "concept": "dict・in・if",
    "solution": "a = input().split()\nd = {}\nfor x in a:\n    d[x] = 1\nq = input()\nif q in d:\n    print(\"Yes\")\nelse:\n    print(\"No\")"
  },
  {
    "id": "p054",
    "title": "商品を削除する",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に異なる商品名が1個以上、空白区切りで与えられます。2行目に削除する商品名が与えられます。各商品を値1で辞書に登録し、指定された商品が存在すれば削除してください。残った商品の個数を出力してください。",
    "input": "apple banana pear\nbanana",
    "output": "2",
    "hint": "削除前に in で存在を確認し、del d[q] を使います。",
    "concept": "dict・del・存在確認",
    "solution": "a = input().split()\nd = {}\nfor x in a:\n    d[x] = 1\nq = input()\nif q in d:\n    del d[q]\nprint(len(d))"
  },
  {
    "id": "p055",
    "title": "IDから時間を取得する",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に ID、開始時刻、終了時刻が空白区切りで与えられます。ID はすべて異なります。最後の行に指定された ID が与えられます（必ず存在します）。その開始時刻と終了時刻を空白区切りで出力してください。",
    "input": "2\nr-01 09:00 10:00\nr-02 12:00 13:00\nr-02",
    "output": "12:00 13:00",
    "hint": "辞書の値は数値だけでなくリストにもできます。",
    "concept": "dict・リストの値・split",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    d[a[0]] = [a[1], a[2]]\nq = input()\nx = d[q]\nprint(x[0], x[1])"
  },
  {
    "id": "p056",
    "title": "登録された名前を出力する",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に名前と整数の点数が与えられます。名前はすべて異なります。辞書に保存し、すべての名前を登録順に1行ずつ出力してください。",
    "input": "3\nA 50\nC 80\nB 60",
    "output": "A\nC\nB",
    "hint": "辞書の keys() を使うとキーだけを取り出せます。",
    "concept": "dict・keys・for",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    d[a[0]] = int(a[1])\nfor x in d.keys():\n    print(x)"
  },
  {
    "id": "p057",
    "title": "全商品の価格の合計",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に商品名と整数の価格が与えられます。商品名はすべて異なります。辞書に保存した後、価格の合計を出力してください。",
    "input": "3\npen 100\nbook 300\nbag 500",
    "output": "900",
    "hint": "values() で価格だけを取り出し、total に足します。",
    "concept": "dict・values・累積",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    d[a[0]] = int(a[1])\ntotal = 0\nfor x in d.values():\n    total = total + x\nprint(total)"
  },
  {
    "id": "p058",
    "title": "名前と点数を取り出す",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に名前と整数の点数が与えられます。名前はすべて異なります。辞書に保存した後、点数、名前の順に各行を出力してください。行は登録順です。",
    "input": "2\nA 70\nB 90",
    "output": "70 A\n90 B",
    "hint": "items() の各要素は (キー, 値) の組です。",
    "concept": "dict・items・添字",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    d[a[0]] = int(a[1])\nfor x in d.items():\n    print(x[1], x[0])"
  },
  {
    "id": "p059",
    "title": "予約の終了時刻だけを出力",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に ID、開始時刻、終了時刻が与えられます。ID はすべて異なります。辞書に保存し、終了時刻だけを登録順に1行ずつ出力してください。",
    "input": "2\nr-01 08:00 09:00\nr-02 10:00 12:00",
    "output": "09:00\n12:00",
    "hint": "values() の各要素は [開始時刻, 終了時刻] です。",
    "concept": "dict・values・二次元データ",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    d[a[0]] = [a[1], a[2]]\nfor x in d.values():\n    print(x[1])"
  },
  {
    "id": "p060",
    "title": "名前別の購入金額",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に名前と整数の購入金額が与えられます。同じ名前が複数回現れることがあります。名前ごとの合計金額を、名前の昇順で「名前 金額」と出力してください。",
    "input": "4\nB 100\nA 200\nB 50\nA 20",
    "output": "A 220\nB 150",
    "hint": "未登録の名前は0で初期化し、金額を足します。",
    "concept": "dict・in・累積・sorted",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    name = a[0]\n    if name not in d:\n        d[name] = 0\n    d[name] = d[name] + int(a[1])\nfor name in sorted(d):\n    print(name, d[name])"
  },
  {
    "id": "p061",
    "title": "ログから操作名とIDを抽出",
    "category": "文字列",
    "level": "入門",
    "description": "1行目に正の整数 n、続く n 行に endpoint method id start end の5フィールドが空白区切りで与えられます。各行から method と id だけを取り出し、空白区切りで出力してください。",
    "input": "2\n/reservations CREATE r-01 09:00 10:00\n/reservations DELETE r-01 - -",
    "output": "CREATE r-01\nDELETE r-01",
    "hint": "split() 後の添字は0から数えます。",
    "concept": "split・添字・for",
    "solution": "n = int(input())\nfor i in range(n):\n    a = input().split()\n    print(a[1], a[2])"
  },
  {
    "id": "p062",
    "title": "正の数を別のリストに保存",
    "category": "リスト",
    "level": "入門",
    "description": "1行に1個以上の整数が与えられます。正の整数だけを新しいリストに保存し、元の順番で空白区切りで出力してください。正の数がなければ空行を出力してください。",
    "input": "-2 3 0 8 -1",
    "output": "3 8",
    "hint": "入力 a と出力 result を分け、条件を満たす x を append() します。",
    "concept": "for・if・append",
    "solution": "a = list(map(int, input().split()))\nresult = []\nfor x in a:\n    if x > 0:\n        result.append(x)\nprint(*result)"
  },
  {
    "id": "p063",
    "title": "区間の長さをリストにする",
    "category": "二次元配列",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に整数の開始値と終了値が与えられます（開始値 ≤ 終了値）。区間を二次元リストに保存し、各区間の長さ（終了値 − 開始値）を新しいリストに入れて空白区切りで出力してください。",
    "input": "3\n1 4\n6 10\n9 9",
    "output": "3 4 0",
    "hint": "元データ a を遍歴し、計算結果を別の result に追加します。",
    "concept": "二次元リスト・append・データ変換",
    "solution": "n = int(input())\na = []\nfor i in range(n):\n    a.append(list(map(int, input().split())))\nresult = []\nfor x in a:\n    result.append(x[1] - x[0])\nprint(*result)"
  },
  {
    "id": "p064",
    "title": "必要なログだけを残す",
    "category": "文字列",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に endpoint method id start end が与えられます。endpoint が /reservations の行だけを対象とし、その id を入力順に1行ずつ出力してください。該当する行がなければ何も出力しません。",
    "input": "3\n/users CREATE u-01 - -\n/reservations CREATE r-01 09:00 10:00\n/reservations DELETE r-02 - -",
    "output": "r-01\nr-02",
    "hint": "a[0] が目的の endpoint と異なる場合は continue で飛ばします。",
    "concept": "split・continue・条件判定",
    "solution": "n = int(input())\nfor i in range(n):\n    a = input().split()\n    if a[0] != \"/reservations\":\n        continue\n    print(a[2])"
  },
  {
    "id": "p065",
    "title": "区間を開始・終了イベントに変換",
    "category": "二次元配列",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に整数の開始値と終了値が与えられます（開始値 < 終了値）。各区間を [開始値, 1] と [終了値, -1] の2つのイベントに変換し、区間の入力順に、各イベントを1行ずつ空白区切りで出力してください。",
    "input": "2\n1 5\n2 4",
    "output": "1 1\n5 -1\n2 1\n4 -1",
    "hint": "区間のリストとイベントのリストは別に作ります。",
    "concept": "append・二次元リスト・イベント変換",
    "solution": "n = int(input())\na = []\nfor i in range(n):\n    a.append(list(map(int, input().split())))\nevents = []\nfor x in a:\n    events.append([x[0], 1])\n    events.append([x[1], -1])\nfor x in events:\n    print(x[0], x[1])"
  },
  {
    "id": "p066",
    "title": "イベントを時刻順に並べる",
    "category": "ソート",
    "level": "基礎",
    "description": "1行目に正の整数 n、続く n 行に整数の時刻と変化量（1 または -1）が与えられます。時刻の昇順に並べ、同時刻では -1 を先に出力してください。各行を空白区切りで出力します。",
    "input": "4\n3 1\n1 1\n3 -1\n5 -1",
    "output": "1 1\n3 -1\n3 1\n5 -1",
    "hint": "sorted() は時刻が同じとき2番目の値を比較します。",
    "concept": "sorted・同時刻の順序",
    "solution": "n = int(input())\nevents = []\nfor i in range(n):\n    events.append(list(map(int, input().split())))\nevents = sorted(events)\nfor x in events:\n    print(x[0], x[1])"
  },
  {
    "id": "p067",
    "title": "利用中の部屋数の最大値",
    "category": "アルゴリズム",
    "level": "基礎",
    "description": "1行に時刻順の変化量（1 または -1）が1個以上与えられます。初期状態は0室で、1は利用開始、-1は利用終了です。利用中の部屋数は負にならないとします。利用中の部屋数の最大値を出力してください。",
    "input": "1 1 -1 1 1 -1 -1 -1",
    "output": "3",
    "hint": "現在の数 count と過去の最大値 answer を分けます。",
    "concept": "累積・max・状態管理",
    "solution": "a = list(map(int, input().split()))\ncount = 0\nanswer = 0\nfor x in a:\n    count = count + x\n    answer = max(count, answer)\nprint(answer)"
  },
  {
    "id": "p068",
    "title": "予約ログから残ったIDを求める",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に0以上の整数 n、続く n 行に操作と ID が空白区切りで与えられます。CREATE は ID を登録（同じ ID は未登録）、DELETE は登録済みの ID を削除します。辞書を使い、最終的に残った ID を昇順に1行ずつ出力してください。0件なら何も出力しません。",
    "input": "5\nCREATE r-03\nCREATE r-01\nDELETE r-03\nCREATE r-02\nDELETE r-01",
    "output": "r-02",
    "hint": "ログを順に処理し、CREATE で代入、DELETE で del を行います。",
    "concept": "dict・if・del・sorted",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    if a[0] == \"CREATE\":\n        d[a[1]] = 1\n    elif a[0] == \"DELETE\":\n        del d[a[1]]\nfor x in sorted(d):\n    print(x)"
  },
  {
    "id": "p069",
    "title": "予約の最終状態を復元",
    "category": "辞書",
    "level": "基礎",
    "description": "1行目に0以上の整数 n、続く n 行に method id start end が与えられます。CREATE は未登録の ID を追加、UPDATE は既存 ID の時刻を更新、DELETE は既存 ID を削除します（時刻は - -）。最後に残った予約を ID の昇順で「id start end」と1行ずつ出力してください。0件なら何も出力しません。",
    "input": "4\nCREATE r-01 09:00 10:00\nCREATE r-02 10:00 11:00\nUPDATE r-01 12:00 13:00\nDELETE r-02 - -",
    "output": "r-01 12:00 13:00",
    "hint": "ID をキー、時刻のリストを値にします。出力時は辞書の値を取り出します。",
    "concept": "dict・追加・更新・削除・データの流れ",
    "solution": "n = int(input())\nd = {}\nfor i in range(n):\n    a = input().split()\n    if a[0] == \"CREATE\" or a[0] == \"UPDATE\":\n        d[a[1]] = [a[2], a[3]]\n    elif a[0] == \"DELETE\":\n        del d[a[1]]\nfor rid in sorted(d):\n    x = d[rid]\n    print(rid, x[0], x[1])"
  },
  {
    "id": "p070",
    "title": "必要な会議室の最小数",
    "category": "アルゴリズム",
    "level": "応用",
    "description": "1行目に0以上の整数 n、続く n 行に各予約の整数の開始時刻と終了時刻が与えられます（開始 < 終了）。終了と同時に次の予約を開始できます。すべての予約に必要な会議室の最小数を出力してください。予約の変更や削除はありません。",
    "input": "4\n1 5\n2 4\n3 6\n6 8",
    "output": "3",
    "hint": "開始を +1、終了を -1 とするイベントを作り、ソートして累積の最大値を求めます。",
    "concept": "走査線法・append・sorted・max",
    "solution": "n = int(input())\nevents = []\nfor i in range(n):\n    a = list(map(int, input().split()))\n    events.append([a[0], 1])\n    events.append([a[1], -1])\nevents = sorted(events)\ncount = 0\nanswer = 0\nfor x in events:\n    count = count + x[1]\n    answer = max(count, answer)\nprint(answer)"
  }
]
