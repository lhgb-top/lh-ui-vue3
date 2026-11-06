# Поле ввода

Компонент поля ввода: поддерживает текст, пароль, подсчёт символов и другие возможности.

## Базовое использование

<DemoBlock title="Базовое использование">
  <LhInput v-model="demoInput1" placeholder="Введите текст" style="width: 100%; max-width: 300px" />
  <div style="margin-top: 8px; color: var(--vp-c-text-2); font-size: 14px;">
    Текущее значение: {{ demoInput1 }}
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- Базовое поле ввода -->
  <LhInput v-model="value" placeholder="Введите текст" />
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
  <!-- Базовое поле ввода -->
  <LhInput v-model="value" placeholder="Введите текст" />
</template>
```

## Различные типы

<DemoBlock title="Различные типы">
  <div class="demo-row">
    <LhInput v-model="demoInput2" placeholder="Текстовый ввод" style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput3" type="password" placeholder="Введите пароль" show-password style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput4" placeholder="Очищаемый ввод" clearable style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const password = ref('')
const clearable = ref('Заполнено')
</script>

<template>
  <LhInput v-model="text" placeholder="Текстовый ввод" />
  <LhInput v-model="password" type="password" placeholder="Введите пароль" show-password />
  <LhInput v-model="clearable" placeholder="Очищаемый ввод" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      text: '',
      password: '',
      clearable: 'Заполнено',
    }
  },
}
</script>

<template>
  <LhInput v-model="text" placeholder="Текстовый ввод" />
  <LhInput v-model="password" type="password" placeholder="Введите пароль" show-password />
  <LhInput v-model="clearable" placeholder="Очищаемый ввод" clearable />
</template>
```

## Отключённое состояние

<DemoBlock title="Отключённое состояние">
  <LhInput v-model="demoInput5" disabled placeholder="Отключённое поле" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" disabled placeholder="Отключённое поле" />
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
  <LhInput v-model="value" disabled placeholder="Отключённое поле" />
</template>
```

## Подсчёт символов

<DemoBlock title="Подсчёт символов">
  <LhInput v-model="demoInput6" :maxlength="10" show-word-limit placeholder="Не более 10 символов" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="Не более 10 символов" />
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
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="Не более 10 символов" />
</template>
```

## Слоты

<DemoBlock title="Слоты префикса и суффикса">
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

## Пользовательская тема

<DemoBlock title="Пользовательская тема">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Поле ввода «сине-белый фарфор»" />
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
  <!-- Тема настраивается через theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Поле ввода «сине-белый фарфор»" />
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
  <!-- Тема настраивается через theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Поле ввода «сине-белый фарфор»" />
  </LhConfigProvider>
</template>
```

## Быстрая разметка sx

Свойство `sx` позволяет быстро задать отступы без написания дополнительного CSS.

<DemoBlock title="Быстрая разметка sx">
  <LhInput placeholder="Отступ сверху 2" :sx="{ mt: 2 }" />
  <LhInput placeholder="Отступ по горизонтали 1, снизу 3" :sx="{ mx: 1, mb: 3 }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Отступ сверху 2 -->
  <LhInput placeholder="Отступ сверху 2" :sx="{ mt: 2 }" />
  <!-- Отступ по горизонтали 1, снизу 3 -->
  <LhInput placeholder="Отступ по горизонтали 1, снизу 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Отступ сверху 2 -->
  <LhInput placeholder="Отступ сверху 2" :sx="{ mt: 2 }" />
  <!-- Отступ по горизонтали 1, снизу 3 -->
  <LhInput placeholder="Отступ по горизонтали 1, снизу 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

> `sx` рассчитывается на базе `8px`: `mt: 2` → `marginTop: 16px`. Полный список свойств см. в [Быстрая разметка sx](/ru/guide/theme-customization#быстрая-разметка-sx).

## Интернационализация

<DemoBlock title="Интернационализация">
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">Переключить язык</LhButton>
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
  <!-- Языковой пакет внедряется через ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">Переключить язык</LhButton>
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
  <!-- Языковой пакет внедряется через ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="toggleLocale">Переключить язык</LhButton>
  </LhConfigProvider>
</template>
```

## Размер и только для чтения

