---
'@lh-ui/vue3': minor
---

新增 `LhIndexBar` 索引栏组件（新组件族批次 1 收尾件，三件套）：

- **组件**：`LhIndexBar`（侧栏 + 内容滚动区）+ `LhIndexBarGroup`（锚点分组，
  prop `index`）+ `LhIndexBarItem`（普通条目）
- **能力**：点击 / 触摸侧栏定位分组（scrollTo）、scroll-spy 激活联动、
  分组头 sticky 吸顶（sticky-offset-top 计入偏移）、激活索引高亮
  （highlight-color）、item 插槽自定义索引项、触摸提示气泡
- scroll-spy 换算（`resolveActiveIndex`）与触摸换算（`hitIndexBar`）消费
  `@lh-ui/share/core/index-bar` 纯逻辑；本端只写 DOM 测量 + scrollTo 胶水
- 同批顺带修复 registry 显式清单漏登 LhSearch / LhPullRefresh、
  侧边栏数据源漏登 search / pull-refresh 两个遗留缺口
- 单测 10 例（jsdom 桩 getBoundingClientRect 模拟布局）；docs 页同步
