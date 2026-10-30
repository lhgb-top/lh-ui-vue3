---
'@lh-ui/vue3': patch
---

# 对齐家族发包脚本命名

- 新增 `scripts/push-release.mjs`：本地六步发版链补上「推 master + tag 到 GitHub」这一环（原仅依赖 CI 自动通道）
- `package.json` 补 `release`（= changeset publish）与 `release:push`（= 推 tag 脚本），对齐 docs/发包流程.md §一.4 的全家族统一脚本命名
