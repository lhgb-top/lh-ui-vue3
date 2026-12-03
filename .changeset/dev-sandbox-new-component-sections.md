---
'@lh-ui/vue3': minor
---

dev 沙箱单页（dev/app.vue）补齐 14 个新组件族的冒烟区：Carousel 轮播、Countdown 倒计时、
List 触底加载、Search 搜索、PullRefresh 下拉刷新、IndexBar 索引栏、Watermark 水印、
Ellipsis 文本省略、Highlight 关键词高亮、CircleProgress 环形进度、ImagePreview 图片预览、
Qrcode 二维码、Signature 签名、FloatingPanel 浮动面板。每族 2-4 个可交互代表用法，
配套响应式状态与事件处理追加至 playground 数据区，样式按字母序补齐
`@lh-ui/share/styles/<name>` 导入（dev 沙箱内部变更，不影响库产物 API）。
