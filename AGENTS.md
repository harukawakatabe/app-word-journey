# 词旅项目约定

- 用户明确要求尽量避免部署到 GPT/ChatGPT 的 `chatgpt.site` 域名，原因是每次访问验证麻烦。不要因 Sites 插件默认流程再次发布到该域名。
- 本项目当前授权的部署目标是 SSH 别名 `mainland`，域名 `app-workjourney.shawlab.top`。使用静态构建与独立 Nginx 站点配置，修改前核对已有目录与配置。
- 页面使用蓝灰色系。词条卡片使用适度缩短的完整竖屏手机框架，必要的手机屏幕内部滚动交互保留。中英文名称并排；说明标签和值左右对齐，字段之间不画分隔线，长内容自然换行且不截断；重复简述与“何时使用”合并。卡片包含名称、中英文、简述、常见别名、何时使用、怎么描述；Prompt 默认收起，展开入口与有无障碍名称的纯图标复制按钮始终可见。详情页四个说明字段在前，Prompt 在后。
- `site/` 为前端源码仓库，`site/dist/` 为生产构建目录；根目录 `docs/deployment.json` 记录当前部署。

- 新增英文别名是可选增强：只有完整放进同一行时才在卡片显示，不撑高卡片；原有别名不截断，详情与搜索保留完整别名。

<!-- BEGIN auto-commit-hook convention -->
## 提交规范（auto-commit-hook）

> 由 `auto-commit-hook` 注入；模板在 `~/shaw/agents/hooks/auto-commit-hook/rules/`，改这里不会同步回模板。

- **按批按主题主动提交**：完成一组有意义的修改（一个功能、一类修复、一次重构、一组文档更新）后，主动 commit——用 conventional 前缀（`feat:` / `fix:` / `chore:` / `refactor:` / `docs:` / `style:`）开头，简述本次改动主题；多个要点用「- 」列表补充「新增/修改/删除」了什么。无关改动拆成多个 commit；同一主题的关联改动不要人为拆散。
- **auto-commit hook 只是兜底**：Codex 的 `Stop` hook 在**每轮回答结束时**若仍有未提交改动，会调用 `scripts/session-commit.sh` 用通用 `chore(auto)` 兜底提交一次、不 push——它是安全网而非常规提交手段，message 看不出主题，别依赖它。主动按主题提交才是正事。hook 首次加载或内容变化后需在客户端审查并信任。
- **改一批再结束任务，不要改一点停一点**：每完成一个主题就主动提交，避免多个主题堆在一个未提交状态、最后被兜底成一个通用 commit。
<!-- END auto-commit-hook convention -->
