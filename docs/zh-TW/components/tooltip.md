# Tooltip 提示

文字提示元件，用於滑鼠懸停時顯示額外資訊。

## 基礎用法

<DemoBlock title="基礎用法">
  <div class="demo-row">
    <LhTooltip content="這是一個提示資訊">
      <LhButton>懸停顯示提示</LhButton>
    </LhTooltip>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhTooltip, LhButton } from '@lh-ui/vue3'
</script>

<template>
  <!-- 基礎用法 -->
  <LhTooltip content="這是一個提示資訊">
    <LhButton>懸停显示提示</LhButton>
  </LhTooltip>
</template>
```

```vue options
<script>
import { LhTooltip, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhTooltip, LhButton },
}
</script>

<template>
  <!-- 基礎用法 -->
  <LhTooltip content="這是一個提示資訊">
    <LhButton>懸停显示提示</LhButton>
  </LhTooltip>
</template>
```

## 不同位置

<DemoBlock title="不同位置">
  <div class="demo-row">
    <LhTooltip content="上方提示" placement="top">
      <LhButton>上</LhButton>
    </LhTooltip>
    <LhTooltip content="下方提示" placement="bottom">
      <LhButton>下</LhButton>
    </LhTooltip>
    <LhTooltip content="左側提示" placement="left">
      <LhButton>左</LhButton>
    </LhTooltip>
    <LhTooltip content="右側提示" placement="right">
      <LhButton>右</LhButton>
    </LhTooltip>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- 上 -->
  <LhTooltip content="上方提示" placement="top">
    <LhButton>上</LhButton>
  </LhTooltip>
  <!-- 下 -->
  <LhTooltip content="下方提示" placement="bottom">
    <LhButton>下</LhButton>
  </LhTooltip>
  <!-- 左 -->
  <LhTooltip content="左側提示" placement="left">
    <LhButton>左</LhButton>
  </LhTooltip>
  <!-- 右 -->
  <LhTooltip content="右側提示" placement="right">
    <LhButton>右</LhButton>
  </LhTooltip>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- 上 -->
  <LhTooltip content="上方提示" placement="top">
    <LhButton>上</LhButton>
  </LhTooltip>
  <!-- 下 -->
  <LhTooltip content="下方提示" placement="bottom">
    <LhButton>下</LhButton>
  </LhTooltip>
  <!-- 左 -->
  <LhTooltip content="左側提示" placement="left">
    <LhButton>左</LhButton>
  </LhTooltip>
  <!-- 右 -->
  <LhTooltip content="右側提示" placement="right">
    <LhButton>右</LhButton>
  </LhTooltip>
</template>
```

## 自訂延遲

<DemoBlock title="自訂延遲">
  <LhTooltip content="延遲 1 秒顯示" :show-after="1000">
    <LhButton>延遲提示</LhButton>
  </LhTooltip>
  <LhTooltip content="進入 300ms 後顯示，移出 500ms 後隱藏" :open-delay="300" :close-delay="500">
    <LhButton>open-delay / close-delay</LhButton>
  </LhTooltip>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhTooltip, LhButton } from '@lh-ui/vue3'
</script>

<template>
  <!-- 延遲 1s 顯示 -->
  <LhTooltip content="延遲 1 秒顯示" :show-after="1000">
    <LhButton>延迟提示</LhButton>
  </LhTooltip>
  <!-- open-delay / close-delay -->
  <LhTooltip content="進入 300ms 後顯示，移出 500ms 後隱藏" :open-delay="300" :close-delay="500">
    <LhButton>open-delay / close-delay</LhButton>
  </LhTooltip>
</template>
```

```vue options
<script>
import { LhTooltip, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhTooltip, LhButton },
}
</script>

<template>
  <!-- 延遲 1s 顯示 -->
  <LhTooltip content="延遲 1 秒顯示" :show-after="1000">
    <LhButton>延迟提示</LhButton>
  </LhTooltip>
  <!-- open-delay / close-delay -->
  <LhTooltip content="進入 300ms 後顯示，移出 500ms 後隱藏" :open-delay="300" :close-delay="500">
    <LhButton>open-delay / close-delay</LhButton>
  </LhTooltip>
