---
'@lh-ui/vue3': minor
---

新增 Chart 统计图组件：零第三方依赖的纯 SVG 统计图（折线 / 柱状 / 面积 / 饼 / 环）。

- 底层为框架无关渲染引擎 `@lh-ui/share/core/chart`（`createChart` 命令式 API），vue3 端为薄封装，vue2 / react 端可复用引擎
- 序列色走 `--lh-chart-series-*` CSS 变量，明暗主题与 ConfigProvider 组件级覆盖自动联动
- 内置类目吸附 tooltip、可点击图例（legend-change 事件）、堆叠 / 平滑 / 圆角柱、空态与加载遮罩
- 无障碍：role=img + 视觉隐藏数据表 + 可键盘操作的图例按钮；按需引入下不用图表零体积成本
