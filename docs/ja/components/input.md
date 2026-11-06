# Input 入力フィールド

入力フィールドコンポーネント。テキスト入力、パスワード、文字数カウントなどの機能に対応しています。

## 基本的な使い方

<DemoBlock title="基本的な使い方">
  <LhInput v-model="demoInput1" placeholder="内容を入力してください" style="width: 100%; max-width: 300px" />
  <div style="margin-top: 8px; color: var(--vp-c-text-2); font-size: 14px;">
    現在の値: {{ demoInput1 }}
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- 基本的な入力フィールド -->
  <LhInput v-model="value" placeholder="内容を入力してください" />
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
  <!-- 基本的な入力フィールド -->
  <LhInput v-model="value" placeholder="内容を入力してください" />
</template>
```

## タイプ

<DemoBlock title="タイプ">
  <div class="demo-row">
    <LhInput v-model="demoInput2" placeholder="テキスト入力" style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput3" type="password" placeholder="パスワード入力" show-password style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput4" placeholder="クリア可能入力" clearable style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const password = ref('')
const clearable = ref('入力済み')
</script>

<template>
  <LhInput v-model="text" placeholder="テキスト入力" />
  <LhInput v-model="password" type="password" placeholder="パスワード入力" show-password />
  <LhInput v-model="clearable" placeholder="クリア可能入力" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      text: '',
      password: '',
      clearable: '入力済み',
    }
  },
}
</script>

<template>
  <LhInput v-model="text" placeholder="テキスト入力" />
  <LhInput v-model="password" type="password" placeholder="パスワード入力" show-password />
  <LhInput v-model="clearable" placeholder="クリア可能入力" clearable />
</template>
```

## 無効状態

<DemoBlock title="無効状態">
  <LhInput v-model="demoInput5" disabled placeholder="無効な入力フィールド" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" disabled placeholder="無効な入力フィールド" />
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
  <LhInput v-model="value" disabled placeholder="無効な入力フィールド" />
</template>
```

## 文字数カウント

<DemoBlock title="文字数カウント">
  <LhInput v-model="demoInput6" :maxlength="10" show-word-limit placeholder="最大 10 文字" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="最大 10 文字" />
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
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="最大 10 文字" />
</template>
```

## スロット

<DemoBlock title="前後缀スロット">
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

## カスタムテーマ

<DemoBlock title="カスタムテーマ">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="青花瓷入力フィールド" />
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
  <!-- theme-vars でテーマ変数をカスタマイズ -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="青花瓷入力フィールド" />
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
  <!-- theme-vars でテーマ変数をカスタマイズ -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="青花瓷入力フィールド" />
  </LhConfigProvider>
</template>
```

## sx クイックレイアウト

`sx` プロパティでスペーシングを手早く設定できます。追加の CSS を書く必要はありません。

<DemoBlock title="sx クイックレイアウト">
  <LhInput placeholder="上側の間隔 2" :sx="{ mt: 2 }" />
  <LhInput placeholder="水平間隔 1、下側の間隔 3" :sx="{ mx: 1, mb: 3 }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- 上側の間隔 2 -->
  <LhInput placeholder="上側の間隔 2" :sx="{ mt: 2 }" />
  <!-- 水平間隔 1、下側の間隔 3 -->
  <LhInput placeholder="水平間隔 1、下側の間隔 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- 上側の間隔 2 -->
  <LhInput placeholder="上側の間隔 2" :sx="{ mt: 2 }" />
  <!-- 水平間隔 1、下側の間隔 3 -->
  <LhInput placeholder="水平間隔 1、下側の間隔 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

> sx は `8px` を基準にします：`mt: 2` → `marginTop: 16px`。すべてのプロパティについては[sx クイックレイアウト](/ja/guide/theme-customization#sx-クイックレイアウト)を参照してください。

## 国際化

<DemoBlock title="国際化">
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">言語を切り替え</LhButton>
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
  <!-- ConfigProvider で言語パックを注入 -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">言語を切り替え</LhButton>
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
  <!-- ConfigProvider で言語パックを注入 -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="toggleLocale">言語を切り替え</LhButton>
  </LhConfigProvider>
</template>
```

## サイズと読み取り専用

