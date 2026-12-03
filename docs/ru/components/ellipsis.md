# Ellipsis усечение текста

Усечение текста: многострочное усечение идёт приоритетно через CSS `line-clamp` (количество
строк задаётся CSS-переменной `--lh-ellipsis-rows`), усечение посередине (`middle`)
идёт через JS-обрезку (`truncateMiddle`, едино на всех платформах); обслуживает
сценарии «развернуть / свернуть, усечение посередине, Customный action» (для
простого усечения continue используйте ellipsis компонента Text). Обрезка и
пересчёт состояний полностью потребляют чистую логику
`@lh-ui/share/core/ellipsis`.

## Базовое использование

<DemoBlock title="Усечение в одну / несколько строк (CSS line-clamp)">
<div class="demo-row">
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui — это семейство cross-платформенных библиотек компонентов, два направления, восемь репозиториев'
</script>

<template>
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</template>
```

## Усечение посередине (middle)

`position="middle"` работает только в одну строку, обрезка идёт через JS с
сохранением начала и конца:

<DemoBlock title="Усечение посередине">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## Развернуть / свернуть

`expandable` рендерит action; передача `expanded` делает компонент управляемым
(v-model), клик вызывает `change` / `clickAction` / `update:expanded`:

<DemoBlock title="Развернуть / свернуть (неуправляемый + текст action из языкового пакета)">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## API

### Ellipsis Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текстовое содержимое | `string` | — |
| rows | Количество строк в свёрнутом состоянии (≥1, недопустимое значение считается как 1) | `number` | `1` |
| expandable | Можно ли развернуть (рендерит action) | `boolean` | `false` |
| expanded | Развёрнутое состояние (управляемое; не передан — управляется внутренним состоянием) | `boolean` | — |
| actionText | Текст action (не передан — языковой пакет ellipsis.expand/collapse) | `string` | — |
| position | Место усечения (`end` / `middle`; middle только в одну строку) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | Имя для доступности (не передан — сокращение первых 40 символов содержимого) | `string` | — |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

### Ellipsis Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:expanded | Изменение развёрнутого состояния (обратная запись управляемого) | `expanded: boolean` |
| change | Изменение развёрнутого состояния (клик по action) | `expanded: boolean` |
| clickAction | Клик по action (одновременно с change) | — |

### Доступность

action — самостоятельный элемент, получающий фокус (`role="button"` + `tabindex="0"`,
срабатывает по Enter / Space), `aria-expanded` синхронизирован с развёрнутым
состоянием; `aria-label` корневого узла берётся из `ellipsisLabel` или сокращения
содержимого.

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui — это семейство cross-платформенных библиотек компонентов, два направления, восемь репозиториев, десять сайтов документации, всего десять репозиториев.'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
