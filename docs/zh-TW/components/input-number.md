# InputNumber 計數器

`LhInputNumber` 用於輸入數字，支援範圍限制、步長和精度控制。

## 基礎用法

<DemoBlock title="基礎用法">
  <LhInputNumber v-model="count" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhInputNumber } from '@lh-ui/vue3'

const count = ref(0)
</script>

<template>
  <LhInputNumber v-model="count" />
</template>
```

```vue options
<script>
import { LhInputNumber } from '@lh-ui/vue3'

export default {
  components: { LhInputNumber },
  data() {
    return {
      count: 0
    }
  }
}
</script>

<template>
  <LhInputNumber v-model="count" />
</template>
```

## 範圍限制

<DemoBlock title="範圍限制">
  <LhInputNumber v-model="level" :min="1" :max="10" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhInputNumber } from '@lh-ui/vue3'

const level = ref(5)
</script>

<template>
  <LhInputNumber v-model="level" :min="1" :max="10" />
</template>
```

```vue options
<script>
import { LhInputNumber } from '@lh-ui/vue3'

export default {
  components: { LhInputNumber },
  data() {
    return {
      level: 5
    }
  }
}
</script>

<template>
  <LhInputNumber v-model="level" :min="1" :max="10" />
</template>
```

## 自訂主題

套用青花瓷主題色。

<DemoBlock title="青花瓷主題">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="themeCount" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'

const count = ref(0)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="count" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'

export default {
  data() {
    return {
      count: 0,
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
      },
    }
  },
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="count" />
  </LhConfigProvider>
</template>
```

## 國際化

<DemoBlock title="國際化">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '請輸入數字' : 'Enter number'" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const count = ref(0)
</script>

<template>
  <!-- 語言包設定 -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <!-- 佔位文字隨語言切換 -->
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '請輸入數字' : 'Enter number'" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  data() {
    return {
      locale: 'zh-CN',
      count: 0,
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- 語言包設定 -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <!-- 佔位文字隨語言切換 -->
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '請輸入數字' : 'Enter number'" />
  </LhConfigProvider>
</template>
```

## 步長與精度

<DemoBlock title="步長與精度">
  <LhInputNumber v-model="demoStep" :step="2" />
  <LhInputNumber v-model="demoPrecision" :precision="2" placeholder="保留 2 位小數" />
  <LhInputNumber v-model="demoStrict" :step="10" step-strictly placeholder="只能是 10 的倍數" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" :step="2" />
  <LhInputNumber v-model="value" :precision="2" placeholder="保留 2 位小數" />
  <LhInputNumber v-model="value" :step="10" step-strictly placeholder="只能是 10 的倍數" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" :step="2" />
  <LhInputNumber v-model="value" :precision="2" placeholder="保留 2 位小數" />
  <LhInputNumber v-model="value" :step="10" step-strictly placeholder="只能是 10 的倍數" />
</template>
```

## 尺寸與控制按鈕

<DemoBlock title="尺寸與控制按鈕">
  <LhInputNumber v-model="demoSmall" size="small" />
  <LhInputNumber v-model="demoMedium" size="medium" />
  <LhInputNumber v-model="demoLarge" size="large" />
  <LhInputNumber v-model="demoNoControls" :controls="false" placeholder="無控制按鈕" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" size="small" />
  <LhInputNumber v-model="value" size="medium" />
  <LhInputNumber v-model="value" size="large" />
  <LhInputNumber v-model="value" :controls="false" placeholder="無控制按鈕" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" size="small" />
  <LhInputNumber v-model="value" size="medium" />
  <LhInputNumber v-model="value" size="large" />
  <LhInputNumber v-model="value" :controls="false" placeholder="無控制按鈕" />
</template>
```

## 停用與表單名稱

<DemoBlock title="停用與表單名稱">
  <LhInputNumber v-model="demoDisabled" disabled />
  <LhInputNumber v-model="demoNamed" name="quantity" placeholder="name=quantity" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" disabled />
  <LhInputNumber v-model="value" name="quantity" placeholder="name=quantity" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" disabled />
  <LhInputNumber v-model="value" name="quantity" placeholder="name=quantity" />
</template>
```

## InputNumber API

### Props

| 屬性            | 說明                 | 類型                   | 預設值      |
| --------------- | -------------------- | ---------------------- | ----------- |
| modelValue | 目前值 | `number` | `null` |
| min | 最小值 | `number` | `-Infinity` |
| max | 最大值 | `number` | `Infinity` |
| step | 步長 | `number` | `1` |
| stepStrictly | 輸入值是否為 step 倍數 | `boolean` | `false` |
| precision | 數值精度 | `number` | — |
| disabled | 是否停用 | `boolean` | `false` |
| size | 尺寸 | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| controls | 是否顯示控制按鈕 | `boolean` | `true` |
| placeholder | 佔位文字 | `string` | `''` |
| name | 原生表單名稱 | `string` | `''` |
| sx | 快速版面配置屬性（如 `{ mt: 2, w: '50%' }`），轉內聯樣式作用於根元素 | `LhSxProps` | — |

### Events

| 事件              | 說明         | 參數             |
| ----------------- | ------------ | ---------------- |
| update:modelValue | 值發生變化   | `value: number`  |
| change            | 值確認改變   | `value: number`  |

支援鍵盤上下方向鍵增減數值。


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## 類型定義

本元件對外匯出的 TypeScript 類型結構如下（自動提取自 `packages/components/input-number/src/types.ts` 與 `@lh-ui/share/core/*` 原始碼，點選各條目展開檢視完整定義；屬性說明見上方 Props 表）：

<details id="type-LhInputNumberProps">
<summary><code>LhInputNumberProps</code></summary>

```ts
export interface LhInputNumberProps {
  modelValue?: number | null
  min?: number
  max?: number
  step?: number
  stepStrictly?: boolean
  precision?: number
  disabled?: boolean
  size?: LhComponentSize
  controls?: boolean
  placeholder?: string
  name?: string
  /** sx 快速版面配置屬性 */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhInputNumberSize">
<summary><code>LhInputNumberSize</code></summary>

```ts
export type LhInputNumberSize = LhComponentSize
```

</details>

<details id="type-LhComponentSize">
<summary><code>LhComponentSize</code> <sub>（來自 @lh-ui/share/core/shared）</sub></summary>

```ts
export type LhComponentSize = (typeof LH_SIZE_CONST)[keyof typeof LH_SIZE_CONST]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const count = ref(0)
const level = ref(5)
const score = ref(0.5)
const num = ref(0)
const disabledNum = ref(5)
const themeCount = ref(0)
const locale = ref('zh-CN')
const demoStep = ref(2)
const demoPrecision = ref(1)
const demoStrict = ref(10)
const demoSmall = ref(1)
const demoMedium = ref(1)
const demoLarge = ref(1)
const demoNoControls = ref(1)
const demoDisabled = ref(5)
const demoNamed = ref(1)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>
