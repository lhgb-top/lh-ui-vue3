# Тег

`LhTag` используется для маркировки и классификации.

## Базовое использование

<DemoBlock title="Базовое использование">
  <div class="demo-row">
    <LhTag>Тег 1</LhTag>
    <LhTag>Тег 2</LhTag>
    <LhTag>Тег 3</LhTag>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhTag } from '@lh-ui/vue3'
</script>

<template>
  <LhTag>Тег 1</LhTag>
  <LhTag>Тег 2</LhTag>
  <LhTag>Тег 3</LhTag>
</template>
```

```vue options
<script>
import { LhTag } from '@lh-ui/vue3'

export default {
  components: { LhTag }
}
</script>

<template>
  <LhTag>Тег 1</LhTag>
  <LhTag>Тег 2</LhTag>
  <LhTag>Тег 3</LhTag>
</template>
```

## Типы

<DemoBlock title="Типы">
  <LhTag type="primary">Основной тег</LhTag>
  <LhTag type="success">Тег успеха</LhTag>
  <LhTag type="warning">Тег предупреждения</LhTag>
  <LhTag type="danger">Тег опасности</LhTag>
  <LhTag type="info">Информационный тег</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTag type="primary">Основной тег</LhTag>
  <LhTag type="success">Тег успеха</LhTag>
  <LhTag type="warning">Тег предупреждения</LhTag>
  <LhTag type="danger">Тег опасности</LhTag>
  <LhTag type="info">Информационный тег</LhTag>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTag type="primary">Основной тег</LhTag>
  <LhTag type="success">Тег успеха</LhTag>
  <LhTag type="warning">Тег предупреждения</LhTag>
  <LhTag type="danger">Тег опасности</LhTag>
  <LhTag type="info">Информационный тег</LhTag>
</template>
```

## Размеры

<DemoBlock title="Размеры">
  <LhTag size="small">Маленький тег</LhTag>
  <LhTag size="medium">Средний тег</LhTag>
  <LhTag size="large">Большой тег</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTag size="small">Маленький тег</LhTag>
  <LhTag size="medium">Средний тег</LhTag>
  <LhTag size="large">Большой тег</LhTag>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTag size="small">Маленький тег</LhTag>
  <LhTag size="medium">Средний тег</LhTag>
  <LhTag size="large">Большой тег</LhTag>
</template>
```

## Закрываемые

<DemoBlock title="Закрываемые">
  <LhTag v-if="show1" closable @close="show1 = false">Тег 1</LhTag>
  <LhTag v-if="show2" type="primary" closable @close="show2 = false">Тег 2</LhTag>
  <LhTag disabled>Отключённый тег</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const show1 = ref(true)
const show2 = ref(true)
</script>

<template>
  <LhTag v-if="show1" closable @close="show1 = false">Тег 1</LhTag>
  <LhTag v-if="show2" type="primary" closable @close="show2 = false">Тег 2</LhTag>
  <LhTag disabled>Отключённый тег</LhTag>
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      show1: true,
      show2: true,
    }
  },
}
</script>

<template>
  <LhTag v-if="show1" closable @close="show1 = false">Тег 1</LhTag>
  <LhTag v-if="show2" type="primary" closable @close="show2 = false">Тег 2</LhTag>
</template>
```

## Скругление и обводка

<DemoBlock title="Скругление и обводка">
  <LhTag round>Скруглённый тег</LhTag>
  <LhTag hit>Тег с обводкой</LhTag>
  <LhTag round hit>Скруглённый с обводкой</LhTag>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTag round>Скруглённый тег</LhTag>
  <LhTag hit>Тег с обводкой</LhTag>
  <LhTag round hit>Скруглённый с обводкой</LhTag>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTag round>Скруглённый тег</LhTag>
  <LhTag hit>Тег с обводкой</LhTag>
  <LhTag round hit>Скруглённый с обводкой</LhTag>
