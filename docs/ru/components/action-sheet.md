# ActionSheet

Нижнее меню действий для мобильных: список `items` (смежные элементы с
общим `group` группируются, отключённые высвечиваются серым,
`color: 'danger'` отмечает разрушительное действие), необязательный
заголовок и кнопка отмены. Видимость — управляемый `modelValue` (тот же
контракт, что у Dialog); маска и стек оверлеев переиспользуют overlay-систему
репозитория (Esc закрывает только верхний слой, блокировка прокрутки,
ловушка фокуса).

Группировка, семантика отключения, решения по закрытию маской и имена
классов полностью приходят из чистых функций
`@lh-ui/share/core/action-sheet`; если `cancelText` не передан, надпись
кнопки отмены берётся из языкового пакета.

## Базовое использование

`items` содержит действия (`name` обязательно, `subname` — вторая строка).
Клик по включённому действию порождает `select` (ссылка на элемент +
глобальный индекс) и закрывает панель:

<DemoBlock title="Базовое использование">
  <LhButton @click="visible1 = true">Открыть ActionSheet</LhButton>
  <LhActionSheet v-model="visible1" title="Выберите действие" :items="baseItems" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible = ref(false)
const items = [
  { name: 'Сделать снимок', subname: 'С камеры' },
  { name: 'Выбрать из альбома' },
]
</script>

<template>
  <!-- Базовое использование -->
  <LhButton @click="visible = true">Открыть ActionSheet</LhButton>
  <LhActionSheet v-model="visible" title="Выберите действие" :items="items" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'Сделать снимок', subname: 'С камеры' },
        { name: 'Выбрать из альбома' },
      ],
    }
  },
}
</script>

<template>
  <!-- Базовое использование -->
  <LhButton @click="visible = true">Открыть ActionSheet</LhButton>
  <LhActionSheet v-model="visible" title="Выберите действие" :items="items" />
</template>
```

## Группы, отключение и опасное действие

Смежные элементы с общим `group` образуют секцию (серый разделитель между
секциями); `disabled` высвечивает элемент серым и не реагирует на клик;
`color: 'danger'` использует токен опасности, а любой другой цвет
применяется инлайново:

<DemoBlock title="Группы и опасное действие">
  <LhButton @click="visible2 = true">Удалить фото</LhButton>
  <LhActionSheet
    v-model="visible2"
    :items="groupItems"
    cancel-text="Отмена"
    @select="onSelect"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'
import type { LhActionSheetItem } from '@lh-ui/vue3'

const visible = ref(false)
const items: LhActionSheetItem[] = [
  { name: 'Установить как обои' },
  { name: 'Редактировать метки', group: 'edit' },
  { name: 'Повернуть и обрезать', group: 'edit' },
  { name: 'Удалить', color: 'danger' },
]

function onSelect(item: LhActionSheetItem, index: number) {
  console.log(item.name, index)
}
</script>

<template>
  <!-- Группы и опасное действие -->
  <LhButton @click="visible = true">Удалить фото</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="Отмена" @select="onSelect" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'Установить как обои' },
        { name: 'Редактировать метки', group: 'edit' },
        { name: 'Повернуть и обрезать', group: 'edit' },
        { name: 'Удалить', color: 'danger' },
      ],
    }
  },
  methods: {
    onSelect(item, index) {
      console.log(item.name, index)
    },
  },
}
</script>

<template>
  <!-- Группы и опасное действие -->
  <LhButton @click="visible = true">Удалить фото</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="Отмена" @select="onSelect" />
</template>
```

## Поведение закрытия

Клик по маске (`closeOnClickMask`, по умолчанию `true`) и нажатие Esc (когда
панель — верхний слой) закрывают её и порождают `update:modelValue`; кнопка
отмены порождает `cancel` (пустая строка скрывает её):

```vue
<!-- Не закрывать по клику на маску (элементы / отмена / Esc остаются рабочими) -->
<LhActionSheet v-model="visible" :items="items" :close-on-click-mask="false" />

<!-- Скрыть кнопку отмены -->
<LhActionSheet v-model="visible" :items="items" cancel-text="" />
```

## API

### ActionSheet Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Видимость (управляемый) | `boolean` | `false` |
| items | Список элементов действий | `LhActionSheetItem[]` | `() => []` |
| title | Заголовок панели | `string` | — |
| cancelText | Надпись кнопки отмены (пустая строка скрывает; по умолчанию слово языка для «отмены») | `string` | — |
| closeOnClickMask | Закрывать по клику на маску | `boolean` | `true` |
| safeAreaInsetBottom | Нижняя безопасная зона | `boolean` | `true` |
| sx | свойства быстрого layout sx (применяются к панели) | `LhSxProps` | — |

### ActionSheet Items

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| name | Название действия | `string` | — |
| subname | Второе описание (серая строка) | `string` | — |
| disabled | Отключить элемент (серый, без клика) | `boolean` | `false` |
| color | Цвет текста (`'danger'` использует токен опасности; прочие значения инлайново) | `string` | — |
| group | Ключ группы (смежные элементы с одним ключом образуют группу; без ключа — группа по умолчанию) | `string` | — |

### ActionSheet Events

| Событие | Описание | Коллбэк |
| --- | --- | --- |
| update:modelValue | Изменение видимости | `(value: boolean)` |
| select | Порождается при клике по включённому элементу (затем панель закрывается) | `(item: LhActionSheetItem, index: number)` |
| cancel | Порождается при клике по кнопке отмены (затем панель закрывается) | — |

### Доступность

- Корень панели несёт `role="dialog"` и `aria-modal="true"`; `aria-label` берётся из `title` или фиксированной метки
- При открытии фокус захватывается внутрь панели и возвращается при закрытии (та же реализация, что у Dialog / Drawer)
- Каждый элемент — настоящая `<button>`, а отключённые несут атрибут `disabled`

<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible1 = ref(false)
const baseItems = [
  { name: 'Сделать снимок', subname: 'С камеры' },
  { name: 'Выбрать из альбома' },
]
const visible2 = ref(false)
const groupItems = [
  { name: 'Установить как обои' },
  { name: 'Редактировать метки', group: 'edit' },
  { name: 'Повернуть и обрезать', group: 'edit' },
  { name: 'Удалить', color: 'danger' },
]

function onSelect(item: { name: string }, index: number) {
  console.log(item.name, index)
}
</script>
