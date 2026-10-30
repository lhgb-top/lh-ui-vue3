# Флажок

`LhCheckbox` поддерживает независимое логическое значение, `LhCheckboxGroup` — значение-массив для нескольких опций.

## Самостоятельное использование

<DemoBlock title="Самостоятельное использование">
  <LhCheckbox v-model="accepted" label="Я прочитал(а) и согласен(на)" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCheckbox } from '@lh-ui/vue3'

const accepted = ref(false)
</script>

<template>
  <LhCheckbox v-model="accepted" label="Я прочитал(а) и согласен(на)" />
</template>
```

```vue options
<script>
import { LhCheckbox } from '@lh-ui/vue3'

export default {
  components: { LhCheckbox },
  data() {
    return {
      accepted: false
    }
  }
}
</script>

<template>
  <LhCheckbox v-model="accepted" label="Я прочитал(а) и согласен(на)" />
</template>
```

## Использование в группе

<DemoBlock title="Использование в группе">
  <LhCheckboxGroup v-model="selectedFrameworks" name="framework">
    <LhCheckbox value="vue" label="Vue" />
    <LhCheckbox value="react" label="React" />
    <LhCheckbox value="svelte" label="Svelte" />
  </LhCheckboxGroup>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCheckbox, LhCheckboxGroup } from '@lh-ui/vue3'

const selected = ref(['vue'])
</script>

<template>
  <LhCheckboxGroup v-model="selected" name="framework">
    <LhCheckbox value="vue" label="Vue" />
    <LhCheckbox value="react" label="React" />
    <LhCheckbox value="svelte" label="Svelte" />
  </LhCheckboxGroup>
</template>
```

```vue options
<script>
import { LhCheckbox, LhCheckboxGroup } from '@lh-ui/vue3'

export default {
  components: { LhCheckbox, LhCheckboxGroup },
  data() {
    return {
      selected: ['vue']
    }
  }
}
</script>

<template>
  <LhCheckboxGroup v-model="selected" name="framework">
    <LhCheckbox value="vue" label="Vue" />
    <LhCheckbox value="react" label="React" />
    <LhCheckbox value="svelte" label="Svelte" />
  </LhCheckboxGroup>
</template>
```

## Пользовательская тема

Применение к флажкам собственных фирменных цветов.

<DemoBlock title="Тема 青花瓷 (сине-белый фарфор)">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <div class="demo-row">
      <LhCheckboxGroup v-model="selectedTheme">
        <LhCheckbox value="option1" label="Вариант 1" />
        <LhCheckbox value="option2" label="Вариант 2" />
      </LhCheckboxGroup>
    </div>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhCheckbox, LhCheckboxGroup } from '@lh-ui/vue3'

const selected = ref(['option1'])
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhCheckboxGroup v-model="selected">
      <LhCheckbox value="option1" label="Вариант 1" />
      <LhCheckbox value="option2" label="Вариант 2" />
    </LhCheckboxGroup>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhCheckbox, LhCheckboxGroup } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhCheckbox, LhCheckboxGroup },
  data() {
    return {
      selected: ['option1'],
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
    <LhCheckboxGroup v-model="selected">
      <LhCheckbox value="option1" label="Вариант 1" />
      <LhCheckbox value="option2" label="Вариант 2" />
    </LhCheckboxGroup>
  </LhConfigProvider>
</template>
```

Остальные темы — в разделе [Кастомизация темы](/ru/guide/theme-customization).

## Интернационализация

Текст флажка можно интернационализировать через `LhConfigProvider` с языковыми пакетами.

<DemoBlock title="Интернационализация">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhCheckboxGroup v-model="selected">
      <LhCheckbox value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhCheckbox value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhCheckboxGroup>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhCheckbox, LhCheckboxGroup } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const selected = ref(['vue'])
</script>

<template>
  <!-- Настройка языкового пакета -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhCheckboxGroup v-model="selected">
      <LhCheckbox value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhCheckbox value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhCheckboxGroup>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhCheckbox, LhCheckboxGroup } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhCheckbox, LhCheckboxGroup },
  data() {
    return {
      locale: 'zh-CN',
      selected: ['vue'],
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- Настройка языкового пакета -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhCheckboxGroup v-model="selected">
      <LhCheckbox value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhCheckbox value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhCheckboxGroup>
  </LhConfigProvider>
</template>
```

## Отключение, неопределённое состояние и размер

Автономный флажок отключается через `disabled`, неопределённое состояние показывается через `indeterminate`, размер регулируется `size`; группа отключается целиком через `disabled`, а `size` задаёт единый размер флажков в группе.

<DemoBlock title="Отключение, неопределённое состояние и размер">
  <div class="demo-row">
    <LhCheckbox v-model="demoCbDisabled" disabled label="Отключённое состояние" />
    <LhCheckbox v-model="demoCbIndeterminate" :indeterminate="demoIndeterminate" label="Неопределённое состояние" />
    <LhCheckbox v-model="demoCbSmall" size="small" label="small" />
    <LhCheckbox v-model="demoCbLarge" size="large" label="large" />
  </div>
  <div class="demo-row">
    <LhCheckboxGroup v-model="demoCbGroupDisabled" disabled>
      <LhCheckbox value="a" label="Вариант A" />
      <LhCheckbox value="b" label="Вариант B" />
    </LhCheckboxGroup>
    <LhCheckboxGroup v-model="demoCbGroupSize" size="large">
      <LhCheckbox value="a" label="Вариант A" />
      <LhCheckbox value="b" label="Вариант B" />
    </LhCheckboxGroup>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const demoCbDisabled = ref(true)
const demoCbIndeterminate = ref(false)
const demoIndeterminate = ref(true)
const demoCbSmall = ref(false)
const demoCbLarge = ref(false)
const demoCbGroupDisabled = ref<string[]>([])
const demoCbGroupSize = ref<string[]>([])
</script>

<template>
  <!-- Отключён -->
  <LhCheckbox v-model="demoCbDisabled" disabled label="Отключённое состояние" />
  <!-- Неопределённое состояние -->
  <LhCheckbox v-model="demoCbIndeterminate" :indeterminate="demoIndeterminate" label="Неопределённое состояние" />
  <!-- Маленький размер -->
  <LhCheckbox v-model="demoCbSmall" size="small" label="small" />
  <!-- Большой размер -->
  <LhCheckbox v-model="demoCbLarge" size="large" label="large" />
  <!-- Группа отключена целиком -->
  <LhCheckboxGroup v-model="demoCbGroupDisabled" disabled>
    <LhCheckbox value="a" label="Вариант A" />
    <LhCheckbox value="b" label="Вариант B" />
  </LhCheckboxGroup>
  <!-- Единый большой размер в группе -->
  <LhCheckboxGroup v-model="demoCbGroupSize" size="large">
    <LhCheckbox value="a" label="Вариант A" />
    <LhCheckbox value="b" label="Вариант B" />
  </LhCheckboxGroup>
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      demoCbDisabled: true,
      demoCbIndeterminate: false,
      demoIndeterminate: true,
      demoCbSmall: false,
      demoCbLarge: false,
      demoCbGroupDisabled: [],
      demoCbGroupSize: [],
    }
  },
}
</script>

