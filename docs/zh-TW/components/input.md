# Input 輸入框

輸入框元件，支援文字輸入、密碼、字數統計等功能。

## 基礎用法

<DemoBlock title="基礎用法">
  <LhInput v-model="demoInput1" placeholder="請輸入內容" style="width: 100%; max-width: 300px" />
  <div style="margin-top: 8px; color: var(--vp-c-text-2); font-size: 14px;">
    目前值: {{ demoInput1 }}
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- 基礎輸入框 -->
  <LhInput v-model="value" placeholder="請輸入內容" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- 基礎輸入框 -->
  <LhInput v-model="value" placeholder="請輸入內容" />
</template>
```

## 不同類型

<DemoBlock title="不同類型">
  <div class="demo-row">
    <LhInput v-model="demoInput2" placeholder="文字輸入" style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput3" type="password" placeholder="密碼輸入" show-password style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput4" placeholder="可清空輸入" clearable style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const password = ref('')
const clearable = ref('已填充')
</script>

<template>
  <LhInput v-model="text" placeholder="文字輸入" />
  <LhInput v-model="password" type="password" placeholder="密碼輸入" show-password />
  <LhInput v-model="clearable" placeholder="可清空輸入" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      text: '',
      password: '',
      clearable: '已填充',
    }
  },
}
</script>

<template>
  <LhInput v-model="text" placeholder="文字輸入" />
  <LhInput v-model="password" type="password" placeholder="密碼輸入" show-password />
  <LhInput v-model="clearable" placeholder="可清空輸入" clearable />
</template>
```

## 停用狀態

<DemoBlock title="停用狀態">
  <LhInput v-model="demoInput5" disabled placeholder="停用輸入框" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" disabled placeholder="停用輸入框" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" disabled placeholder="停用輸入框" />
</template>
```

## 字數統計

<DemoBlock title="字數統計">
  <LhInput v-model="demoInput6" :maxlength="10" show-word-limit placeholder="最多 10 個字" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="最多 10 個字" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="最多 10 個字" />
</template>
```

## 插槽

<DemoBlock title="前後綴插槽">
  <div class="demo-row">
    <LhInput v-model="demoInput7" style="flex: 1 1 180px; max-width: 260px">
      <template #prefix>🔍</template>
    </LhInput>
    <LhInput v-model="demoInput8" style="flex: 1 1 180px; max-width: 260px">
      <template #suffix>unit</template>
    </LhInput>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>unit</template>
  </LhInput>
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>unit</template>
  </LhInput>
</template>
```

## 自訂主題

<DemoBlock title="自訂主題">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="青花瓷輸入框" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
  'bg-color': '#F0F4F8',
}
</script>

<template>
  <!-- 透過 theme-vars 自訂主題變數 -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="青花瓷輸入框" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

export default {
  data() {
    return {
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
        'bg-color': '#F0F4F8',
      },
    }
  },
}
</script>

<template>
  <!-- 透過 theme-vars 自訂主題變數 -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="青花瓷輸入框" />
  </LhConfigProvider>
</template>
```

## sx 快速版面配置

透過 `sx` 屬性快速設定間距，無需編寫額外 CSS。

<DemoBlock title="sx 快速版面配置">
  <LhInput placeholder="上方間距 2" :sx="{ mt: 2 }" />
  <LhInput placeholder="水平間距 1，下方間距 3" :sx="{ mx: 1, mb: 3 }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- 上方間距 2 -->
  <LhInput placeholder="上方間距 2" :sx="{ mt: 2 }" />
  <!-- 水平間距 1，下方間距 3 -->
  <LhInput placeholder="水平間距 1，下方間距 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- 上方間距 2 -->
  <LhInput placeholder="上方間距 2" :sx="{ mt: 2 }" />
  <!-- 水平間距 1，下方間距 3 -->
  <LhInput placeholder="水平間距 1，下方間距 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

> sx 基於 `8px` 基準：`mt: 2` → `marginTop: 16px`。完整屬性請參考 [sx 快速版面配置](/zh-TW/guide/theme-customization#sx-快速版面配置)。

## 國際化

<DemoBlock title="國際化">
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">切換語言</LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const messages = computed(() => locale.value === 'zh-CN' ? zhCN : enUS)
</script>

<template>
  <!-- 透過 ConfigProvider 注入語言包 -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">切換語言</LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhInput, LhButton },
  data() {
    return { locale: 'zh-CN' }
  },
  computed: {
    messages() {
      return this.locale === 'zh-CN' ? zhCN : enUS
    },
  },
  methods: {
    toggleLocale() {
      this.locale = this.locale === 'zh-CN' ? 'en-US' : 'zh-CN'
    },
  },
}
</script>

<template>
  <!-- 透過 ConfigProvider 注入語言包 -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="toggleLocale">切換語言</LhButton>
  </LhConfigProvider>
</template>
```

## 尺寸與唯讀

<DemoBlock title="尺寸與唯讀">
  <div class="demo-row">
    <LhInput v-model="demoInputSize1" size="small" placeholder="small" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize2" size="medium" placeholder="medium" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize3" size="large" placeholder="large" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputReadonly" readonly placeholder="唯讀輸入框" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="唯讀輸入框" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="唯讀輸入框" />
</template>
```

