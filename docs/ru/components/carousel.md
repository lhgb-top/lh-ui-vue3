# Карусель

Горизонтальная карусель: сенсорное перетаскивание (двойной порог по смещению / скорости),
автоматическое прокручивание (пауза при наведении и во время перетаскивания),
два режима — циклическое закольцевание и ограничение по краям, индикатор-точки
(`bottom` в потоке документа / `overlay` поверх) и стрелки для десktopа.
Вся математика номеров страниц потребляет `@lh-ui/share/core/carousel`.

## Базовое использование

<DemoBlock title="Базовое использование (автопрокрутка + loop)">
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">水墨</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">丹青</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">工笔</div>
  </LhCarousel>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCarousel } from '@lh-ui/vue3'
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>水墨</div>
    <div>丹青</div>
    <div>工笔</div>
  </LhCarousel>
</div>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>水墨</div>
    <div>丹青</div>
    <div>工笔</div>
  </LhCarousel>
</div>
</template>
```

## Нециклический режим + стрелки для desktop-а + управляемый

<DemoBlock title="Нециклический (остановка по краям) + стрелки + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Страница 1</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Страница 2</div>
  </LhCarousel>
</div>
<p class="demo-note">Текущая страница: {{ page }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>Страница 1</div>
    <div>Страница 2</div>
  </LhCarousel>
</div>
<p>Текущая страница: {{ page }}</p>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
  data() {
    return { page: 0 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>Страница 1</div>
    <div>Страница 2</div>
  </LhCarousel>
</div>
<p>Текущая страница: {{ page }}</p>
</template>
```

## Carousel API

### Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| v-model / modelValue | Номер текущей страницы (управляемый; не передан — работает самостоятельно в неуправляемом режиме) | `number` | — |
| autoplay | Интервал автопрокрутки мс (0 / не передан = без автопрокрутки) | `number` | `0` |
| loop | Циклическое закольцевание | `boolean` | `true` |
| indicator | Форма индикатора | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | Положение индикатора | `"bottom" \| "overlay"` | `'bottom'` |
| height | Высота px | `number` | `200` |
| showArrow | Показывать стрелки влево/вправо (на desktop) | `boolean` | `false` |
| disabled | Отключить | `boolean` | `false` |
| ariaLabel | Имя для доступности (не передан — озвучивается номер страницы) | `string` | — |
| sx | Свойства быстрой раскладки | `LhSxProps` | — |

### Events

| Свойство | Описание | Тип |
| --- | --- | --- |
| update:modelValue | Обратная запись управляемого номера страницы | `(value: number)` |
| change | Переключение страницы | `(value: number)` |

### Slots

| Свойство | Описание |
| --- | --- |
| default | Содержимое страниц карусели (по одной странице на каждый прямой дочерний узел) |
| item | Именованный слот постраничного вывода `{ index }` (вместо default) |

### Методы (ref)

| Метод | Описание |
| --- | --- |
| prev() / next() | Предыдущая / следующая страница |
| goTo(index) | Переход к указанной странице |

### Доступность

- Корневой элемент `role="region"` + `aria-roledescription="carousel"`, доступное
  имя берётся из `ariaLabel` или текста озвучивания номера страницы; переключение
  страниц стрелками ←/→; неактивные страницы `aria-hidden`

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