<DemoBlock title="サイズと読み取り専用">
  <div class="demo-row">
    <LhInput v-model="demoInputSize1" size="small" placeholder="small" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize2" size="medium" placeholder="medium" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize3" size="large" placeholder="large" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputReadonly" readonly placeholder="読み取り専用入力フィールド" style="width: 100%; max-width: 300px" />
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
  <LhInput v-model="value" readonly placeholder="読み取り専用入力フィールド" />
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
  <LhInput v-model="value" readonly placeholder="読み取り専用入力フィールド" />
</template>
```

## 前後缀アイコン

`prefix-icon` / `suffix-icon` で前後缀アイコンを設定します。内蔵 `LhIcon` のアイコン名（`search`、`date` など）を指定します。

<DemoBlock title="前後缀アイコン">
  <div class="demo-row">
    <LhInput v-model="demoInputPrefix" prefix-icon="search" placeholder="プレフィックスアイコン" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputSuffix" suffix-icon="date" placeholder="サフィックスアイコン" style="width: 100%; max-width: 260px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="プレフィックスアイコン" />
  <LhInput v-model="value" suffix-icon="date" placeholder="サフィックスアイコン" />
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
  <LhInput v-model="value" prefix-icon="search" placeholder="プレフィックスアイコン" />
  <LhInput v-model="value" suffix-icon="date" placeholder="サフィックスアイコン" />
</template>
```

## ネイティブ属性と高さの自動調整

`autocomplete`、`native-type`、`autofocus`、`minlength` などのネイティブ属性は内部の入力フィールドにそのまま渡されます。`autosize` は textarea が内容に合わせて高さを自動調整するために使います。

<DemoBlock title="ネイティブ属性と高さの自動調整">
  <div class="demo-row">
    <LhInput v-model="demoInputNative" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputFocus" autofocus placeholder="自動フォーカス" style="width: 100%; max-width: 260px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputAutosize" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="高さの自動調整" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="自動フォーカス" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="高さの自動調整" />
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
  <LhInput v-model="value" autofocus placeholder="自動フォーカス" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="高さの自動調整" />
</template>
```

## ラベルとフローティングラベル

`label` でコントロールのラベルを指定し、`labelPosition` でラベルの位置を制御します。5 種類あります（デフォルトは `float`）：

- `float`（デフォルト）：フローティングラベル。ラベルは枠内にプレースホルダーとして表示され（placeholder と排他）、フォーカス時または値があるときに左上の切欠きへ浮動して縮小します。値がある状態でフォーカスを外しても元に戻らず、空のときだけ戻ります
- `top` / `bottom`：ラベルをコントロールの上 / 下に静的に配置します（浮動も縮小もしません）
- `left` / `right`：ラベルをコントロールと同じ行にインライン配置し、コントロールの左 / 右に置きます。`labelWidth` でラベル幅を固定できます（この 2 つの位置でのみ有効、数値は px、文字列はそのまま）

<DemoBlock title="ラベルの位置">
  <div class="demo-row">
    <LhInput v-model="demoInputLabelFloat" label="氏名" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelTop" label="氏名" label-position="top" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelBottom" label="氏名" label-position="bottom" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputLabelLeft" label="氏名" label-position="left" label-width="64px" style="width: 100%; max-width: 280px" />
    <LhInput v-model="demoInputLabelRight" label="氏名" label-position="right" style="width: 100%; max-width: 280px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- フローティングラベル（デフォルト float）：フォーカス時や入力済み時に左上の切欠きへ浮動 -->
  <LhInput v-model="value" label="氏名" />
  <!-- ラベルを上 / 下に配置 -->
  <LhInput v-model="value" label="氏名" label-position="top" />
  <LhInput v-model="value" label="氏名" label-position="bottom" />
  <!-- ラベルをコントロールの左 / 右に配置。label-width の固定幅は left / right でのみ有効 -->
  <LhInput v-model="value" label="氏名" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="氏名" label-position="right" />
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
  <!-- フローティングラベル（デフォルト float）：フォーカス時や入力済み時に左上の切欠きへ浮動 -->
  <LhInput v-model="value" label="氏名" />
  <!-- ラベルを上 / 下に配置 -->
  <LhInput v-model="value" label="氏名" label-position="top" />
  <LhInput v-model="value" label="氏名" label-position="bottom" />
  <!-- ラベルをコントロールの左 / 右に配置。label-width の固定幅は left / right でのみ有効 -->
  <LhInput v-model="value" label="氏名" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="氏名" label-position="right" />
</template>
```

