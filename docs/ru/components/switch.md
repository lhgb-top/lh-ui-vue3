# Переключатель

`LhSwitch` используется для переключения между двумя противоположными состояниями.

## Базовое использование

<DemoBlock title="Базовое использование">
  <LhSwitch v-model="status" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const status = ref(false)
</script>

<template>
  <!-- Базовый переключатель -->
  <LhSwitch v-model="status" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { status: false }
  },
}
</script>

<template>
  <!-- Базовый переключатель -->
  <LhSwitch v-model="status" />
</template>
```

## Текстовые метки

<DemoBlock title="Текстовые метки">
  <LhSwitch v-model="notification" active-text="Вкл" inactive-text="Выкл" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const notification = ref(true)
</script>

<template>
  <LhSwitch v-model="notification" active-text="Вкл" inactive-text="Выкл" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { notification: true }
  },
}
</script>

<template>
  <LhSwitch v-model="notification" active-text="Вкл" inactive-text="Выкл" />
</template>
```

## Размеры

<DemoBlock title="Размеры">
  <LhSwitch v-model="smallVal" size="small" />
  <LhSwitch v-model="mediumVal" size="medium" />
  <LhSwitch v-model="largeVal" size="large" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const smallVal = ref(false)
const mediumVal = ref(false)
const largeVal = ref(false)
</script>

<template>
  <LhSwitch v-model="smallVal" size="small" />
  <LhSwitch v-model="mediumVal" size="medium" />
  <LhSwitch v-model="largeVal" size="large" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      smallVal: false,
      mediumVal: false,
      largeVal: false,
    }
  },
}
</script>

<template>
  <LhSwitch v-model="smallVal" size="small" />
  <LhSwitch v-model="mediumVal" size="medium" />
  <LhSwitch v-model="largeVal" size="large" />
</template>
```

## Отключение и Loading

<DemoBlock title="Отключение и Loading">
  <LhSwitch v-model="disabledVal" disabled />
  <LhSwitch v-model="loadingVal" loading />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const disabledVal = ref(true)
const loadingVal = ref(true)
const swName = ref(false)
</script>

<template>
  <LhSwitch v-model="disabledVal" disabled />
  <LhSwitch v-model="loadingVal" loading />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      disabledVal: true,
      loadingVal: true,
    }
  },
}
</script>

<template>
  <LhSwitch v-model="disabledVal" disabled />
  <LhSwitch v-model="loadingVal" loading />
</template>
```

## Пользовательская тема

Применение к переключателю пользовательской темы.

<DemoBlock title="Тема «сине-белый фарфор»">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSwitch v-model="status" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhSwitch } from '@lh-ui/vue3'

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <!-- Тема «сине-белый фарфор» -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSwitch v-model="status" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhSwitch } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhSwitch },
  data() {
    return {
      status: false,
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
  <!-- Тема «сине-белый фарфор» -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSwitch v-model="status" />
  </LhConfigProvider>
</template>
```

## Интернационализация

Глобальный языковой пакет настраивается через `LhConfigProvider`.

<DemoBlock title="Интернационализация">
  <LhConfigProvider :locale="messages">
    <LhSwitch v-model="status" />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      Переключить язык
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhSwitch, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const messages = computed(() => locale.value === 'zh-CN' ? zhCN : enUS)
const status = ref(false)
</script>

<template>
  <!-- Конфигурация языкового пакета -->
  <LhConfigProvider :locale="messages">
    <LhSwitch v-model="status" />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      Переключить язык
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { ref, computed } from 'vue'
import { LhConfigProvider, LhSwitch, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhSwitch, LhButton },
  data() {
    return {
      locale: 'zh-CN',
      status: false,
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
  <!-- Конфигурация языкового пакета -->
  <LhConfigProvider :locale="messages">
    <LhSwitch v-model="status" />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      Переключить язык
    </LhButton>
  </LhConfigProvider>
</template>
```

## Нативный name

`name` задаёт атрибут name нативного input (используется при отправке формы).

<DemoBlock title="name">
  <LhSwitch v-model="swName" name="notifications" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(false)
</script>

<template>
  <LhSwitch v-model="value" name="notifications" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: false }
  },
}
</script>

<template>
  <LhSwitch v-model="value" name="notifications" />
</template>
```

## API

### Props

| Свойство | Описание | Тип | По умолчанию |
| -------- | -------- | --- | ------------ |
| modelValue | Текущее состояние | `boolean` | `false` |
| disabled | Отключить переключатель | `boolean` | `false` |
| loading | Состояние загрузки | `boolean` | `false` |
| name | Нативное имя поля формы | `string` | `''` |
| size | Размер | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| activeText | Текст во включённом состоянии | `string` | `''` |
| inactiveText | Текст в выключенном состоянии | `string` | `''` |
| sx | Свойство sx для быстрой вёрстки | `LhSxProps` | — |

### События

| Событие | Описание | Параметры обратного вызова |
| ------- | -------- | -------------------------- |
| update:modelValue | Состояние изменилось | `(value: boolean)` |
| change | Состояние изменилось | `(value: boolean)` |

Генерируются события `update:modelValue` (с новым логическим значением) и `change`. Переключение с клавиатуры поддерживается клавишами Enter и Space.

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Определения типов

Компонент экспортирует следующие структуры TypeScript (автоматически извлечено из исходников `packages/components/switch/src/types.ts` и `@lh-ui/share/core/*`; раскройте каждый пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhSwitchProps">
<summary><code>LhSwitchProps</code></summary>

```ts
export interface LhSwitchProps {
  modelValue?: boolean
  disabled?: boolean
  loading?: boolean
  name?: string
  size?: LhComponentSize
  activeText?: string
  inactiveText?: string
  /** Свойство sx для быстрой вёрстки */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhSwitchSize">
<summary><code>LhSwitchSize</code></summary>

```ts
export type LhSwitchSize = LhComponentSize
```

</details>

<details id="type-LhComponentSize">
<summary><code>LhComponentSize</code> <sub>(из @lh-ui/share/core/shared)</sub></summary>

```ts
export type LhComponentSize = (typeof LH_SIZE_CONST)[keyof typeof LH_SIZE_CONST]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const status = ref(false)
const locale = ref('zh-CN')
const messages = computed(() => locale.value === 'zh-CN' ? zhCN : enUS)
const notification = ref(true)
const smallVal = ref(false)
const mediumVal = ref(false)
const largeVal = ref(false)
const disabledVal = ref(true)
const loadingVal = ref(true)
const swName = ref(false)
</script>