</template>
```

## 國際化

提示文字可以透過 `LhConfigProvider` 配合語言包實現國際化切換。

<DemoBlock title="國際化">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTooltip :content="locale === 'zh-CN' ? '中文提示' : 'English Tooltip'">
      <LhButton>Tooltip</LhButton>
    </LhTooltip>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切換英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhTooltip, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
</script>

<template>
  <!-- 透過 ConfigProvider 切換語言包 -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTooltip :content="locale === 'zh-CN' ? '中文提示' : 'English Tooltip'">
      <LhButton>Tooltip</LhButton>
    </LhTooltip>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切換英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhTooltip, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhTooltip, LhButton },
  data() {
    return {
      locale: 'zh-CN',
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- 透過 ConfigProvider 切換語言包 -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTooltip :content="locale === 'zh-CN' ? '中文提示' : 'English Tooltip'">
      <LhButton>Tooltip</LhButton>
    </LhTooltip>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切換英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

## sx 快速版面配置

透過 `sx` 屬性快速調整觸發器根元素的間距與尺寸，無需編寫額外 CSS。

<DemoBlock title="sx 間距版面配置">
  <LhTooltip content="sx 作用於觸發器根元素" :sx="{ mt: 2, ml: 2 }">
    <LhButton type="primary">上方間距 2，左側間距 2</LhButton>
  </LhTooltip>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhTooltip, LhButton } from '@lh-ui/vue3'
</script>

<template>
  <!-- sx 間距版面配置 -->
  <LhTooltip content="sx 作用於觸發器根元素" :sx="{ mt: 2, ml: 2 }">
    <LhButton type="primary">上方间距 2，左侧间距 2</LhButton>
  </LhTooltip>
</template>
```

```vue options
<script>
import { LhTooltip, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhTooltip, LhButton },
}
</script>

<template>
  <!-- sx 間距版面配置 -->
  <LhTooltip content="sx 作用於觸發器根元素" :sx="{ mt: 2, ml: 2 }">
    <LhButton type="primary">上方间距 2，左侧间距 2</LhButton>
  </LhTooltip>
</template>
```

> sx 基於 `8px` 基準：`mt: 2` → `marginTop: 16px`，`ml: 2` → `marginLeft: 16px`。完整屬性請參考 [sx 快速版面配置](/zh-TW/guide/theme-customization#sx-快速版面配置)。

## 觸發方式與狀態

透過 `trigger` 指定觸發方式；`disabled` 停用提示；`manual` 配合 `visible` 手動控制顯示；`hideAfter` 控制延遲隱藏。

<DemoBlock title="觸發方式與狀態">
  <div class="demo-row">
    <LhTooltip content="點選觸發" trigger="click">
      <LhButton>點選觸發</LhButton>
    </LhTooltip>
    <LhTooltip content="聚焦觸發" trigger="focus">
      <LhButton>聚焦觸發</LhButton>
    </LhTooltip>
    <LhTooltip content="已停用的提示" disabled>
      <LhButton type="info" disabled>停用提示</LhButton>
    </LhTooltip>
    <LhTooltip content="手動控制" manual :visible="manualVisible">
      <LhButton @click="manualVisible = !manualVisible">手動切換</LhButton>
    </LhTooltip>
    <LhTooltip content="延遲 1 秒隱藏" :hide-after="1000">
      <LhButton>延遲隱藏</LhButton>
    </LhTooltip>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTooltip, LhButton } from '@lh-ui/vue3'

const manualVisible = ref(false)
</script>

<template>
  <!-- 點選觸發 -->
  <LhTooltip content="點選觸發" trigger="click">
    <LhButton>點選觸發</LhButton>
  </LhTooltip>
  <!-- 聚焦觸發 -->
  <LhTooltip content="聚焦觸發" trigger="focus">
    <LhButton>聚焦觸發</LhButton>
  </LhTooltip>
  <!-- 停用提示 -->
  <LhTooltip content="已停用的提示" disabled>
    <LhButton type="info" disabled>停用提示</LhButton>
  </LhTooltip>
  <!-- 手動控制 -->
  <LhTooltip content="手動控制" manual :visible="manualVisible">
    <LhButton @click="manualVisible = !manualVisible">手动切換</LhButton>
  </LhTooltip>
  <!-- 延遲隱藏 -->
  <LhTooltip content="延遲 1 秒隱藏" :hide-after="1000">
    <LhButton>延迟隐藏</LhButton>
  </LhTooltip>
</template>
```

```vue options
<script>
import { LhTooltip, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhTooltip, LhButton },
  data() {
    return {
      manualVisible: false,
    }
  },
}
</script>

<template>
  <!-- 點選觸發 -->
  <LhTooltip content="點選觸發" trigger="click">
    <LhButton>點選觸發</LhButton>
  </LhTooltip>
  <!-- 聚焦觸發 -->
  <LhTooltip content="聚焦觸發" trigger="focus">
    <LhButton>聚焦觸發</LhButton>
  </LhTooltip>
  <!-- 停用提示 -->
  <LhTooltip content="已停用的提示" disabled>
    <LhButton type="info" disabled>停用提示</LhButton>
  </LhTooltip>
  <!-- 手動控制 -->
  <LhTooltip content="手動控制" manual :visible="manualVisible">
    <LhButton @click="manualVisible = !manualVisible">手动切換</LhButton>
  </LhTooltip>
  <!-- 延遲隱藏 -->
  <LhTooltip content="延遲 1 秒隱藏" :hide-after="1000">
    <LhButton>延迟隐藏</LhButton>
  </LhTooltip>
