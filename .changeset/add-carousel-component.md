---
'@lh-ui/vue3': minor
---

新增 Carousel 轮播组件（新组件族批次 1，移动增强族首件）：触摸拖拽（位移 20% 页宽 /
速度 0.5px/ms 双阈值翻页）、自动轮播（hover 与拖拽期间暂停，非 loop 到末页自停）、
循环回绕与边界钳制两种模式、dots 指示器（bottom / overlay 两形态）与桌面箭头；
方向键 ←/→ 翻页。页序数学全部在 `@lh-ui/share/core/carousel`
（normalizePageIndex / nextPageIndex / resolveSwipeTarget / stepAutoplay），
样式来自 share `styles/carousel`。
