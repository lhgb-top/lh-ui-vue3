# Плавающая панель

Фиксированная снизу плавающая панель: якоря (`anchors`) принимают числа px и
строки `'процентов'` (пересчёт по высоте viewport), перетаскивание за заголовок /
область содержимого (`contentDraggable`) следует за рукой (`computeDragHeight` +
отключение переходов в `--dragging`), после отпускания происходит прилипание к
ближайшему якорю (`resolveSnapIndex`). Индекс текущего уровня поддерживает
управляемый `modelValue`, в неуправляемом режиме работает откат к внутреннему
состоянию.

## Базовое использование

Якоря по умолчанию `[60, '40%']` (40% пересчитывается по высоте viewport),
ручка перетаскивания прилипает между нижним и верхним уровнями:

<DemoBlock title="Базовая плавающая панель">
<LhFloatingPanel>
  <div class="panel-body">Содержимое панели: перетащите вверх, чтобы развернуть до 40% высоты viewport</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// Неуправляемый: уровень поддерживается внутри компонента, в change приходит индекс уровня
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>Содержимое панели</div>
  </LhFloatingPanel>
</template>
```

## Управляемый уровень (v-model)

Передача `modelValue` делает компонент управляемым: при отпускании после
перетаскивания генерируются только `update:modelValue` / `change`, уровень
контролируется использующей стороной; если сторона не обновляет значение, панель
откатывается к текущему уровню:

<DemoBlock title="Управляемый уровень">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">Текущий уровень 2 (40% высоты viewport)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## Пользовательские якоря

Числа и проценты можно смешивать, внутри автоматически выполняется пересчёт +
сортировка по возрастанию + удаление дубликатов:

<DemoBlock title="Пользовательские якоря">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">Три уровня: 80px / 30% / 70% высоты viewport</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## Слот заголовка и параметры конфигурации

Слот `header` переопределяет ручку по умолчанию (жест перетаскивания всё равно
работает в области заголовка); при `contentDraggable=false` перетаскивается
только заголовок, а область содержимого нормально прокручивается;
`safeAreaInsetBottom=false` убирает отступ нижней безопасной зоны; `disabled`
отключает перетаскивание:

<DemoBlock title="Пользовательский заголовок">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">Перетащите, чтобы развернуть</div>
  </template>
  <div class="panel-body">Перетаскивается только заголовок (content-draggable=false)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">Перетащите, чтобы развернуть</div>
  </template>
  <div>Содержимое</div>
</LhFloatingPanel>
```

## API

### FloatingPanel Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| anchors | Массив высот прилипания (числа px или строки 'процентов', автоматический пересчёт / сортировка по возрастанию / удаление дубликатов) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | Индекс текущего уровня прилипания (управляемый; не передан — внутреннее состояние) | `number` | — |
| contentDraggable | Область содержимого можно перетаскивать (false — только заголовок) | `boolean` | `true` |
| safeAreaInsetBottom | Отступ нижней безопасной зоны (добавляется модификатор `--safe-area`) | `boolean` | `true` |
| disabled | Отключить перетаскивание | `boolean` | `false` |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

### FloatingPanel Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:modelValue | Изменение уровня прилипания (привязка v-model) | `(index: number)` |
| change | Изменение уровня после прилипания при отпускании | `(anchorIndex: number)` |
| heightChange | Изменение высоты панели (перетаскивание за рукой + прилипание, две ситуации) | `(height: number)` |

### FloatingPanel Slots

| Слот | Описание | scoped-параметры |
| --- | --- | --- |
| header | Область ручки перетаскивания (по умолчанию рендерится индикатор `__handle`, жест перетаскивания всегда привязан к заголовку) | — |
| default | Содержимое панели | — |

### Доступность

`aria-label` корневого узла генерируется функцией `getFloatingPanelAria`
(пользовательский имеет приоритет, иначе «плавающая панель, уровень i / N»);
при `disabled` добавляется модификатор `--disabled`, обрезающий события указателя.

<script setup lang="ts">
import { LhFloatingPanel } from '@lh-ui/vue3'
</script>

<style scoped>
.panel-body {
  padding: 12px 16px;
  color: var(--lh-text-primary, #1D2129);
}
.custom-handle {
  padding: 8px 16px;
  font-size: 13px;
  color: var(--lh-text-secondary, #4E5969);
}
</style>
