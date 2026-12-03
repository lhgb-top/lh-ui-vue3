# Диаграмма

`LhChart` — самописный компонент диаграмм без сторонних зависимостей: пять типов
(линия, столбцы, площадь, круг, кольцо), в основе лежит независимый от фреймворка
чистый SVG-движок рендеринга (`@lh-ui/share/core/chart`), цвета серий идут через
CSS-переменные `--lh-chart-*` и едины со светлой/тёмной темой и компонентным
переопределением `ConfigProvider`. Размер составляет около 6% от варианта ECharts
с подключением по требованию.

## Базовое использование (линейный график)

<DemoBlock title="Линейный график type=「line»: подписи категорий + несколько серий">
  <LhChart
    type="line"
    :data="{
      labels: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь'],
      series: [
        { name: 'Выручка', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Издержки', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь'],
      series: [
        { name: 'Выручка', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Издержки', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь'],
      series: [
        { name: 'Выручка', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Издержки', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

## Столбчатая диаграмма и стек

<DemoBlock title="Столбчатая диаграмма type=「bar»: stack включает стек, round — скруглённые столбцы">
  <LhChart
    type="bar"
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Восток Китая', data: [120, 150, 140, 180] },
        { name: 'Север Китая', data: [80, 95, 110, 130] },
      ],
    }"
  />
  <LhChart
    type="bar"
    stack
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Восток Китая', data: [120, 150, 140, 180] },
        { name: 'Север Китая', data: [80, 95, 110, 130] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Восток Китая', data: [120, 150, 140, 180] },
        { name: 'Север Китая', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Восток Китая', data: [120, 150, 140, 180] },
        { name: 'Север Китая', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

## Диаграмма площади и сглаживание

<DemoBlock title="Диаграмма площади type=「area」+ smooth: монотонная кубическая кривая Безье, без перерегулирования">
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'],
      series: [{ name: 'Активные пользователи', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'],
      series: [{ name: 'Активные пользователи', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница'],
      series: [{ name: 'Активные пользователи', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

## Круговая и кольцевая диаграммы

<DemoBlock title="Круговая / кольцевая диаграмма type=「pie」「donut»: берётся первая серия, секции можно скрывать кликом по легенде">
  <LhChart
    type="donut"
    :data="{
      labels: ['Прямой переход', 'Поисковые системы', 'Внешние ссылки', 'Другое'],
      series: [{ name: 'Источник трафика', data: [335, 310, 234, 135] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['Прямой переход', 'Поисковые системы', 'Внешние ссылки', 'Другое'],
      series: [{ name: 'Источник трафика', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['Прямой переход', 'Поисковые системы', 'Внешние ссылки', 'Другое'],
      series: [{ name: 'Источник трафика', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

## Пустое состояние и загрузка

<DemoBlock title="loading — маска загрузки; при пустых данных рендерится пустое состояние">
  <LhChart
    :loading="true"
    :data="{
      labels: ['Январь', 'Февраль'],
      series: [{ name: 'Выручка', data: [30, 60] }],
    }"
  />
  <LhChart :data="{ labels: [], series: [] }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhChart } from '@lh-ui/vue3'

const loading = ref(true)
const data = ref({ labels: [], series: [] })
</script>

<template>
  <LhChart loading :data="data" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { loading: true, data: { labels: [], series: [] } }
  },
}
</script>

<template>
  <LhChart :loading="loading" :data="data" />
</template>
```

## API

### Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Тип диаграммы | `'line' \| 'bar' \| 'area' \| 'pie' \| 'donut'` | `'line'` |
| data | Данные диаграммы (подписи категорий + серии; pie / donut берут первую серию) | `LhChartData` | — |
| height | Высота полотна px | `number` | `320` |
| smooth | Сглаживание линии / площади (монотонная кривая Безье, без перерегулирования) | `boolean` | `false` |
| stack | Стек (только bar / area; отрицательные значения считаются как 0) | `boolean` | `false` |
| round | Скругление столбцов (только bar) | `boolean` | `false` |
| legend | Легенда (кликом можно скрывать/показывать серии) | `boolean` | `true` |
| tooltip | Всплывающая подсказка (притяжение к категории) | `boolean` | `true` |
| grid | Сетка и подписи осей | `boolean` | `true` |
| animated | Анимация появления (только при первом рендере) | `boolean` | `true` |
| precision | Верхний предел знаков после запятой в значениях | `number` | `2` |
| innerRadius | Доля внутреннего радиуса круговой диаграммы (для donut по умолчанию 0.6) | `number` | `0` |
| loading | Маска загрузки | `boolean` | `false` |
| ariaLabel | Доступное имя (по умолчанию берётся из данных) | `string` | — |
| themeVars | Переменные темы на уровне компонента (ключам автоматически добавляется префикс `--lh-`) | `Record<string, string>` | — |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

### Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| legend-change | Срабатывает при переключении видимости серии кликом по легенде | `(legend: { name: string; hidden: boolean }[])` |

### Структура данных data

```ts
interface LhChartData {
  /** Подписи категорий; при отсутствии берётся индекс */
  labels?: string[]
  /** Серии данных; pie / donut берут первую серию */
  series: { name: string; data: number[]; color?: string }[]
}
```

### Доступность

- Корневой узел `role="img"` + `aria-label` (при отсутствии `ariaLabel` берётся тип диаграммы + имена серий)
- Встроенная визуально скрытая таблица исходных данных (`.lh-chart__sr-table`), доступная для чтения скринридером
- Элементы легенды — нативные `button` + `aria-pressed`, работают с клавиатуры
- При системной настройке «уменьшить эффекты движения» анимация появления пропускается (`prefers-reduced-motion`)

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->
<!-- lh-types:end -->
