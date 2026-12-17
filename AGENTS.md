# Physical AI Lab 内容维护规则

只处理用户明确提供或指定的材料。飞书原始导出暂存于忽略的 `intake/`，不扫描其他目录。仓库公开，草稿、附件和 Git 历史都可能被阅读。未经授权的内容留在本地，不提交。先检查工作区，保留已有改动，只使用 main。

## 内容归档

- 知识推导进 notes，每日进度进 daily，论文分析进 papers，亲手实验进 experiments，独立工程入口进 projects。按 templates 中相应模板写入 src/content 下的集合。只改 Markdown 和必要的媒体，不维护手工索引。
- 日期使用上海当地日历，双引号包裹 YYYY-MM-DD。首次 date 保留，修订增加 updated。文件名等于 slug 加 .md，英文小写、数字和单连字符。daily 每天一个文件，以日期命名，同日合并。notes 不使用 daily 作为 slug。
- 保留个人观点、疑问、失败和不确定性。区分原论文结论、个人判断和实测数据。没有核实的元信息、数值和链接不填。实验 ID 全局唯一，记录环境、数据版本、参数、命令和实际结果。未运行用 planned，失败用 failed。项目仅填写真实可公开的外链。
- 日志概括当天进展并链接详细条目，使用逻辑路径，如 `[笔记](/notes/robot-control/)`。仅链接存在的公开目标。正文从 H2 开始，H3 分节。用 GFM、KaTeX 和 mermaid 围栏，不使用原始 HTML、脚本或图表配置。
- 只迁移获准公开的素材到 public/media/<集合>/<slug>/，用 `![说明](/media/notes/robot-control/arm.webp)` 引用，注明来源和授权。缺图报告具体文件。不得提交论文全文、未公开资料、密钥、权重、原始录像和数据集。
- 发布前复核来源、隐私与事实，确认允许公开后设置 draft 为 false。运行 README 的校验命令并检查 git diff 与新增文件。报告实际验证结果及未验证项。
