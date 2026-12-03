# Navbar

Верхняя навигационная панель уровня приложения: центральный заголовок с
левой / правой областями действий (текст и / или значок). `fixed` фиксирует её
сверху, а `placeholder` предотвращает схлопывание контента. Решения по рендеру
(показывать ли каждую сторону, имена классов, aria-метки) полностью приходят
из чистых функций `@lh-ui/share/core/navbar`; экранный ярлык левой кнопки
использует локализованное слово «назад».

Граница с `Menu`: `Menu` — это внутристраничное навигационное меню
(многоуровневое / вертикальное); `Navbar` — верхняя панель в стиле мобильного
приложения (назад + заголовок + действие).

## Базовое использование

`title` — центральный заголовок (боковые области используют `flex: 1` для
центрирования, длинный текст обрезается). `leftText` / `rightText`
управляют боковыми кнопками, а клики порождают `left-click` / `right-click`:

<DemoBlock title="Базовое использование">
  <LhNavbar title="Детали заказа" left-text="Назад" right-text="Ещё" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Базовое использование -->
  <LhNavbar title="Детали заказа" left-text="Назад" right-text="Ещё" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Базовое использование -->
  <LhNavbar title="Детали заказа" left-text="Назад" right-text="Ещё" />
</template>
```

## Кнопки со значками

`leftIcon` / `rightIcon` принимают имя значка `lh-icon` и могут сочетаться
с текстом (отступ внутри кнопки задаётся `--lh-spacing-xs` из таблицы
стилей). Без текста экранный ярлык левой кнопки откатывается на
локализованное слово «назад»:

<DemoBlock title="Кнопки со значками">
  <LhNavbar title="Сообщения" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Кнопки со значками -->
  <LhNavbar title="Сообщения" left-icon="arrow-left" right-icon="more" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Кнопки со значками -->
  <LhNavbar title="Сообщения" left-icon="arrow-left" right-icon="more" />
</template>
```

## Без разделителя и слоты

`bordered` по умолчанию `true` (нижний разделитель из дизайн-токенов);
`false` убирает его. Слоты `title` / `left` / `right` переопределяют props:

<DemoBlock title="Без разделителя и слоты">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">Свой левый</span>
    </template>
    <template #title>Свой заголовок</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Без разделителя и слоты -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>Свой левый</span>
    </template>
    <template #title>Свой заголовок</template>
  </LhNavbar>
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Без разделителя и слоты -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>Свой левый</span>
    </template>
    <template #title>Свой заголовок</template>
  </LhNavbar>
</template>
```

## Фиксация сверху

`fixed` закрепляет панель в верхней части области просмотра (z-index 1000,
ниже стека оверлеев); `placeholder` по умолчанию следует за `fixed` и
рендерит распорку той же высоты, чтобы контент не схлопывался:

```vue
<LhNavbar title="Фиксированная" fixed />
<!-- Явный эквивалент: fixed + placeholder -->
<LhNavbar title="Фиксированная" fixed :placeholder="true" />
```

## API

### Navbar Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Центральный заголовок | `string` | — |
| leftText | Текст левой кнопки (можно сочетать с leftIcon) | `string` | — |
| leftIcon | Имя левого значка | `string` | — |
| rightText | Текст правой кнопки (можно сочетать с rightIcon) | `string` | — |
| rightIcon | Имя правого значка | `string` | — |
| bordered | Нижний разделитель | `boolean` | `true` |
| fixed | Фиксация сверху | `boolean` | `false` |
| placeholder | Защита от схлопывания при fixed (по умолчанию следует за fixed) | `boolean` | — |
| label | Доступное имя (по умолчанию «lh-navbar») | `string` | — |
| sx | свойства быстрого layout sx | `LhSxProps` | — |

### Navbar Events

| Событие | Описание | Коллбэк |
| --- | --- | --- |
| left-click | Клик по левой кнопке (семантика «назад») | `(event: MouseEvent)` |
| right-click | Клик по правой кнопке (семантика действия) | `(event: MouseEvent)` |

### Navbar Slots

| Слот | Описание |
| --- | --- |
| title | Центральный заголовок (переопределяет prop title) |
| left | Содержимое левой кнопки (при наличии рендерит левую область; переопределяет leftText/leftIcon) |
| right | Содержимое правой кнопки (при наличии рендерит правую область; переопределяет rightText/rightIcon) |

### Доступность

- Корень — семантический `<nav>`; `aria-label` по умолчанию фиксированный, переопределяется через `label`
- Боковые кнопки — настоящие `<button>`; левая читает `leftText` или локализованное «назад»
- Высота следует нативному токену navbar (44px), контур виден при `focus-visible`

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