## Input API

### Props

| プロパティ名 | 説明 | 型 | デフォルト値 |
|--------|------|------|--------|
| modelValue | バインド値 | `string` | — |
| type | 入力フィールドのタイプ | `"number" \| "text" \| "textarea" \| "password" \| "email" \| "url" \| "tel" \| "date" \| "time"` | `'text'` |
| size | — | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | 無効状態 | `boolean` | `false` |
| readonly | 読み取り専用状態 | `boolean` | `false` |
| placeholder | プレースホルダーテキスト | `string` | — |
| maxlength | 最大入力長 | `number` | — |
| minlength | — | `number` | — |
| showWordLimit | 文字数カウントを表示するか | `boolean` | `false` |
| clearable | クリア可能にするか | `boolean` | `false` |
| prefixIcon | プレフィックスアイコン名（内蔵 LhIcon アイコン） | `LhIconName` | — |
| suffixIcon | サフィックスアイコン名（内蔵 LhIcon アイコン） | `LhIconName` | — |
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
| label | ラベルテキスト（フローティングラベル、placeholder と排他） | `string` | — |
| labelPosition | ラベルの位置：float（デフォルト、フローティングラベル——フォーカス時/入力済み時に左上の切欠きへ浮動して縮小、値ありのままフォーカスを外しても戻らない）/ top / bottom（静的に上/下）/ left / right（同一行にインライン） | `"float" \| "top" \| "left" \| "right" \| "bottom"` | `'float'` |
| labelWidth | ラベルの固定幅。left / right の位置でのみ有効（数値は px、文字列はそのまま） | `string \| number` | — |
| themeVars | コンポーネントレベルのテーマ変数。ConfigProvider の設定を上書き | `{ [x: string]: string; }` | — |
| bgPattern | コンポーネントレベルの背景紋様。ConfigProvider の設定を上書き | `string` | — |
| sx | sx クイックレイアウトプロパティ | `LhSxProps` | — |

### Events

| イベント名 | 説明 | コールバック引数 |
|--------|------|----------|
| update:modelValue | 値の更新イベント | `(value: string)` |
| input | 入力イベント | `(value: string)` |
| change | 値の変更イベント | `(value: string)` |
| focus | フォーカス取得イベント | `(event: FocusEvent)` |
| blur | フォーカス喪失イベント | `(event: FocusEvent)` |
| clear | クリアイベント | — |
| keydown | ネイティブ keydown イベント | `(event: KeyboardEvent)` |

### Slots

| スロット名 | 説明 |
|--------|------|
| prefix | 入力フィールドの先頭コンテンツ |
| suffix | 入力フィールドの末尾コンテンツ |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## 型定義

本コンポーネントが外部にエクスポートする TypeScript 型構造は以下のとおりです（`packages/components/input/src/types.ts` および `@lh-ui/share/core/*` ソースから自動抽出。各エントリをクリックすると完全な定義を確認できます。プロパティの説明は上記の Props 表を参照してください）：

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
 * Input のサイズ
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
 * Input Props インターフェース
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
  /** プレフィックスアイコン名（内蔵 LhIcon アイコン、例：`search`） */
  prefixIcon?: LhIconName
  /** サフィックスアイコン名（内蔵 LhIcon アイコン、例：`date`） */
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
  /** コンポーネントレベルのテーマ変数。ConfigProvider の設定を上書き */
  themeVars?: Record<string, string>
  /** コンポーネントレベルの背景紋様。ConfigProvider の設定を上書き */
  bgPattern?: string
  /** sx クイックレイアウトプロパティ */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>（@lh-ui/share/core/icon (svgs.ts) から）</sub></summary>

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
const demoInput5 = ref('無効状態')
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
  /* ホストの .demo-block__content は横方向 flex で、子項目はデフォルトで max-content の幅になる。
     demo-row に確定した幅がない場合、内部の固定幅入力フィールドが行を 300px まで広げ、
     305px 級の狭い画面ではコンテンツエリアからはみ出す。
     行幅いっぱいに広げて折り返しを許可すれば、入力フィールドはコンテナに合わせて収縮し、
     収まらないときは自動的に折り返される */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-bottom: 8px;
}
</style>
