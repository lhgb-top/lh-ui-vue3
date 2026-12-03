---
'@lh-ui/vue3': minor
---

新增 PullRefresh 下拉刷新组件（新组件族批次 1 第四件）：

- **形态**：touch 手势状态机（pulling → loosing → loading → success），
  位移阻尼换算（dampenPull：阈值内 1:1 跟手、超阈值 0.5 倍收敛）与顶判定
  （scrollTop 非 0 让位滚动）全部消费 `@lh-ui/share/core/pull-refresh` 纯逻辑
- **事件**：refresh（过阈值释放触发）+ update:modelValue（v-model 回写）；
  外部置 modelValue=false 进入 success 短暂提示（500ms）后自动复位
- **Slots**：default（内容）+ head（自定义头部，作用域参数 { state }）
- 文案未传走语言包 pullRefresh.*（十语言包已同步）；aria-busy 无障碍；
  桌面降级登记：鼠标拖拽不做，命令式触发直接置 modelValue=true
- 附 docs 页（含可交互 demo）与单测 10 例
