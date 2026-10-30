# Значок

Компонент значков с обширным набором иконок.

## Базовое использование

<DemoBlock title="Базовое использование">
  <div class="demo-row">
    <LhIcon name="star" />
    <LhIcon name="search" />
    <LhIcon name="check" />
    <LhIcon name="close" />
    <LhIcon name="edit" />
    <LhIcon name="delete" />
    <LhIcon name="loading" />
    <LhIcon name="arrow-up" />
    <LhIcon name="arrow-down" />
    <LhIcon name="arrow-left" />
    <LhIcon name="arrow-right" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhIcon } from '@lh-ui/vue3'
</script>

<template>
  <!-- Звезда -->
  <LhIcon name="star" />
  <!-- Поиск -->
  <LhIcon name="search" />
  <!-- Галочка -->
  <LhIcon name="check" />
  <!-- Закрыть -->
  <LhIcon name="close" />
  <!-- Редактировать -->
  <LhIcon name="edit" />
  <!-- Удалить -->
  <LhIcon name="delete" />
  <!-- Загрузка -->
  <LhIcon name="loading" />
  <!-- Стрелка вверх -->
  <LhIcon name="arrow-up" />
  <!-- Стрелка вниз -->
  <LhIcon name="arrow-down" />
  <!-- Стрелка влево -->
  <LhIcon name="arrow-left" />
  <!-- Стрелка вправо -->
  <LhIcon name="arrow-right" />
</template>
```

```vue options
<script>
import { LhIcon } from '@lh-ui/vue3'

export default {
  components: { LhIcon },
}
</script>

<template>
  <!-- Звезда -->
  <LhIcon name="star" />
  <!-- Поиск -->
  <LhIcon name="search" />
  <!-- Галочка -->
  <LhIcon name="check" />
  <!-- Закрыть -->
  <LhIcon name="close" />
  <!-- Редактировать -->
  <LhIcon name="edit" />
  <!-- Удалить -->
  <LhIcon name="delete" />
  <!-- Загрузка -->
  <LhIcon name="loading" />
  <!-- Стрелка вверх -->
  <LhIcon name="arrow-up" />
  <!-- Стрелка вниз -->
  <LhIcon name="arrow-down" />
  <!-- Стрелка влево -->
  <LhIcon name="arrow-left" />
  <!-- Стрелка вправо -->
  <LhIcon name="arrow-right" />
</template>
```

## Различные размеры

<DemoBlock title="Различные размеры">
  <div class="demo-row">
    <LhIcon name="star" size="small" />
    <LhIcon name="star" size="default" />
    <LhIcon name="star" size="large" />
    <LhIcon name="star" size="x-large" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhIcon name="star" size="small" />
  <LhIcon name="star" size="default" />
  <LhIcon name="star" size="large" />
  <LhIcon name="star" size="x-large" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhIcon name="star" size="small" />
  <LhIcon name="star" size="default" />
  <LhIcon name="star" size="large" />
  <LhIcon name="star" size="x-large" />
</template>
```

## Пользовательский цвет

<DemoBlock title="Пользовательский цвет">
  <div class="demo-row">
    <LhIcon name="star" color="#e6a23c" />
    <LhIcon name="search" color="#409eff" />
    <LhIcon name="check" color="#67c23a" />
    <LhIcon name="close" color="#f56c6c" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhIcon name="star" color="#e6a23c" />
  <LhIcon name="search" color="#409eff" />
  <LhIcon name="check" color="#67c23a" />
  <LhIcon name="close" color="#f56c6c" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhIcon name="star" color="#e6a23c" />
  <LhIcon name="search" color="#409eff" />
  <LhIcon name="check" color="#67c23a" />
  <LhIcon name="close" color="#f56c6c" />
</template>
```

## Интернационализация

Сам компонент значка не содержит текстов, но окружающие его надписи можно интернационализировать через `LhConfigProvider` в сочетании с языковыми пакетами.

<DemoBlock title="Интернационализация">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhIcon name="star" />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhIcon, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
</script>

<template>
  <!-- Переключение языкового стандарта -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhIcon name="star" />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhIcon, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhIcon, LhButton },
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
  <!-- Переключение языкового стандарта -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhIcon name="star" />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

## Icon API

### Props

| Свойство | Описание | Тип | По умолчанию |
|--------|------|------|--------|
| name | Название значка | `"star" \| "search" \| "check" \| "close" \| "arrow-up" \| "arrow-down" \| "arrow-left" \| "arrow-right" \| "warning" \| "error" \| "info" \| "loading" \| "plus" \| "minus" \| "edit" \| "delete" \| "setting" \| "user" \| "home" \| "menu" \| "more" \| "download" \| "upload" \| "refresh" \| "folder" \| "file" \| "date" \| "clock" \| "email" \| "phone" \| "location" \| "image" \| "share" \| "bell" \| "filter" \| "eye" \| "link"` | — |
| size | Размер значка | `string \| number` | — |
| color | Цвет значка | `string` | — |
| themeVars | Тематические переменные уровня компонента, переопределяют конфигурацию ConfigProvider | `{ [x: string]: string; }` | — |
| bgPattern | Фоновый узор уровня компонента, переопределяет конфигурацию ConfigProvider | `string` | — |

### Slots

| Слот | Описание |
|--------|------|
| default | Пользовательское содержимое значка |

<style scoped>
.demo-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  align-items: center;
  font-size: 20px;
}
</style>

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Типы

Структура открытых TypeScript-типов этого компонента (автоматически извлечено из `packages/components/icon/src/types.ts` и исходников `@lh-ui/share/core/*`; раскройте каждый пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhIconProps">
<summary><code>LhIconProps</code></summary>

```ts
/**
 * Props компонента Icon
 */
export interface LhIconProps {
  /** Название значка */
  name?: LhIconName
  /** Размер значка */
  size?: string | number
  /** Цвет значка */
  color?: string
  /** Тематические переменные уровня компонента, переопределяют конфигурацию ConfigProvider */
  themeVars?: Record<string, string>
  /** Фоновый узор уровня компонента, переопределяет конфигурацию ConfigProvider */
  bgPattern?: string
}
```

</details>

<details id="type-LhIconSize">
<summary><code>LhIconSize</code></summary>

```ts
export type LhIconSize = string | number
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
import { ref } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const locale = ref('zh-CN')
</script>
