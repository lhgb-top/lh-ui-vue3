---
'@lh-ui/vue3': patch
---

`exports` 新增 `./es/*` 子路径（types/import/require 三条件），开放按组件目录的按需引入：

```ts
import LhButton from '@lh-ui/vue3/es/button'
import '@lh-ui/vue3/style-css/button'
```

此前按需引入只能「从包根具名导入组件 + 单独引样式」，但 `es/index.js` 是**单文件内联 barrel**（58 个组件全部打包在同一文件里，无 `export ... from './xxx'` 重导出），消费侧 bundler 无法对根路径具名导入做 tree-shaking —— 文档宣传的 Tree-shaking 实际不成立，全量注册的站点被迫打包全部组件（风默文学站 JS/JS 全量 CSS 约 1.5MB）。

补 `./es/*` 后，`import X from '@lh-ui/vue3/es/<组件>'` 走每个组件自包含的 `es/<组件>/index.js`（12–16KB，仅依赖 vue 与 `@lh-ui/share`，无跨组件 import，自带 `.install()` 与 `index.d.ts`），真正实现按需打包。已验证：@fengmo/literature 改造后静态资源总量 4.4MB → 3.1MB（CSS 1519KB → 302KB，其中 lh-ui 全量 CSS 834KB → 16 个用到的组件 225KB）。
