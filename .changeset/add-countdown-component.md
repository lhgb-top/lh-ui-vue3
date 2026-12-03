---
'@lh-ui/vue3': minor
---

新增 Countdown 倒计时组件（新组件族批次 3 打样，全血脉首件）：墙钟差值驱动
（后台切换不漂移），受控直显（v-model，不自驱动）与非受控自走（time + autoStart）
双模式；格式化令牌 `DD/HH/mm/ss/S`（无 DD 时 HH 承载总小时数）；pause 保留剩余、
reset 重启；纯逻辑在 `@lh-ui/share/core/countdown`（splitDuration /
parseCountdownFormat / formatCountdown / computeRemaining），样式来自 share
`styles/countdown`（tabular-nums 等宽数字防抖版）。