<DemoBlock title="Размер и только для чтения">
  <div class="demo-row">
    <LhInput v-model="demoInputSize1" size="small" placeholder="small" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize2" size="medium" placeholder="medium" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize3" size="large" placeholder="large" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputReadonly" readonly placeholder="Поле только для чтения" style="width: 100%; max-width: 300px" />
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
  <LhInput v-model="value" readonly placeholder="Поле только для чтения" />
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
  <LhInput v-model="value" readonly placeholder="Поле только для чтения" />
</template>
```

## Иконки префикса и суффикса

Иконки префикса и суффикса задаются через `prefix-icon` / `suffix-icon`, в качестве значения принимается имя встроенной иконки `LhIcon` (например, `search`, `date`).

<DemoBlock title="Иконки префикса и суффикса">
  <div class="demo-row">
    <LhInput v-model="demoInputPrefix" prefix-icon="search" placeholder="Префикс-иконка" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputSuffix" suffix-icon="date" placeholder="Суффикс-иконка" style="width: 100%; max-width: 260px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="Префикс-иконка" />
  <LhInput v-model="value" suffix-icon="date" placeholder="Суффикс-иконка" />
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
  <LhInput v-model="value" prefix-icon="search" placeholder="Префикс-иконка" />
  <LhInput v-model="value" suffix-icon="date" placeholder="Суффикс-иконка" />
</template>
```

## Нативные свойства и автоматическая высота

Нативные атрибуты `autocomplete`, `native-type`, `autofocus`, `minlength` и другие прокидываются во внутреннее поле ввода; `autosize` используется, чтобы высота textarea автоматически подстраивалась под содержимое.

<DemoBlock title="Нативные свойства и автоматическая высота">
  <div class="demo-row">
    <LhInput v-model="demoInputNative" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputFocus" autofocus placeholder="Автофокус" style="width: 100%; max-width: 260px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputAutosize" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Автоматическая высота" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="Автофокус" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Автоматическая высота" />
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
  <LhInput v-model="value" autofocus placeholder="Автофокус" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Автоматическая высота" />
</template>
```

## Метка и плавающая метка

`label` задаёт метку элемента управления, а `labelPosition` — её положение; доступно пять вариантов (по умолчанию `float`):

- `float` (по умолчанию): плавающая метка. Метка отображается внутри поля как placeholder (взаимоисключающе с `placeholder`); при фокусе или при наличии значения она всплывает к выемке в левом верхнем углу поля и уменьшается. При наличии значения после потери фокуса она не опускается обратно; возврат происходит только когда значение пусто
- `top` / `bottom`: метка статически располагается над / под элементом управления (без всплытия и уменьшения)
- `left` / `right`: метка размещается в одну строку с элементом управления, слева / справа от него. `labelWidth` фиксирует ширину метки (действует только для этих двух положений; числа трактуются как px, строки используются как есть)

<DemoBlock title="Положение метки">
  <div class="demo-row">
    <LhInput v-model="demoInputLabelFloat" label="Имя" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelTop" label="Имя" label-position="top" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelBottom" label="Имя" label-position="bottom" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputLabelLeft" label="Имя" label-position="left" label-width="64px" style="width: 100%; max-width: 280px" />
    <LhInput v-model="demoInputLabelRight" label="Имя" label-position="right" style="width: 100%; max-width: 280px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- Плавающая метка (по умолчанию float): всплывает к выемке слева вверху при фокусе или наличии значения -->
  <LhInput v-model="value" label="Имя" />
  <!-- Метка сверху / снизу -->
  <LhInput v-model="value" label="Имя" label-position="top" />
  <LhInput v-model="value" label="Имя" label-position="bottom" />
  <!-- Метка слева / справа от элемента; label-width фиксирует ширину, действует только для left / right -->
  <LhInput v-model="value" label="Имя" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="Имя" label-position="right" />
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
  <!-- Плавающая метка (по умолчанию float): всплывает к выемке слева вверху при фокусе или наличии значения -->
  <LhInput v-model="value" label="Имя" />
  <!-- Метка сверху / снизу -->
  <LhInput v-model="value" label="Имя" label-position="top" />
  <LhInput v-model="value" label="Имя" label-position="bottom" />
  <!-- Метка слева / справа от элемента; label-width фиксирует ширину, действует только для left / right -->
  <LhInput v-model="value" label="Имя" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="Имя" label-position="right" />
</template>
```

