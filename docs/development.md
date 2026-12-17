# 架构与验证

使用 Node 26、Astro 6.2.1 和严格 TypeScript。初始开发环境只能离线安装缓存版本。升级 Astro 时一起核对 Content Collections、Markdown 插件和 Zod 接口，重新生成锁文件并运行两种路径的验证。

- src/lib/schema.ts 定义五类数据。scripts/check.mjs 在 Astro 加载前按文件检查日期、字段、文件名与实验 ID。src/content.config.ts 使用 glob loader。日期按日历字符串倒序，同日按集合和 slug 排序。
- src/lib/archive.ts 统一排除草稿。首页和动态静态路径共享查询，项目只生成索引。每个列表的 HTML 内嵌对应正文索引，搜索页包含全部公开条目，浏览器做小写子串匹配。内容量增长时可拆出独立 JSON。
- src/lib/paths.mjs 同时服务于页面和 Markdown AST。scripts/markdown.mjs 限制原始 HTML、URL 和图表配置。Shiki 与 KaTeX 在构建期生成，Mermaid 严格模式仅在图表出现时加载本地脚本。构建强制刷新缓存，避免更改 base 或插件后复用过期 HTML。
- scripts/verify.mjs 解析生成的 HTML 与 CSS，检查站内路径、标题锚点、媒体、详情路由、项目和搜索。外链可用性及素材许可需作者核对。
- GitHub Actions 在独立副本加入五类测试条目和一篇草稿，用 Playwright 拦截请求直接提供 dist 文件，验证桌面与手机。只有原始 dist 会上传。工作流版本参考各 Action 的 action.yml。

本地在干净的临时副本中复测，先运行 npm ci，再运行以下命令。测试样例不得提交到内容目录。

```sh
npx playwright install chromium
node tests/fixture.mjs
for base in / /physical-ai-lab; do
  export BASE_PATH="$base"
  npm run build && npm run verify:dist && node tests/browser.mjs || break
done
node tests/fixture.mjs --clean
```
