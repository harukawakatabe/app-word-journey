# Auto Commit Hook 安装记录

来源：`/Users/cathy/shaw/agents/hooks/auto-commit-hook`。

安装命令：

```sh
bash ~/shaw/agents/hooks/auto-commit-hook/install.sh /Users/cathy/shaw/project/self/word-journey/site
```

安装位置是实际 Git 根目录 `site/`，包含 Claude Code、Codex、Cursor 的项目配置和提交规范；`scripts/session-commit.sh` 是到集中脚本的绝对软链。集中库改动后可重跑安装器同步规范。

本地外层工作区 `word-journey/` 不是 Git 仓库，因此额外在它的 `.codex/hooks.json` 配置了进入 `site/` 再调用中心脚本的桥接命令，避免当前 Codex 聊天在外层目录结束时找不到仓库。

首次加载或 Hook 内容变化后，按客户端提示审查并信任。安装文件不等同当前已打开聊天完成加载或信任；在新的机器 clone 后需要先安装集中库并重跑安装器，恢复软链。

日常按主题主动提交。Hook 检测到未提交修改时，仅用 `chore(auto)` 在本地兜底提交，不 push；本次推送由用户明确授权后执行。