<template>
  <!-- Отключён -->
  <LhCheckbox v-model="demoCbDisabled" disabled label="Отключённое состояние" />
  <!-- Неопределённое состояние -->
  <LhCheckbox v-model="demoCbIndeterminate" :indeterminate="demoIndeterminate" label="Неопределённое состояние" />
  <!-- Маленький размер -->
  <LhCheckbox v-model="demoCbSmall" size="small" label="small" />
  <!-- Большой размер -->
  <LhCheckbox v-model="demoCbLarge" size="large" label="large" />
  <!-- Группа отключена целиком -->
  <LhCheckboxGroup v-model="demoCbGroupDisabled" disabled>
    <LhCheckbox value="a" label="Вариант A" />
    <LhCheckbox value="b" label="Вариант B" />
  </LhCheckboxGroup>
  <!-- Единый большой размер в группе -->
  <LhCheckboxGroup v-model="demoCbGroupSize" size="large">
    <LhCheckbox value="a" label="Вариант A" />
    <LhCheckbox value="b" label="Вариант B" />
  </LhCheckboxGroup>
</template>
```

## Checkbox API

### LhCheckbox Props

| Свойство          | Описание               | Тип                             | По умолчанию     |
| ------------- | ------------------ | -------------------------------- | ---------- |
| modelValue | Состояние выбора в автономном режиме | `boolean` | `false` |
| value | Значение, отправляемое в режиме группы | `unknown` | — |
| label | Текст метки | `string` | — |
| disabled | Отключён ли флажок | `boolean` | `false` |
| indeterminate | Неопределённое состояние | `boolean` | `false` |
| name | — | `string` | — |
| size | Размер | `"small" \| "medium" \| "large"` | `'medium'` |
| sx | Сокращённые свойства компоновки sx | `LhSxProps` | — |

### LhCheckboxGroup Props

| Свойство        | Описание             | Тип                             | По умолчанию     |
| ----------- | ---------------- | -------------------------------- | ---------- |
| model-value | Значение выбора в режиме группы | `unknown[]` | `[]` |
| disabled    | Отключить ли всю группу | `boolean`                        | `false`    |
| name        | Нативное имя формы     | `string`                         | —          |
| size        | Размер флажков в группе | `'small' \| 'medium' \| 'large'` | `'medium'` |

### Events

| Событие              | Описание         | Параметр             |
| ----------------- | ------------ | ---------------- |
| update:modelValue | Значение изменилось   | `value: boolean` или `value[]` |
| change            | Изменился выбор | `value`          |

### Slots

| Слот  | Описание     |
| ------- | -------- |
| default | Пользовательское содержимое |


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Типы

TypeScript-типы, экспортируемые этим компонентом (извлечены автоматически из `packages/components/checkbox/src/types.ts` и исходников `@lh-ui/share/core/*`; раскройте нужный пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhCheckboxSize">
<summary><code>LhCheckboxSize</code></summary>

```ts
export type LhCheckboxSize = 'small' | 'medium' | 'large'
```

</details>

<details id="type-LhCheckboxProps">
<summary><code>LhCheckboxProps</code></summary>

```ts
export interface LhCheckboxProps {
  modelValue?: boolean
  value?: unknown
  label?: string
  disabled?: boolean
  indeterminate?: boolean
  name?: string
  size?: LhCheckboxSize
  /** Сокращённые свойства компоновки sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhCheckboxGroupProps">
<summary><code>LhCheckboxGroupProps</code></summary>

```ts
export interface LhCheckboxGroupProps {
  modelValue?: unknown[]
  disabled?: boolean
  name?: string
  size?: LhCheckboxSize
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const accepted = ref(false)
const selectedFrameworks = ref(['vue'])
const selectedTheme = ref(['option1'])
const locale = ref('zh-CN')
const selected = ref(['vue'])
const demoCbDisabled = ref(true)
const demoCbIndeterminate = ref(false)
const demoIndeterminate = ref(true)
const demoCbSmall = ref(false)
const demoCbLarge = ref(false)
const demoCbGroupDisabled = ref([])
const demoCbGroupSize = ref([])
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
