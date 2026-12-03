# Tabbar

Нижняя панель вкладок уровня приложения: индекс активного элемента
(управляемый `modelValue` с откатом на внутреннее состояние), значок /
значок активного состояния, бейджи (числовой перелимит `99+` или точка).
Маршрутизация намеренно не интегрирована (порождаются только `select` +
`update:modelValue`, навигацию подключает само приложение).

Расчёт активного состояния (клампинг выхода за диапазон), форматирование
бейджей, имена классов и aria-метки полностью приходят из чистых функций
`@lh-ui/share/core/tabbar`.

## Базовое использование

`items` содержит элементы вкладок (`text` обязательно, `icon` / `activeIcon`
необязательны). В демо используется `:fixed="false"` для строкового
отображения, а в реальном приложении `fixed` закрепляет панель в нижней части
области просмотра:

<DemoBlock title="Базовое использование">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'Главная', icon: 'home' },
  { text: 'Обзор', icon: 'search' },
  { text: 'Профиль', icon: 'user' },
]
</script>

<template>
  <!-- Базовое использование -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'Главная', icon: 'home' },
        { text: 'Обзор', icon: 'search' },
        { text: 'Профиль', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- Базовое использование -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

При переключении компонент порождает `update:modelValue` (новый индекс) и
`select` (индекс активного элемента, согласно контракту пяти платформ);
привязка `v-model` делает его
управляемым, иначе используется внутреннее состояние:

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## Бейджи и отключённые элементы

`badge` — число (`>99` показывает `99+`) или `true` (точка); `dot` — точечный
индикатор, уступающий `badge` при одновременной передаче; `disabled`
высвечивает элемент серым и блокирует клик:

<DemoBlock title="Бейджи и отключённые элементы">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'Сообщения', icon: 'message', badge: 5 },
  { text: 'Задачи', icon: 'task', badge: 120 },
  { text: 'События', icon: 'star', dot: true },
  { text: 'Профиль', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- Бейджи и отключённые элементы -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'Сообщения', icon: 'message', badge: 5 },
        { text: 'Задачи', icon: 'task', badge: 120 },
        { text: 'События', icon: 'star', dot: true },
        { text: 'Профиль', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- Бейджи и отключённые элементы -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## Фиксация снизу и безопасная зона

`fixed` (по умолчанию `true`) закрепляет панель в нижней части области
просмотра (z-index 1050, выше navbar и ниже стека оверлеев);
`placeholder` (по умолчанию `true`) рендерит распорку той же высоты, чтобы
контент не схлопывался; `safeAreaInsetBottom` (по умолчанию `true`)
оставляет безопасную зону на экранах с вырезом:

```vue
<LhTabbar :items="items" v-model="active" />
<!-- Эквивалент значений по умолчанию: fixed + placeholder + safe-area-inset-bottom включены -->
```

## API

### Tabbar Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Индекс активного элемента (управляемый; внутренний откат, если не передан) | `number` | — |
| items | Список элементов вкладок | `LhTabbarItem[]` | `() => []` |
| fixed | Фиксация снизу | `boolean` | `true` |
| placeholder | Защита от схлопывания при fixed | `boolean` | `true` |
| safeAreaInsetBottom | Нижняя безопасная зона | `boolean` | `true` |
| label | Доступное имя (по умолчанию «lh-tabbar») | `string` | — |
| sx | свойства быстрого layout sx | `LhSxProps` | — |

### Tabbar Items

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| text | Подпись вкладки | `string` | — |
| icon | Имя значка | `string` | — |
| activeIcon | Значок активного состояния (откатывается на icon) | `string` | — |
| dot | Точечный индикатор (несовместим с badge: badge приоритетнее) | `boolean` | `false` |
| badge | Числовой бейдж (>99 показывает 99+; true рисует точку) | `number \| true` | — |
| disabled | Отключить элемент | `boolean` | `false` |

### Tabbar Events

| Событие | Описание | Коллбэк |
| --- | --- | --- |
| update:modelValue | Изменение активного индекса | `(index: number)` |
| select | Порождается при клике по неотключённому элементу | `(index: number)` |

### Доступность

- Каждый элемент — настоящая `<button>`; `aria-label` по умолчанию «{text}, элемент {n}», для активного добавляется «текущий»
- Активный элемент несёт `aria-current="true"`, а отключённые — атрибут `disabled`, обрезающий клики
- Вышедший за диапазон `modelValue` клампится в допустимый индекс (clampTabbarIndex из core)

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: 'Главная', icon: 'home' },
  { text: 'Обзор', icon: 'search' },
  { text: 'Профиль', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: 'Сообщения', icon: 'message', badge: 5 },
  { text: 'Задачи', icon: 'task', badge: 120 },
  { text: 'События', icon: 'star', dot: true },
  { text: 'Профиль', icon: 'user', disabled: true },
]
</script>
