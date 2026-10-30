# Выпадающий список

`LhSelect` используется для выбора значения из списка опций, поддерживает отключение опций, очистку и управление с клавиатуры.

## Базовое использование

<DemoBlock title="Базовое использование">
  <LhSelect v-model="selectedCity" :options="cityOptions" placeholder="Выберите город" style="width: 220px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSelect } from '@lh-ui/vue3'

const selectedCity = ref('beijing')
const cityOptions = [
  { label: 'Пекин', value: 'beijing' },
  { label: 'Шанхай', value: 'shanghai' },
  { label: 'Шэньчжэнь', value: 'shenzhen' },
]
</script>

<template>
  <!-- Базовое использование -->
  <LhSelect v-model="selectedCity" :options="cityOptions" placeholder="Выберите город" />
</template>
```

```vue options
<script>
import { LhSelect } from '@lh-ui/vue3'

export default {
  components: { LhSelect },
  data() {
    return {
      selectedCity: 'beijing',
      cityOptions: [
        { label: 'Пекин', value: 'beijing' },
        { label: 'Шанхай', value: 'shanghai' },
        { label: 'Шэньчжэнь', value: 'shenzhen' },
      ],
    }
  },
}
</script>

<template>
  <!-- Базовое использование -->
  <LhSelect v-model="selectedCity" :options="cityOptions" placeholder="Выберите город" />
</template>
```

## Очистка и отключение

<DemoBlock title="Очистка и отключение">
  <div class="demo-row">
    <LhSelect v-model="selectedRegion" :options="regionOptions" clearable placeholder="Выберите регион" style="width: 220px" />
    <LhSelect v-model="selectedDisabled" :options="disabledOptions" disabled placeholder="Отключено" style="width: 220px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSelect } from '@lh-ui/vue3'

const selectedRegion = ref('')
const selectedDisabled = ref('north')
const regionOptions = [
  { label: 'Северный Китай', value: 'north' },
  { label: 'Восточный Китай', value: 'east' },
  { label: 'Южный Китай', value: 'south' },
]
const disabledOptions = [
  { label: 'Северный Китай', value: 'north', disabled: true },
  { label: 'Восточный Китай', value: 'east' },
  { label: 'Южный Китай', value: 'south' },
]
</script>

<template>
  <!-- Очищаемый -->
  <LhSelect v-model="selectedRegion" :options="regionOptions" clearable placeholder="Выберите регион" />
  <!-- Отключённый -->
  <LhSelect v-model="selectedDisabled" :options="disabledOptions" disabled placeholder="Отключено" />
</template>
```

```vue options
<script>
import { LhSelect } from '@lh-ui/vue3'

export default {
  components: { LhSelect },
  data() {
    return {
      selectedRegion: '',
      selectedDisabled: 'north',
      regionOptions: [
        { label: 'Северный Китай', value: 'north' },
        { label: 'Восточный Китай', value: 'east' },
        { label: 'Южный Китай', value: 'south' },
      ],
      disabledOptions: [
        { label: 'Северный Китай', value: 'north', disabled: true },
        { label: 'Восточный Китай', value: 'east' },
        { label: 'Южный Китай', value: 'south' },
      ],
    }
  },
}
</script>

<template>
  <!-- Очищаемый -->
  <LhSelect v-model="selectedRegion" :options="regionOptions" clearable placeholder="Выберите регион" />
  <!-- Отключённый -->
  <LhSelect v-model="selectedDisabled" :options="disabledOptions" disabled placeholder="Отключено" />
</template>
```

## Пользовательская тема

Применение к селектору пользовательской темы.

<DemoBlock title="Тема «сине-белый фарфор»">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSelect v-model="selectedTheme" :options="cityOptions" placeholder="Выберите" style="width: 220px" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhSelect } from '@lh-ui/vue3'

