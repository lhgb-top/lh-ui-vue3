# 快速開始

## 建立一個 Vue 3 專案

```bash
# 使用 pnpm 建立 Vite 專案
pnpm create vite my-app --template vue-ts
cd my-app
```

## 安裝 @lh-ui/vue3

```bash
pnpm add @lh-ui/vue3
```

## 完整引入（main.ts）

```ts
import { createApp } from 'vue'
import App from './App.vue'
import LhUiPlus from '@lh-ui/vue3'
import '@lh-ui/vue3/dist/index.css'

const app = createApp(App)
app.use(LhUiPlus)
app.mount('#app')
```

## 使用元件

```vue
<script setup lang="ts">
</script>

<template>
  <div>
    <LhButton type="primary">主要按钮</LhButton>
    <LhButton type="success">成功按钮</LhButton>
    <LhButton type="warning">警告按钮</LhButton>
    <LhButton type="danger">危险按钮</LhButton>
    <LhButton type="info">信息按钮</LhButton>
  </div>
</template>
```

## 全域設定與主題

`LhConfigProvider` 提供全域設定（語言、尺寸）與主題變數（`themeVars`），各自以獨立 prop 傳入：

```vue
<script setup lang="ts">
import { zhCN } from '@lh-ui/vue3'
</script>

<template>
  <LhConfigProvider
    :locale="zhCN"
    size="medium"
    :theme-vars="{ 'primary-color': '#5B8C5A' }"
  >
    <LhButton type="primary">国风按钮</LhButton>
  </LhConfigProvider>
</template>
```

- `locale`：語言包，從套件根路徑具名匯入（`zhCN` / `enUS`）。
- `size`：全域尺寸，可選 `small` / `medium` / `large` / `mini`。
- `themeVars`：主題變數，鍵名可省略 `--lh-` 前綴。預設主題可用 `useLhPresetTheme` 一鍵切換，詳見[預設主題](/zh-TW/guide/themes)。

## 在線範例

以下演示了 lh-ui-plus 的基本使用效果：

<DemoBlock>
  <div class="demo-row">
    <LhButton type="primary">主要按鈕</LhButton>
    <LhButton type="success">成功按鈕</LhButton>
    <LhButton type="warning">警告按鈕</LhButton>
    <LhButton type="danger">危險按鈕</LhButton>
    <LhButton>預設按鈕</LhButton>
  </div>
  <div class="demo-row" style="margin-top: 12px;">
    <LhButton type="primary" plain>樸素按鈕</LhButton>
    <LhButton type="primary" round>圓角按鈕</LhButton>
    <LhButton type="primary" circle>圓</LhButton>
    <LhButton type="primary" loading>載入中</LhButton>
    <LhButton type="primary" disabled>停用</LhButton>
  </div>
</DemoBlock>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