## Input API

### Props

| Свойство | Описание | Тип | По умолчанию |
|--------|------|------|--------|
| modelValue | Привязанное значение | `string` | — |
| type | Тип поля ввода | `"number" \| "text" \| "textarea" \| "password" \| "email" \| "url" \| "tel" \| "date" \| "time"` | `'text'` |
| size | — | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | Отключённое состояние | `boolean` | `false` |
| readonly | Состояние только для чтения | `boolean` | `false` |
| placeholder | Текст плейсхолдера | `string` | — |
| maxlength | Максимальная длина ввода | `number` | — |
| minlength | — | `number` | — |
| showWordLimit | Показывать ли подсчёт символов | `boolean` | `false` |
| clearable | Можно ли очистить поле | `boolean` | `false` |
| prefixIcon | Имя иконки префикса (встроенная иконка LhIcon) | `LhIconName` | — |
| suffixIcon | Имя иконки суффикса (встроенная иконка LhIcon) | `LhIconName` | — |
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
| label | Текст метки (плавающая метка, взаимоисключающе с placeholder) | `string` | — |
| labelPosition | Положение метки: float (по умолчанию, плавающая метка——при фокусе или наличии значения всплывает к выемке в левом верхнем углу и уменьшается; при наличии значения не опускается после потери фокуса) / top / bottom (статически сверху / снизу) / left / right (в одну строку с элементом) | `"float" \| "top" \| "left" \| "right" \| "bottom"` | `'float'` |
| labelWidth | Фиксированная ширина метки, действует только для положений left / right (числа трактуются как px, строки используются как есть) | `string \| number` | — |
| themeVars | Переменные темы на уровне компонента, переопределяют конфигурацию ConfigProvider | `{ [x: string]: string; }` | — |
| bgPattern | Узор фона на уровне компонента, переопределяет конфигурацию ConfigProvider | `string` | — |
| sx | Свойства быстрой разметки sx | `LhSxProps` | — |

### Events

| Событие | Описание | Параметры обратного вызова |
|--------|------|----------|
| update:modelValue | Событие обновления значения | `(value: string)` |
| input | Событие ввода | `(value: string)` |
| change | Событие изменения значения | `(value: string)` |
| focus | Событие получения фокуса | `(event: FocusEvent)` |
| blur | Событие потери фокуса | `(event: FocusEvent)` |
| clear | Событие очистки | — |
| keydown | Нативное событие keydown | `(event: KeyboardEvent)` |

### Slots

| Слот | Описание |
|--------|------|
| prefix | Содержимое в начале поля ввода |
| suffix | Содержимое в конце поля ввода |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Определения типов

Структуры TypeScript, экспортируемые этим компонентом (автоматически извлечены из `packages/components/input/src/types.ts` и исходников `@lh-ui/share/core/*`; нажмите на каждый пункт, чтобы развернуть полное определение; описания свойств см. в таблице Props выше):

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
 * Размер Input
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
 * Интерфейс Props компонента Input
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
  /** Имя иконки префикса (встроенная иконка LhIcon, например `search`) */
  prefixIcon?: LhIconName
  /** Имя иконки суффикса (встроенная иконка LhIcon, например `date`) */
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
  /** Переменные темы на уровне компонента, переопределяют конфигурацию ConfigProvider */
  themeVars?: Record<string, string>
  /** Узор фона на уровне компонента, переопределяет конфигурацию ConfigProvider */
  bgPattern?: string
  /** Свойства быстрой разметки sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(из @lh-ui/share/core/icon (svgs.ts))</sub></summary>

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
const demoInput5 = ref('Отключённое состояние')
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
  /* Родительский блок .demo-block__content является горизонтальным flex,
     дочерние элементы по умолчанию получают ширину по max-content;
     когда у demo-row нет фиксированной ширины, находящиеся внутри
     поля с фиксированной шириной расширяют строку до 300px и на узких
     экранах (около 305px) переполняют область содержимого.
     За счёт занятия полной ширины строки и разрешения переноса
     поля ввода сжимаются вместе с контейнером, а при нехватке
     места автоматически переносятся на новую строку */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-bottom: 8px;
}
</style>