## 前後綴圖示

透過 `prefix-icon` / `suffix-icon` 設定前後綴圖示，取內建 `LhIcon` 圖示名（如 `search`、`date`）。

<DemoBlock title="前後綴圖示">
  <div class="demo-row">
    <LhInput v-model="demoInputPrefix" prefix-icon="search" placeholder="前綴圖示" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputSuffix" suffix-icon="date" placeholder="後綴圖示" style="width: 100%; max-width: 260px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="前綴圖示" />
  <LhInput v-model="value" suffix-icon="date" placeholder="後綴圖示" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="前綴圖示" />
  <LhInput v-model="value" suffix-icon="date" placeholder="後綴圖示" />
</template>
```

## 原生屬性與自適應高度

`autocomplete`、`native-type`、`autofocus`、`minlength` 等原生屬性會透傳給內部輸入框；`autosize` 用於 textarea 根據內容自適應高度。

<DemoBlock title="原生屬性與自適應高度">
  <div class="demo-row">
    <LhInput v-model="demoInputNative" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputFocus" autofocus placeholder="自動聚焦" style="width: 100%; max-width: 260px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputAutosize" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="自適應高度" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="自動聚焦" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="自適應高度" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="自動聚焦" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="自適應高度" />
</template>
```

## 標籤與浮動標籤

透過 `label` 提供控制項標籤，`labelPosition` 控制標籤位置，共五檔（預設 `float`）：

- `float`（預設）：浮動標籤。label 在框內作佔位（與 placeholder 互斥），聚焦或有值時浮到控制項左上缺口並縮小；有值失焦後不回落，空值失焦才回落
- `top` / `bottom`：標籤靜態擺在控制項上方 / 下方（不浮動、不縮放）
- `left` / `right`：標籤與控制項同行內聯，位於控制項左 / 右側；`labelWidth` 可為標籤定寬（僅這兩檔生效，數字按 px、字串原樣）

<DemoBlock title="標籤位置">
  <div class="demo-row">
    <LhInput v-model="demoInputLabelFloat" label="姓名" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelTop" label="姓名" label-position="top" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelBottom" label="姓名" label-position="bottom" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputLabelLeft" label="姓名" label-position="left" label-width="64px" style="width: 100%; max-width: 280px" />
    <LhInput v-model="demoInputLabelRight" label="姓名" label-position="right" style="width: 100%; max-width: 280px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- 浮动標籤（預設 float）：聚焦或有值时浮到左上缺口 -->
  <LhInput v-model="value" label="姓名" />
  <!-- 標籤在上方 / 下方 -->
  <LhInput v-model="value" label="姓名" label-position="top" />
  <LhInput v-model="value" label="姓名" label-position="bottom" />
  <!-- 標籤在控件左 / 右侧；label-width 定宽，仅 left / right 生效 -->
  <LhInput v-model="value" label="姓名" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="姓名" label-position="right" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- 浮动標籤（預設 float）：聚焦或有值时浮到左上缺口 -->
  <LhInput v-model="value" label="姓名" />
  <!-- 標籤在上方 / 下方 -->
  <LhInput v-model="value" label="姓名" label-position="top" />
  <LhInput v-model="value" label="姓名" label-position="bottom" />
  <!-- 標籤在控件左 / 右侧；label-width 定宽，仅 left / right 生效 -->
  <LhInput v-model="value" label="姓名" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="姓名" label-position="right" />
