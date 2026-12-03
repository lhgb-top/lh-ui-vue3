---
'@lh-ui/vue3': minor
---

新增批次 4 新组件族五件（移动导航与编码族，全部走 `@lh-ui/share/core` 纯函数 + 本仓 vue 薄壳）：

- **Navbar 顶部导航栏**：中间标题 + 左右操作区（文字 / 图标可同显）、`bordered` /
  `fixed` / `placeholder`、title/left/right 三槽；点击抛 `left-click` / `right-click`，
  左侧按钮读屏文案走 locales「返回」
- **Tabbar 底部标签栏**：受控 `modelValue`（非受控内部态回退）、`items` 图标 /
  激活图标、角标（数字溢出 99+ / 圆点 / badge 优先于 dot）、禁用项、fixed +
  占位 + 安全区；点击抛 `select` / `update:modelValue`（不集成路由）
- **ActionSheet 动作面板**：底部动作菜单，相邻同 `group` 划组、禁用项、
  `danger` 危险色与自定义色、取消按钮（locales 文案兜底）；显隐走受控
  `modelValue`，遮罩与弹层栈复用本仓 overlay 体系（Esc 只关栈顶、锁滚动、
  焦点圈，同 dialog 口径）
- **NoticeBar 公告栏**：跑马灯播报，滚动几何全用 core 纯函数（拆行 / 溢出判定 /
  速率换算时长 / 无缝循环复制份数），渲染层 web 优先 CSS animation
  （@keyframes 平移 -50% 无缝循环）+ rAF 兜底；多行逐条滚动并抛 `replay`
- **Barcode 条形码**：web 端 SVG path 形态（对齐 qrcode 组件），自研纯 JS 编码器
  零第三方依赖，CODE128（A/B/C 子集自动择优 + mod 103 校验位）与 EAN-13
  （12 位补校验位 / 13 位校验）；空值与不可编码输入降级空态不抛错

同步更新：双注册（`packages/components/index.ts` + `src/index.ts`）、registry
spec 预期清单、首页组件总览数据源；五件各附 9-12 例组件单测
（`tests/components/`，全量回归 1106 例通过）；文档站新增五页中文文档 +
八语言（en / zh-TW / ja / ko / es / ar / fr / ru）全量镜像与侧边栏登记。
