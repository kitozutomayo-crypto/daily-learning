# Daily Learning v2

保留了原来的 React、Vite、Supabase 工程和奶油色、小猪插画。这个包用于确认结构、在本地开发和测试。没有部署步骤，也没有线上密钥。

## 先试一题

下载独立的 DailyLearning-v2.html 后，用新版桌面 Chrome 或 Edge 打开。点「ゲストとして試す」→「Python」。首次学习的第 1 题是两数相加。在编辑器已有输入代码的下一行写入 print(a + b)，把标准输入改成 12 39，点击「実行する」应输出 51。再点「採点する」，三组测试通过后进度增加 1 题。

C++ 第 1 题在 return 0; 上方补一行 cout << a + b; 即可。调试时可以修改输入、运行并查看错误。试试固定输出 10，可以看到另外两组测试的输入、预期值和实际值。读代码题选对后会显示解析，也可以展开编辑器自行运行。

## 本地开发

在 Windows 上解压，在包含 package.json 的目录打开 PowerShell。建议使用 Node.js 22.12 以上或 24。首次安装需要联网，编译工具链的 npm 依赖较大。

~~~powershell
npm ci
npm run dev
~~~

打开终端显示的本地网址。未填 Supabase 配置时可直接使用访客模式。

- npm test 检查题库、每日分配、进度、跨日和旧记录兼容性。
- npm run build 生成 dist 目录，运行环境按所选语言加载。网站按域名根路径构建。
- npm run preview:file 在 dist 中生成 DailyLearning-Preview.html，内容与交付的 v2 HTML 相同。这个命令忽略 Supabase 配置，打包完整离线访客版，包括小猪、编辑器和运行环境。build 会重建 dist，若希望同时保留两种输出，先 build 再 preview:file。
- 需要完整核对参考解答时，在本地开发页的浏览器控制台运行下面这行。它按语言分批测试，不修改学习记录。C++ 的批量测试会将参考代码合并成一个编译单元，单题练习时则独立编译。

~~~js
await (await import('/tests/browser.js')).verify()
~~~

预计返回 tested 为 800，failures 为空数组。包含 600 组实现题测试和 200 条读代码题的执行结果或预期错误。测试代码执行结果不会代替对题目措辞和选项的人工检查。

## 每日学习与自由练习

- 每个日本自然日第一次进入时分配 10 个日语词、Python 3 题、C++ 3 题。完成 16 个任务即为 100%。学过的词可以撤销，代码题通过后重复提交只记一次。当天每种语言都会有实现和阅读两种题型，按学习日交替分配 2+1 或 1+2。
- IT 日本语有 7 个主题、70 个词。每次学习推进一个主题，缺席不跳课。旧词库保留给历史记录。
- 两种语言各 200 个题号。各有 100 道实现题和 100 道读代码题。100 道实现题采用同题双语言，输入输出约定相同，提示、脚手架和参考解答按语言提供。原版的 70 道 Python 练习和 14 道阅读题已计入 Python 题库。优先分配没有做过的题，再考虑日语主题和难度。
- 「自由練習」按语言、类型、主题或关键词查找题目。练习不影响当日进度。同一账号的同一道题共用一份本机草稿。
- 目录可进入学习模块、查看历史、调整三档字号。留言框可填写类别和正文、复制内容或唤起邮件应用，需在邮件应用中自行发送。收件地址在 src/components/Contact.jsx 中设置。没有公共留言墙或后端代发服务。

## 编辑器和判题

- 使用 CodeMirror。Ctrl + Enter 运行，Ctrl + Shift + Enter 判题，macOS 可使用 Command。Tab 缩进，Shift + Tab 反向缩进，按 Esc 再按 Tab 可离开编辑器。手机上提供常用符号、缩进、撤销和重置。
- 「実行する」使用标准输入框的内容。输入与题目样例完全相同时，还会提示结果是否一致。运行样例、查看解答都不计入完成。「採点する」使用固定的 3 组用例，忽略行尾空白和最后的换行，保留行内空格。每组输出都正确且无执行错误时才通过。
- Python 用 Pyodide。C++17 用 YoWASP Clang 编译为 WebAssembly，再通过 WASI 运行，关闭了 C++ 异常。提供常见标准库，bits/stdc++.h 是常用头文件的兼容集合。标准输入为一次性文本，适合基础算法，不包含联网装包、交互终端或完整桌面编译环境。
- 运行在本地浏览器的独立 Worker 内，运行阶段限时 6 秒，初始化及编译另有限时。可用「中止」停止。C++ 需要较多内存，编译可能等待数秒。建议在电脑上验证，移动设备的体验取决于浏览器和内存。
- 这是供个人练习用的客户端判题，题目、用例和解答在前端可见，仅凭三组输入不能证明所有情形都正确。请只运行自己理解的学习代码。
- 访客记录、字号、代码草稿仅存当前浏览器。文件路径、站点或浏览器不同，记录可能分开。网页代码不发送到判题服务器。

## 在已有项目中合并

先在解压目录中试用，合并时保留原项目的 .env 和 Git 配置。原先的 src/pages/Python.jsx 已由 Programming.jsx 和 CodeLab.jsx 替代。新依赖与 package-lock.json 需要一起更新。无需手工复制 node_modules 或 public/engines，运行 npm 的 dev、build、preview:file 命令前会自动生成运行文件。

- 已有 Supabase 项目可沿用 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY。跨设备同步六题时在旧库上执行 supabase/upgrade-programming.sql，仅增加可空的 programming 列。未增加列时，编程进度暂存在本机，日语记录使用原表。新项目可使用 supabase/schema.sql。仅在前端使用项目的公开客户端密钥。
- 原有日期继续保留，旧版每日一题仍可在历史中回看。升级当天已完成的旧 Python 题计入 Python 的 3 题。登录账号下也只同步学习记录，代码草稿留在设备上。
- 主要修改入口为 src/App.jsx、src/pages、src/components。原有样式在 src/style.css，新增样式在 src/structure.css。题库合并和选题在 src/course.js。实现题在 src/data/coding.json 和 problems.js，读代码题在 reading.json 和 codeChecks.js。请保留已发布题号。
- 浏览器执行逻辑位于 src/runner。scripts/engines.mjs 负责准备运行资源，scripts/preview.mjs 负责离线打包。第三方软件说明见 public/THIRD_PARTY.txt。