</template>
```

> `openDelay` / `closeDelay` 分別是 `showAfter` / `hideAfter` 的別名，可按喜好選用。

## 主題與外觀

透過 `effect` 切換明暗主題，`bgColor` 自訂背景色，`maxWidth` 限制最大寬度，`teleportTarget` 指定彈出層掛載位置。

<DemoBlock title="主題與外觀">
  <div class="demo-row">
    <LhTooltip content="深色主題" effect="dark">
      <LhButton>深色主題</LhButton>
    </LhTooltip>
    <LhTooltip content="淺色主題" effect="light">
      <LhButton>淺色主題</LhButton>
    </LhTooltip>
    <LhTooltip content="自訂背景色" bg-color="#5a3fa8">
      <LhButton>自訂背景色</LhButton>
    </LhTooltip>
    <LhTooltip content="這段文字較長，會被 maxWidth 限制在 160px 內自動換行顯示" :max-width="160">
      <LhButton>最大寬度 160px</LhButton>
    </LhTooltip>
    <LhTooltip content="掛載到 #app 的彈出層" teleport-target="#app">
      <LhButton>自訂掛載點</LhButton>
    </LhTooltip>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhTooltip, LhButton } from '@lh-ui/vue3'
</script>

<template>
  <!-- 深色主題 -->
  <LhTooltip content="深色主題" effect="dark">
    <LhButton>深色主題</LhButton>
  </LhTooltip>
  <!-- 淺色主題 -->
  <LhTooltip content="淺色主題" effect="light">
    <LhButton>淺色主題</LhButton>
  </LhTooltip>
  <!-- 自訂背景色 -->
  <LhTooltip content="自訂背景色" bg-color="#5a3fa8">
    <LhButton>自訂背景色</LhButton>
  </LhTooltip>
  <!-- 最大寬度 -->
  <LhTooltip content="這段文字較長，會被 maxWidth 限制在 160px 內自動換行顯示" :max-width="160">
    <LhButton>最大寬度 160px</LhButton>
  </LhTooltip>
  <!-- 自訂掛載點 -->
  <LhTooltip content="掛載到 #app 的彈出層" teleport-target="#app">
    <LhButton>自訂掛載点</LhButton>
  </LhTooltip>
</template>
```

```vue options
<script>
import { LhTooltip, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhTooltip, LhButton },
}
</script>

<template>
  <!-- 深色主題 -->
  <LhTooltip content="深色主題" effect="dark">
    <LhButton>深色主題</LhButton>
  </LhTooltip>
  <!-- 淺色主題 -->
  <LhTooltip content="淺色主題" effect="light">
    <LhButton>淺色主題</LhButton>
  </LhTooltip>
  <!-- 自訂背景色 -->
  <LhTooltip content="自訂背景色" bg-color="#5a3fa8">
    <LhButton>自訂背景色</LhButton>
  </LhTooltip>
  <!-- 最大寬度 -->
  <LhTooltip content="這段文字較長，會被 maxWidth 限制在 160px 內自動換行顯示" :max-width="160">
    <LhButton>最大寬度 160px</LhButton>
  </LhTooltip>
  <!-- 自訂掛載點 -->
  <LhTooltip content="掛載到 #app 的彈出層" teleport-target="#app">
    <LhButton>自訂掛載点</LhButton>
  </LhTooltip>
</template>
```

## Tooltip API

### Props

| 屬性名 | 說明 | 類型 | 預設值 |
|--------|------|------|--------|
| content | 提示內容 | `string` | `''` |
| placement | 提示位置 | `"top" \| "top-start" \| "top-end" \| "bottom" \| "bottom-start" \| "bottom-end" \| "left" \| "left-start" \| "left-end" \| "right" \| "right-start" \| "right-end"` | `'top'` |
| trigger | 觸發方式 | `"hover" \| "click" \| "focus"` | `'hover'` |
| disabled | 是否停用 | `boolean` | `false` |
| manual | 是否手動控制顯示 | `boolean` | `false` |
| visible | 手動控制的顯示狀態 | `boolean` | — |
| showAfter | 延遲顯示時間(ms) | `number` | `0` |
| hideAfter | 延遲隱藏時間(ms) | `number` | `0` |
| openDelay | 延遲顯示時間(ms)，showAfter 的別名 | `number` | — |
| closeDelay | 關閉延遲 | `number` | — |
| effect | 主題 | `"dark" \| "light"` | `'dark'` |
| type | 內建主題色類型（會覆寫 effect 的背景色） | `"primary" \| "success" \| "warning" \| "danger" \| "info"` | — |
| bgColor | 自訂背景色（會覆寫 effect 和 type 的背景色） | `string` | — |
| maxWidth | 最大寬度 | `string \| number` | `'200px'` |
| teleportTarget | Teleport 目標（選擇器或元素，預設 body） | `string \| HTMLElement` | `'body'` |
| themeVars | 元件級主題變數，覆寫 ConfigProvider 設定 | `{ [x: string]: string; }` | — |
| bgPattern | 元件級背景花紋，覆寫 ConfigProvider 設定 | `string` | — |
| sx | sx 快速版面配置屬性（作用於觸發器根元素） | `LhSxProps` | — |

