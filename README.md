# 词旅 · APP 篇

面向 Vibe Coding 与产品经理新手的 C 端手机 APP 组件与交互学习网站，覆盖 iOS 和 Android，保留六站旅程、词典与八节小课。

正式站点：[打开 APP 版词旅](https://app-workjourney.shawlab.top/)，部署于 mainland，无需 GPT 验证。发布状态与源码版本见 `deploy/README.md`，新版验收记录见 `docs/verification-v8.json`。

## 本地运行

无需安装依赖。使用 Node.js 运行：

```sh
npm run dev
```

打开终端打印的 Local 地址。服务器使用操作系统分配的空闲端口；也可以通过 `WORD_JOURNEY_PORT=指定端口 npm run dev` 固定端口。

```sh
npm run check
npm run build
```

`dist/` 是可直接部署的静态网站。使用 hash 路由，静态托管无需额外配置页面回退。

## 学习内容

当前包含 234 条词条、29 类内容，保留六站旅程和八节小课。新增“页面与流程”入口，收录 19 个常见页面、4 种页面跳转模式及 8 条典型任务流程。完整页面收录于“抵达”站，页面跳转收录于“引路”站。

说明卡片使用紧凑的完整竖屏 APP；中英文名称并排，常见别名、何时使用与怎么描述采用标签在左、内容在右的紧凑布局，长内容自然换行且完整显示。英文别名按需补充，只在同一行放得下时显示；详情和搜索保留完整别名。Prompt 默认收起，复制图标始终可见；必要的手机内部滚动用于演示真实交互。

已走查 234 个词条和 8 条流程：定点新增 21 个别名，纠正 3 处易混叫法，在 53 个相关词条中补充 48 个常见缩写／工作用语。PDP、RTE 等等价名称保留在别名；POI、3DS、SSO、i18n 等相关概念在详情中解释全称、适用范围并附参考。词典和全局搜索均支持这些说法，流程页有直达解释的入口。

35 个相关词条详情内置流程导航：右侧仅保留一个悬浮图标，不占正文行列；悬停、点击或键盘展开约 224px 宽的纵向步骤，支持固定展开并在点击步骤后保留流程上下文。共享多个流程的词条可切换路径，当前步骤高亮；详情 AI Prompt 默认展开，可收起，收起后仍能复制当前平台与语言的完整内容。

## 项目结构

- `src/app.js`：页面、搜索、筛选、分页、收藏、学习进度与路由。
- `src/data.js` 和 `terms-*.js`：六站、分类、词条和 Prompt。
- `src/demos.js`、`demo-views.js`、`demo-styles.js`：隔离的 Web Component 演示与交互状态。
- `src/terms-pages.js`、`page-examples.js`：完整页面、任务流程与导航历史教学。
- `src/demo-*-refinements.js`：分组的交互改进与状态处理。
- `src/detail-flow.js`：详情内流程导航、路径切换与固定状态。
- `src/work-terms.js`：常见缩写、相关概念、语义校正与流程关联。
- `src/lessons.js`：八节完整小课、理解题与练习。
- `scripts/check.mjs`：内容、演示与内部链接检查。
- `scripts/browser-check.js`：真实浏览器验收脚本，由浏览器桥接执行。
- `docs/content-coverage.json`：原站全部词条的教学迁移去向；非跨平台组件等价表。

## 内容与边界

组件、交互模式和系统能力分别标注。相册、相机、录音、定位、权限、分享、支付与 AI 回复使用明确标注的本地教学模拟，不连接真实系统服务。收藏、学习标记和部分草稿保存在当前浏览器，可以在“关于与演示边界”中清除。

学习结构与视觉方向参考 [原版词旅](https://journey.zuoxue.com/)。APP 词条、案例、课程正文和演示为本项目重新编写。平台参考使用 Apple HIG 与 Android 官方文档；系统行为仍需按目标设备和版本验证。

## 部署偏好

本项目使用 mainland 的独立 Nginx 静态站点，不再走 ChatGPT Sites 发布流程。旧平台配置仅作为历史记录保存在 `docs/previous-chatgpt-hosting.json`，不会用于发布。部署入口和目录见 `deploy/README.md`。

## 自动提交 Hook

使用集中库 `~/shaw/agents/hooks/auto-commit-hook`；运行脚本通过绝对软链引用，不复制维护。安装与客户端信任步骤见 [安装记录](docs/auto-commit.md)。每完成一个主题主动提交；兜底 Hook 只提交到本地，不自动推送。
