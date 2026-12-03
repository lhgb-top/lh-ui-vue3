---
'@lh-ui/vue3': minor
---

新增 `LhQrcode` 二维码组件（新组件族批次 2 末件，与 image-preview /
circle-progress / highlight 同批）：

- **能力**：`value` 编码文本（UTF-8 支持中文）、`level` 纠错级别
  （`L` / `M` / `Q` / `H`，默认 `M`）、`version`（1-40，0 = 自动选最小可容纳版本）、
  `margin` 静默区模块数（默认 4）、`color` 模块前景色（未传走令牌）、
  `bgColor` 背景色（未传不绘制背景 rect）、`size` 渲染像素尺寸（默认 120）、
  `label` 无障碍可达名称
- **形态（web 三端统一 SVG）**：根节点 `span.lh-qrcode`（`role="img"` +
  `aria-label`，默认「二维码」），内含背景 rect（`bgColor` 若传）与
  `<path>`（`qrcodeToSvgPath` 深色模块串，坐标含静默区偏移）；
  `viewBox` = 模块数 + 两侧静默区，任意尺寸等比缩放不失真
- **健壮性**：矩阵经 `computed` 派生；空 `value` 与超容量异常
  （`encodeQrcode` 抛错）一律 `try/catch` 兜底——`console.warn` 记录并降级为
  空态（不渲染 svg），绝不让编码错误冒泡到渲染层
- 编码 / path 生成全部消费 `@lh-ui/share/core/qrcode` 自研纯 JS 编码器
  （零第三方依赖，v1-40 全支持，自动掩码择优），本仓只写响应式胶水；
  样式消费 `@lh-ui/share/styles/qrcode`（BEM `lh-qrcode`）
- docs 页同步登记（数据展示分组，紧随 CircleProgress）；无事件 / 无插槽，
  纯展示组件；单测 14 例
