---
'@lh-ui/vue3': minor
---

新增 List 滚动列表组件（新组件族批次 1 第二件）：触底判定与状态机
（idle → loading → finished / error，error 优先展示）全部消费
`@lh-ui/share/core/list`（resolveListState / isListScrolledToBottom /
shouldListLoadMore / resolveListShowEmpty）；web 端自动探测最近可滚动祖先
（无则 window），rAF 节流一帧一查，immediateCheck 默认开（首屏即满屏场景）；
loading 指示复用 spinner；error 底部重试入口回写 update:error 并重发 load；
finished 文案走语言包 `list.finished`（十语言同步新增）。

另修 rollup 构建的 share 解析路径：样式别名与 UMD 全量打入的 JS 解析改为
**同级 share 仓优先（存在性守卫）+ node_modules 回退**——家族布局下已发布的
npm 产物滞后于兄弟仓源码（新组件 core / styles 未随版）时构建报 ENOENT，
对齐家族「共享库本地链接」最高约束；CI 单仓 clone 行为不变。
