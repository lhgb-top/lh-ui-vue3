# Поиск

Поле поиска: shell с поисковой семантикой для input (форма + клавиша поиска +
отмена). Дебаунс-срабатывание (многократный ввод в пределах окна объединяется
в одну `update:modelValue`), определение клавиши поиска (Enter / confirm-type
в мини-программах), имена классов и видимость очистки — всё потребляет чистую логику
`@lh-ui/share/core/search`; кнопка очистки переиспользует визуальный стиль
`__clear` компонента input.

## Базовое использование

<DemoBlock title="Базовое использование (дебаунз-обратная запись + отправка по Enter)">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value" placeholder="Введите ключевое слово" :aria-label="'Поиск товаров'" @search="onSearch" @clear="onClear">
    </LhSearch>
  </div>
  <p class="demo-note">Текущее значение: {{ value }}, отправлено {{ times }} раз ({{ last || 'ещё не отправлено' }})</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const times = ref(0)
const last = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `Отправлено «${v}»`
}
function onClear() {
  last.value = 'Очищено'
}
</script>

<template>
  <LhSearch v-model="value" placeholder="Введите ключевое слово" @search="onSearch" @clear="onClear" />
</template>
```

## Форма и кнопка отмены

`shape="square"` — квадратные углы; кнопка отмены рендерится, только если в
`cancelText` передана непустая строка (клик вызывает событие `cancel`,
на бизнес-стороне часто используется вместе с потерей фокуса для сворачивания
клавиатуры).

<DemoBlock title="Квадратные углы + кнопка отмены">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value2" shape="square" cancel-text="Отмена" @cancel="onCancel">
    </LhSearch>
  </div>
  <p class="demo-note">{{ cancelTip }}</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value2 = ref('Помада')
const cancelTip = ref('')
function onCancel() {
  cancelTip.value = 'Нажата отмена'
}
</script>
```

## Отключение и только для чтения

Отключённое состояние не допускает фокус-взаимодействия; состояние «только
для чтения» допускает фокус, но не ввод (кнопка очистки не показывается в
обоих состояниях).

```vue
<LhSearch model-value="Фиксированное слово" disabled />
<LhSearch model-value="Только для чтения" readonly />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Поисковое слово (управляемое, v-model) | `string` | `''` |
| placeholder | Текст-плейсхолдер | `string` | `''` |
| shape | Форма | `"round" \| "square"` | `'round'` |
| clearable | Показывать кнопку очистки при наличии значения | `boolean` | `true` |
| disabled | Отключить | `boolean` | `false` |
| readonly | Только для чтения (фокус возможен, ввод невозможен) | `boolean` | `false` |
| maxLength | Максимальная длина ввода | `number` | — |
| cancelText | Текст кнопки отмены (не передано / пустая строка = не рендерится) | `string` | — |
| ariaLabel | Имя для доступности (не передано — откат к placeholder / значению) | `string` | — |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

## Events

| Событие | Описание | Данные |
| --- | --- | --- |
| update:modelValue | Изменение поискового слова (обратный вызов после объединения дебаунзом; путь обратной записи v-model) | `value: string` |
| search | Отправка поиска (Enter / клавиша поиска в мини-программах) | `value: string` |
| cancel | Клик по кнопке отмены | — |
| clear | Клик по кнопке очистки (после очистки записывается пустая строка) | — |
| focus | Получение фокуса | — |
| blur | Потеря фокуса (перед потерей фокуса сбрасывается отложенное дебаунз-значение) | — |

## Slots

| Название | Описание |
| --- | --- |
| prefix | Область префикса (по умолчанию иконка поиска ⌕) |

## Доступность

Если `aria-label` корневого узла не передан, откат идёт по цепочке
`ariaLabel > placeholder > значение`; кнопка очистки имеет собственный
`aria-label="Очистить"`; сам элемент ввода не дублирует имя.

## Кросс-платформенные отличия

- Три web-платформы: отправка по Enter + дебаунз-обратная запись;
  uniapp / wxapp / alipay используют `confirm-type="search"` нативного input
  и отображают `bindconfirm` на событие `search`
- В состоянии «только для чтения» / «отключено» кнопка очистки также не
  показывается на трёх платформах мини-программ (единообразное вычисление чистой функцией)

<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const value2 = ref('Помада')
const times = ref(0)
const last = ref('')
const cancelTip = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `Отправлено «${v}»`
}
function onClear() {
  last.value = 'Очищено'
}
function onCancel() {
  cancelTip.value = 'Нажата отмена'
}
</script>