> 注：`trigger` 的 `'click'` 取值當前尚未實現（行為等同 `'hover'`），點選切換將在後續版本提供。

### Slots

| 插槽名 | 說明 |
|--------|------|
| default | 觸發提示的元素（提示正文透過 `content` 屬性設定） |

### Methods

透過 `ref` 可以呼叫元件暴露的方法：

| 方法名 | 說明 |
|--------|------|
| show | 立即顯示提示 |
| hide | 立即隱藏提示 |
| toggle | 切換提示顯示狀態 |

### 無障礙

- 彈出層自帶 `role="tooltip"`；顯示時觸發器根元素自動設定 `aria-describedby` 指向彈出層，隱藏時自動移除，不留懸空引用
- **鍵盤可達**：`hover` / `focus` 觸發方式下，鍵盤焦點進入觸發器（`focusin`）同樣會顯示提示，焦點離開自動隱藏，對齊 WAI-ARIA APG 的 tooltip 模式；`click` 觸發方式不回應焦點
- 觸發器內應放置可聚焦元素（如按鈕、連結），純文字無法被鍵盤聚焦，提示將對鍵盤使用者不可達

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## 類型定義

本元件對外匯出的 TypeScript 類型結構如下（自動提取自 `packages/components/tooltip/src/types.ts` 與 `@lh-ui/share/core/*` 原始碼，點選各條目展開檢視完整定義；屬性說明見上方 Props 表）：

<details id="type-LhTooltipPlacement">
<summary><code>LhTooltipPlacement</code></summary>

```ts
/**
 * Tooltip 類型
 */
export type LhTooltipPlacement = 'top' | 'top-start' | 'top-end' | 'bottom' | 'bottom-start' | 'bottom-end' | 'left' | 'left-start' | 'left-end' | 'right' | 'right-start' | 'right-end'
```

</details>

<details id="type-LhTooltipTrigger">
<summary><code>LhTooltipTrigger</code></summary>

```ts
export type LhTooltipTrigger = 'hover' | 'click' | 'focus'
```

</details>

<details id="type-LhTooltipEffect">
<summary><code>LhTooltipEffect</code></summary>

```ts
export type LhTooltipEffect = 'dark' | 'light'
```

</details>

<details id="type-LhTooltipType">
<summary><code>LhTooltipType</code></summary>

```ts
export type LhTooltipType = 'primary' | 'success' | 'warning' | 'danger' | 'info'
```

</details>

<details id="type-LhTooltipProps">
<summary><code>LhTooltipProps</code></summary>

```ts
/**
 * Tooltip 元件 Props
 */
export interface LhTooltipProps {
  /** 提示文字內容 */
  content?: string
  /** 展示位置 */
  placement?: LhTooltipPlacement
  /** 觸發方式 */
  trigger?: LhTooltipTrigger
  /** 是否停用 */
  disabled?: boolean
  /** 是否手動控制顯示 */
  manual?: boolean
  /** 手動控制的顯示狀態 */
  visible?: boolean
  /** 延遲顯示時間(ms) */
  showAfter?: number
  /** 延遲隱藏時間(ms) */
  hideAfter?: number
  /** 延遲顯示時間(ms)，showAfter 的別名 */
  openDelay?: number
  /** 關閉延遲 */
  closeDelay?: number
  /** 主題 */
  effect?: LhTooltipEffect
  /** 內建主題色類型（會覆寫 effect 的背景色） */
  type?: LhTooltipType
  /** 自訂背景色（會覆寫 effect 和 type 的背景色） */
  bgColor?: string
  /** 最大寬度 */
  maxWidth?: string | number
  /** Teleport 目標（選擇器或元素，預設 body） */
  teleportTarget?: string | HTMLElement
  /** 元件級主題變數，覆寫 ConfigProvider 設定 */
  themeVars?: Record<string, string>
  /** 元件級背景花紋，覆寫 ConfigProvider 設定 */
  bgPattern?: string
  /** sx 快速版面配置屬性（作用於觸發器根元素） */
  sx?: LhSxProps
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'
// 頁面級宣告：即時 DemoBlock 的手動控制範例依賴此狀態
const manualVisible = ref(false)
const locale = ref('zh-CN')
</script>