const selectedTheme = ref('beijing')
const cityOptions = [
  { label: 'Пекин', value: 'beijing' },
  { label: 'Шанхай', value: 'shanghai' },
]
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <!-- Тема «сине-белый фарфор» -->
    <LhSelect v-model="selectedTheme" :options="cityOptions" placeholder="Выберите" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhSelect } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhSelect },
  data() {
    return {
      selectedTheme: 'beijing',
      cityOptions: [
        { label: 'Пекин', value: 'beijing' },
        { label: 'Шанхай', value: 'shanghai' },
      ],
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
    <!-- Тема «сине-белый фарфор» -->
    <LhSelect v-model="selectedTheme" :options="cityOptions" placeholder="Выберите" />
  </LhConfigProvider>
</template>
```

Подробнее о темах см. [Настройка темы](/ru/guide/theme-customization).

## Интернационализация

Селектор можно локализовать через `LhConfigProvider` и функцию `t`.

<DemoBlock title="Интернационализация">
  <LhConfigProvider :locale="messages">
    <LhSelect
      v-model="selected"
      :options="cityOptions"
      :placeholder="locale === 'zh-CN' ? '请选择城市' : 'Please select city'"
      style="width: 220px"
    />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换至英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhSelect, LhButton, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const selected = ref('beijing')
const cityOptions = [
  { label: 'Пекин', value: 'beijing' },
  { label: 'Шанхай', value: 'shanghai' },
  { label: 'Шэньчжэнь', value: 'shenzhen' },
]
const messages = computed(() => (locale.value === 'zh-CN' ? zhCN : enUS))
</script>

<template>
  <LhConfigProvider :locale="messages">
    <!-- Выбор города -->
    <LhSelect
      v-model="selected"
      :options="cityOptions"
      :placeholder="locale === 'zh-CN' ? '请选择城市' : 'Please select city'"
    />
    <!-- Переключение языка -->
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换至英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhSelect, LhButton, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhSelect, LhButton },
  data() {
    return {
      locale: 'zh-CN',
      selected: 'beijing',
      cityOptions: [
        { label: 'Пекин', value: 'beijing' },
        { label: 'Шанхай', value: 'shanghai' },
        { label: 'Шэньчжэнь', value: 'shenzhen' },
      ],
    }
  },
  computed: {
    messages() {
      return this.locale === 'zh-CN' ? zhCN : enUS
    },
  },
}
</script>

<template>
  <LhConfigProvider :locale="messages">
    <!-- Выбор города -->
    <LhSelect
      v-model="selected"
      :options="cityOptions"
      :placeholder="locale === 'zh-CN' ? '请选择城市' : 'Please select city'"
    />
    <!-- Переключение языка -->
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换至英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

## Размеры

<DemoBlock title="Размеры">
  <div class="demo-row">
    <LhSelect v-model="demoSizeSmall" :options="sizeOptions" size="small" placeholder="small" style="width: 180px" />
    <LhSelect v-model="demoSizeMedium" :options="sizeOptions" size="medium" placeholder="medium" style="width: 180px" />
    <LhSelect v-model="demoSizeLarge" :options="sizeOptions" size="large" placeholder="large" style="width: 180px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSelect } from '@lh-ui/vue3'

const demoSizeSmall = ref('a')
const demoSizeMedium = ref('a')
const demoSizeLarge = ref('a')
const sizeOptions = [
  { label: 'Опция 1', value: 'a' },
  { label: 'Опция 2', value: 'b' },
  { label: 'Опция 3', value: 'c' },
]
</script>

<template>
  <!-- small -->
  <LhSelect v-model="demoSizeSmall" :options="sizeOptions" size="small" placeholder="small" />
  <!-- medium -->
  <LhSelect v-model="demoSizeMedium" :options="sizeOptions" size="medium" placeholder="medium" />
  <!-- large -->
  <LhSelect v-model="demoSizeLarge" :options="sizeOptions" size="large" placeholder="large" />
</template>
```

```vue options
<script>
import { LhSelect } from '@lh-ui/vue3'

export default {
  components: { LhSelect },
  data() {
    return {
      demoSizeSmall: 'a',
      demoSizeMedium: 'a',
      demoSizeLarge: 'a',
      sizeOptions: [
        { label: 'Опция 1', value: 'a' },
        { label: 'Опция 2', value: 'b' },
        { label: 'Опция 3', value: 'c' },
      ],
    }
  },
}
</script>

<template>
  <!-- small -->
  <LhSelect v-model="demoSizeSmall" :options="sizeOptions" size="small" placeholder="small" />
  <!-- medium -->
  <LhSelect v-model="demoSizeMedium" :options="sizeOptions" size="medium" placeholder="medium" />
  <!-- large -->
  <LhSelect v-model="demoSizeLarge" :options="sizeOptions" size="large" placeholder="large" />
</template>
```

## Доступность и контейнер монтирования

`aria-label` задаёт описание для доступности, `name` — нативное имя поля формы, `popper-container` указывает контейнер монтирования выпадающей панели.

<DemoBlock title="Доступность и контейнер монтирования">
  <div class="demo-row">
    <LhSelect v-model="demoA11y" :options="sizeOptions" aria-label="Выберите город" name="city" placeholder="aria-label и name" style="width: 240px" />
    <LhSelect v-model="demoContainer" :options="sizeOptions" popper-container="body" placeholder="Монтировать в body" style="width: 240px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSelect } from '@lh-ui/vue3'

const demoA11y = ref('')
const demoContainer = ref('')
const sizeOptions = [
  { label: 'Опция 1', value: 'a' },
  { label: 'Опция 2', value: 'b' },
  { label: 'Опция 3', value: 'c' },
]
</script>

<template>
  <!-- aria-label и name -->
  <LhSelect v-model="demoA11y" :options="sizeOptions" aria-label="Выберите город" name="city" placeholder="aria-label и name" />
  <!-- Монтирование в body -->
  <LhSelect v-model="demoContainer" :options="sizeOptions" popper-container="body" placeholder="Монтировать в body" />
</template>
```

```vue options
<script>
import { LhSelect } from '@lh-ui/vue3'

export default {
  components: { LhSelect },
  data() {
    return {
      demoA11y: '',
      demoContainer: '',
      sizeOptions: [
        { label: 'Опция 1', value: 'a' },
        { label: 'Опция 2', value: 'b' },
        { label: 'Опция 3', value: 'c' },
      ],
    }
  },
}
</script>

<template>
  <!-- aria-label и name -->
  <LhSelect v-model="demoA11y" :options="sizeOptions" aria-label="Выберите город" name="city" placeholder="aria-label и name" />
  <!-- Монтирование в body -->
  <LhSelect v-model="demoContainer" :options="sizeOptions" popper-container="body" placeholder="Монтировать в body" />
</template>
```

## Select API

### Props

| Свойство | Описание | Тип | По умолчанию |
| -------- | -------- | --- | ------------ |
| modelValue | Текущее значение | `unknown` | — |
| options | Список опций | `[LhSelectOption](#type-LhSelectOption)`[] | `() => []` |
| placeholder | Текст-заглушка (если не передан, берётся из языкового пакета `select.placeholder`, на китайском「请选择」) | `string` | `''` |
| disabled | Отключить селектор | `boolean` | `false` |
| clearable | Показывать кнопку очистки | `boolean` | `false` |
| size | Размер селектора | `"small" \| "medium" \| "large"` | `'medium'` |
| name | — | `string` | — |
| ariaLabel | Вспомогательный текст при отсутствии видимой метки | `string` | — |
| popperContainer | — | `string \| HTMLElement` | `'body'` |
| sx | Свойство sx для быстрой вёрстки | `LhSxProps` | — |

### Events

| Событие | Описание | Параметры |
| ------- | -------- | --------- |
| update:modelValue | Значение изменилось | `value: unknown` |
| change | Изменился выбор | `value, option` |
| clear | Нажата кнопка очистки | — |

### Option

```ts
type LhSelectOption = {
  label: string
  value: unknown
  disabled?: boolean
}
```

Поддерживаются `ArrowUp`, `ArrowDown` для перемещения по подсвеченному элементу, `Enter` для подтверждения выбора, `Escape` для закрытия выпадающего меню.


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Определения типов

Компонент экспортирует следующие структуры TypeScript (автоматически извлечено из исходников `packages/components/select/src/types.ts` и `@lh-ui/share/core/*`; раскройте каждый пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhSelectSize">
<summary><code>LhSelectSize</code></summary>

```ts
export type LhSelectSize = 'small' | 'medium' | 'large'
```

</details>

<details id="type-LhSelectProps">
<summary><code>LhSelectProps</code></summary>

```ts
export interface LhSelectProps {
  modelValue?: unknown
  options?: LhSelectOption[]
  placeholder?: string
  disabled?: boolean
  clearable?: boolean
  size?: LhSelectSize
  name?: string
  ariaLabel?: string
  popperContainer?: 'body' | HTMLElement | string
  /** Свойство sx для быстрой вёрстки */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhSelectOption">
<summary><code>LhSelectOption</code> <sub>(из @lh-ui/share/core/select)</sub></summary>

```ts
export interface LhSelectOption {
  label: string
  value: unknown
  disabled?: boolean
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const selectedCity = ref('beijing')
const selectedRegion = ref('')
const selectedDisabled = ref('north')
const selectedTheme = ref('beijing')

const cityOptions = [
  { label: 'Пекин', value: 'beijing' },
  { label: 'Шанхай', value: 'shanghai' },
  { label: 'Шэньчжэнь', value: 'shenzhen' },
]

const regionOptions = [
  { label: 'Северный Китай', value: 'north' },
  { label: 'Восточный Китай', value: 'east' },
  { label: 'Южный Китай', value: 'south' },
]

const disabledOptions = [
  { label: 'Северный Китай', value: 'north', disabled: true },
  { label: 'Восточный Китай', value: 'east' },
  { label: 'Южный Китай', value: 'south' },
]

const sizeOptions = [
  { label: 'Опция 1', value: 'a' },
  { label: 'Опция 2', value: 'b' },
  { label: 'Опция 3', value: 'c' },
]

const demoSizeSmall = ref('a')
const demoSizeMedium = ref('a')
const demoSizeLarge = ref('a')
const demoA11y = ref('')
const demoContainer = ref('')

const locale = ref('zh-CN')
const selected = ref('beijing')
const messages = computed(() => (locale.value === 'zh-CN' ? zhCN : enUS))

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>

## Слоты

| Слот | Описание | Содержимое по умолчанию |
| ---- | -------- | ----------------------- |
| empty | Пользовательское содержимое пустого состояния выпадающей панели, когда список опций пуст | Языковой пакет `select.noData` (на китайском「暂无数据」) |