</template>
```

## Input API

### Props

| 屬性名 | 說明 | 類型 | 預設值 |
|--------|------|------|--------|
| modelValue | 綁定值 | `string` | — |
| type | 輸入框類型 | `"number" \| "text" \| "textarea" \| "password" \| "email" \| "url" \| "tel" \| "date" \| "time"` | `'text'` |
| size | — | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | 停用狀態 | `boolean` | `false` |
| readonly | 唯讀狀態 | `boolean` | `false` |
| placeholder | 佔位文字 | `string` | — |
| maxlength | 最大輸入長度 | `number` | — |
| minlength | — | `number` | — |
| showWordLimit | 是否顯示字數統計 | `boolean` | `false` |
| clearable | 是否可清空 | `boolean` | `false` |
| prefixIcon | 前綴圖示名稱（內建 LhIcon 圖示） | `LhIconName` | — |
| suffixIcon | 後綴圖示名稱（內建 LhIcon 圖示） | `LhIconName` | — |
| autofocus | — | `boolean` | `false` |
| autocomplete | — | `string` | — |
| nativeType | — | `string` | — |
| autosize | — | `boolean \| { minRows?: number; maxRows?: number; }` | `false` |
| resize | — | `"none" \| "both" \| "horizontal" \| "vertical"` | `'vertical'` |
| name | — | `string` | — |
| rows | — | `number` | — |
| tabindex | — | `string \| number` | — |
| form | — | `string` | — |
| inputStyle | — | `{ [x: string]: string; }` | — |
| label | 標籤文字（浮動標籤，與 placeholder 互斥） | `string` | — |
| labelPosition | 標籤位置：float（預設，浮動標籤——聚焦/有值浮到左上缺口縮小，有值失焦不回落）/ top / bottom（靜態上下）/ left / right（同行內聯） | `"float" \| "top" \| "left" \| "right" \| "bottom"` | `'float'` |
| labelWidth | 標籤定寬，僅 left / right 位置生效（數字按 px，字串原樣） | `string \| number` | — |
| themeVars | 元件級主題變數，覆寫 ConfigProvider 設定 | `{ [x: string]: string; }` | — |
| bgPattern | 元件級背景花紋，覆寫 ConfigProvider 設定 | `string` | — |
| sx | sx 快速版面配置屬性 | `LhSxProps` | — |

### Events

| 事件名 | 說明 | 回呼參數 |
|--------|------|----------|
| update:modelValue | 值更新事件 | `(value: string)` |
| input | 輸入事件 | `(value: string)` |
| change | 值改變事件 | `(value: string)` |
| focus | 取得焦點事件 | `(event: FocusEvent)` |
| blur | 失去焦點事件 | `(event: FocusEvent)` |
| clear | 清空事件 | — |
| keydown | 原生 keydown 事件 | `(event: KeyboardEvent)` |

### Slots

| 插槽名 | 說明 |
|--------|------|
| prefix | 輸入框頭部內容 |
| suffix | 輸入框尾部內容 |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## 類型定義

本元件對外匯出的 TypeScript 類型結構如下（自動提取自 `packages/components/input/src/types.ts` 與 `@lh-ui/share/core/*` 原始碼，點選各條目展開檢視完整定義；屬性說明見上方 Props 表）：

<details id="type-LhInputType">
<summary><code>LhInputType</code></summary>

```ts
export type LhInputType = typeof LH_INPUT_TYPE_CONST[keyof typeof LH_INPUT_TYPE_CONST]
```

</details>

<details id="type-LhInputSize">
<summary><code>LhInputSize</code></summary>

```ts
/**
 * Input 尺寸
 */
export type LhInputSize = typeof LH_SIZE_CONST[keyof typeof LH_SIZE_CONST]
```

</details>

<details id="type-LhInputState">
<summary><code>LhInputState</code></summary>

```ts
export type LhInputState = typeof LH_INPUT_STATE_CONST[keyof typeof LH_INPUT_STATE_CONST]
```

</details>

<details id="type-LhInputProps">
<summary><code>LhInputProps</code></summary>

```ts
/**
 * Input Props 介面
 */
export interface LhInputProps {
  modelValue?: string
  type?: LhInputType
  size?: LhInputSize
  disabled?: boolean
  readonly?: boolean
  placeholder?: string
  maxlength?: number
  minlength?: number
  showWordLimit?: boolean
  clearable?: boolean
  /** 前綴圖示名稱（內建 LhIcon 圖示，如 `search`） */
  prefixIcon?: LhIconName
  /** 後綴圖示名稱（內建 LhIcon 圖示，如 `date`） */
  suffixIcon?: LhIconName
  autofocus?: boolean
  autocomplete?: string
  nativeType?: string
  autosize?: boolean | { minRows?: number; maxRows?: number }
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  name?: string
  rows?: number
  tabindex?: number | string
  form?: string
  inputStyle?: Record<string, string>
  label?: string
  /** 元件級主題變數，覆寫 ConfigProvider 設定 */
  themeVars?: Record<string, string>
  /** 元件級背景花紋，覆寫 ConfigProvider 設定 */
  bgPattern?: string
  /** sx 快速版面配置屬性 */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>（來自 @lh-ui/share/core/icon (svgs.ts)）</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'
const demoInput1 = ref('')
const demoInput2 = ref('')
const demoInput3 = ref('')
const demoInput4 = ref('')
const demoInput5 = ref('停用狀態')
const demoInput6 = ref('')
const demoInput7 = ref('')
const demoInput8 = ref('')
const demoInputSize1 = ref('')
const demoInputSize2 = ref('')
const demoInputSize3 = ref('')
const demoInputReadonly = ref('')
const demoInputPrefix = ref('')
const demoInputSuffix = ref('')
const demoInputNative = ref('')
const demoInputFocus = ref('')
const demoInputAutosize = ref('')
const demoInputLabelFloat = ref('')
const demoInputLabelTop = ref('')
const demoInputLabelBottom = ref('')
const demoInputLabelLeft = ref('')
const demoInputLabelRight = ref('')
</script>

<style scoped>
.demo-row {
  /* 宿主 .demo-block__content 是橫向 flex，子項預設按 max-content 取寬；
     demo-row 沒有確定寬度時，其內部固定寬輸入框會把行撐到 300px，
     在 305px 級別窄螢幕裡溢出內容區。改為佔滿行寬 + 允許換行，
     輸入框即可隨容器收縮、裝不下時自動折行 */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-bottom: 8px;
}
</style>
