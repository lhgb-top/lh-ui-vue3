# CircleProgress кольцевой индикатор

Кольцевой индикатор прогресса: `viewBox` масштабируется пропорционально `size`
(в отличие от фиксированного полотна 100×100 у circle-формы компонента progress),
радиус, длина окружности и `stroke-dasharray` полностью вычисляются чистой логикой
`@lh-ui/share/core/circle-progress`
(`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`),
визуально без расхождений. Поддерживаются градиент (`color` массив), Customный
начальный угол (`startAngle`), направление против часовой стрелки (`clockwise`),
форма концов штриха (`linecap`) и форматирование текста (`format`).

## Базовое использование

<DemoBlock title="Управляемый процент">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// Чисто управляемый компонент: не генерирует события сам, процент задаётся внешним состоянием
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## Градиент

Если `color` передан массивом (≥2 элементов), компонент рендерит единственный
`linearGradient` в `defs` (id формируется из uid экземпляра, поэтому у нескольких
экземпляров нет конфликтов имён), а концы градиента соответствуют концам массива:

<DemoBlock title="Градиентное кольцо">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## Направление и начальный угол

При `clockwise=false` к svg добавляется зеркальное отражение `scaleX(-1)`;
`startAngle` отсчитывается от направления «12 часов» и считается положительным
по часовой стрелке (0 = верх, 90 = 3 часа, 180 = низ, 270 = 9 часов):

<DemoBlock title="Направление и начальная точка">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## Свой текст и цвет дорожки

`format` форматирует текст по умолчанию; слот default переопределяет весь текст;
`trackColor` пробрасывает цвет дорожки (если не передан — берётся токен
`--lh-bg-color-disabled`):

<DemoBlock title="Текст и дорожка">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `Выполнено ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">Прогресс {{ percentage }} баллов</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Процент прогресса 0-100 (управляемый, по умолчанию 0, при выходе за пределы автоматически ограничивается) | `number` | `0` |
| size | Размер кольца px (диаметр) | `number` | `120` |
| strokeWidth | Ширина штриха px | `number` | `6` |
| color | Цвет прогресса: строка с одним цветом или массив для градиента (массив ≥2 элементов, концы массива — концы градиента) | `string \| string[]` | — |
| trackColor | Цвет дорожки (если не передан — токен lh-circle-progress-track) | `string` | — |
| clockwise | По часовой стрелке (по умолчанию true) | `boolean` | `true` |
| startAngle | Начальный угол (градусы, 0 = направление «12 часов», считается положительным по часовой стрелке) | `number` | `0` |
| showText | Показывать текст с процентом по умолчанию | `boolean` | `true` |
| format | Форматирование текста (по умолчанию округлённый процент со знаком) | `LhCircleProgressFormatter` | — |
| linecap | Форма концов штриха (по умолчанию round) | `LhCircleProgressLinecap` | `'round'` |
| label | Доступное имя | `string` | — |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

### CircleProgress Slots

| Слот | Описание | scoped-параметры |
| --- | --- | --- |
| default | Переопределяет текст с процентом по умолчанию | `{ percentage: number }` |

### Доступность

Корневой узел `role="progressbar"` с `aria-valuemin=0` / `aria-valuemax=100` /
`aria-valuenow=ограниченный процент`; `label` служит доступным именем (рекомендуется
передавать, если видимого текста нет). Контейнер текста имеет
`pointer-events: none` и не мешает взаимодействию.

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