</template>
```

## Пользовательская тема

Применение к тегу пользовательской цветовой темы.

<DemoBlock title="Тема «зеленый сосны»">
  <LhConfigProvider :theme-vars="songhuaTheme">
    <div class="demo-row">
      <LhTag type="primary">Тема «зеленый сосны»</LhTag>
      <LhTag type="success">Успех</LhTag>
    </div>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhTag } from '@lh-ui/vue3'

const songhuaTheme = {
  'primary-color': '#5B8C5A',
  'primary-color-hover': '#7BB079',
  'primary-color-bg': '#E8F5E8',
}
</script>

<template>
  <!-- Локальная тема: «зеленый сосны» -->
  <LhConfigProvider :theme-vars="songhuaTheme">
    <LhTag type="primary">Тема «зеленый сосны»</LhTag>
    <LhTag type="success">Успех</LhTag>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhTag } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhTag },
  data() {
    return {
      songhuaTheme: {
        'primary-color': '#5B8C5A',
        'primary-color-hover': '#7BB079',
        'primary-color-bg': '#E8F5E8',
      },
    }
  },
}
</script>

<template>
  <!-- Локальная тема: «зеленый сосны» -->
  <LhConfigProvider :theme-vars="songhuaTheme">
    <LhTag type="primary">Тема «зеленый сосны»</LhTag>
    <LhTag type="success">Успех</LhTag>
  </LhConfigProvider>
</template>
```

Подробнее о темах см. [Настройка темы](/ru/guide/theme-customization).

## Интернационализация

Текст тега можно переключать между языками через `LhConfigProvider` и языковые пакеты.

<DemoBlock title="Интернационализация">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTag>{{ locale === 'zh-CN' ? '标签' : 'Tag' }}</LhTag>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhTag } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
</script>

<template>
  <!-- Переключение языкового пакета через ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTag>{{ locale === 'zh-CN' ? '标签' : 'Tag' }}</LhTag>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhTag, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhTag, LhButton },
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
  <!-- Переключение языкового пакета через ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhTag>{{ locale === 'zh-CN' ? '标签' : 'Tag' }}</LhTag>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

## Tag API

### Props

| Свойство | Описание | Тип | По умолчанию |
| -------- | -------- | --- | ------------ |
| type | Тип тега | `"primary" \| "success" \| "warning" \| "danger" \| "info" \| "default"` | `'default'` |
| size | Размер | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| closable | Можно ли закрыть тег | `boolean` | `false` |
| disabled | Отключить тег | `boolean` | `false` |
| round | Скруглённые углы | `boolean` | `false` |
| hit | Обводка контуром | `boolean` | `false` |
| onClose | Пользовательная обработка закрытия | `(e: Event) => void` | — |
| sx | Свойство быстрой вёрстки (например `{ mt: 2, w: '50%' }`), преобразуется в инлайновые стили и применяется к корневому элементу | `LhSxProps` | — |

### События

| Событие | Описание | Тип |
| ------- | -------- | --- |
| click | Срабатывает при клике по тегу | `(e: MouseEvent) => void` |
| close | Срабатывает при закрытии тега | `(e: Event) => void` |

### Слоты

| Слот | Описание |
| ---- | -------- |
| default | Содержимое тега |

### Доступность

- Кнопка закрытия — это кнопка со значком, `aria-label` берётся из языкового пакета `tag.close` (на китайском「关闭」) и переключается вместе с языком ConfigProvider
- Значок `<svg>` внутри кнопки закрытия помечен `aria-hidden`, чтобы скринридер не повторял объявление
- Текст тега считывается напрямую, дополнительное именование не требуется

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Определения типов

Компонент экспортирует следующие структуры TypeScript (автоматически извлечено из исходников `packages/components/tag/src/types.ts` и `@lh-ui/share/core/*`; раскройте каждый пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhTagProps">
<summary><code>LhTagProps</code></summary>

```ts
export interface LhTagProps {
  type?: LhTagType
  size?: LhTagSize
  closable?: boolean
  disabled?: boolean
  round?: boolean
  hit?: boolean
  /** Пользовательская обработка закрытия */
  onClose?: (e: Event) => void
  /** Свойство sx для быстрой вёрстки */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhTagSize">
<summary><code>LhTagSize</code></summary>

```ts
export type LhTagSize = LhComponentSize
```

</details>

<details id="type-LhTagType">
<summary><code>LhTagType</code> <sub>(из @lh-ui/share/core/tag)</sub></summary>

```ts
export type LhTagType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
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
import { ref } from 'vue'
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const show1 = ref(true)
const show2 = ref(true)
const songhuaTheme = {
  'primary-color': '#5B8C5A',
  'primary-color-hover': '#7BB079',
  'primary-color-bg': '#E8F5E8',
}
const locale = ref('zh-CN')
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
