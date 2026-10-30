---
'@lh-ui/vue3': patch
---

修复文档站 es / fr / ru 首页 frontmatter：多处 `details` 明文标量含「冒号+空格」（如 `Tree-shaking: importa`、`Chine : l'indigo`、`ConfigProvider: несколько`），gray-matter 解析失败会导致 vitepress 构建中断。给这些值加上双引号（与其它语言首页的既有写法一致）。
