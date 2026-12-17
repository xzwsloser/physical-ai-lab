# Physical AI Lab

个人具身智能学习档案，关注 Robot Learning、VLA、World Models 和 Robotic Agents。使用 Astro 静态生成，公开内容从 Markdown 自动汇总。初始集合为空，测试样例只在隔离构建中使用。

[GitHub Pages](https://xzwsloser.github.io/physical-ai-lab/) · [构建记录](https://github.com/xzwsloser/physical-ai-lab/actions) · [维护规范](AGENTS.md) · [架构](docs/development.md)

## 本地运行

使用 Node 26 和 npm。在装有 nvm 的环境可先运行 `nvm install`。

```sh
npm ci
npm run dev
```

打开终端给出的地址，默认 http://localhost:4321/ 。按 Ctrl+C 停止。完整验证和预览使用以下命令。

```sh
npm run check
npm run test
npm run build
npm run verify:dist
npm run preview
```

## 写一篇笔记

```sh
cp templates/note.md src/content/notes/robot-kinematics.md
```

将 slug 改为 `robot-kinematics`，填写标题、摘要、带引号的实际日期及标签，如 `[robotics, kinematics]`。正文从二级标题开始。确认公开后把 draft 改为 false，再运行校验。提交并推送 main 后由工作流发布。草稿的源码和 public 中的文件始终可能公开。

|模板|目录|补充字段|
|---|---|---|
|note|src/content/notes|可选 topic|
|daily|src/content/daily|文件名和 slug 均使用记录日期|
|paper|src/content/papers|reading、completed 或 revisit，可加作者和论文链接|
|experiment|src/content/experiments|唯一 experimentId 和 planned、running、completed、failed 或 blocked|
|project|src/content/projects|planned、active、completed 或 archived，可填仓库、项目页和论文链接|

站内使用 `[日志](/notes/daily/2026-01-01/)` 形式，不写部署前缀。图片放在 `public/media/集合/slug/`，路径从 /media/ 写起。支持数学公式、代码复制与折叠、Mermaid、表格和任务列表。项目说明填写在 summary 中。站点资料集中在 `src/config/site.ts`。

## Pages 与排错

在 [Settings → Pages](https://github.com/xzwsloser/physical-ai-lab/settings/pages) 中将 Source 设为 GitHub Actions。推送 main 或从 Actions 手动运行 Pages。PR 仅检查。项目路径按仓库名推导，根站仓库自动省略前缀。自定义域名可在 Actions Variables 设置 SITE_URL 为完整 origin，BASE_PATH 为 / 或 /子路径。

```sh
export SITE_URL=https://xzwsloser.github.io BASE_PATH=/physical-ai-lab
npm run build && npm run verify:dist
npm run preview
```

- 空集合可能输出 Astro 警告。找不到文章时检查 draft、文件名、日期引号和集合路径。
- 资源 404 时检查文件大小写、媒体路径、Pages 发布源和 BASE_PATH。构建与检查需使用同一组变量。回到根路径时运行 `unset SITE_URL BASE_PATH`。
- 检查失败先查看 Actions 中的具体步骤。回滚时在 main 运行 `git revert <出错提交的哈希>`，验证后 `git push origin main`。重新运行旧工作流无法撤销仓库变更。
