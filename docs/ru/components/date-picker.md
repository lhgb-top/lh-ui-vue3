# Выбор даты

`LhDatePicker` — компонент для выбора даты и времени; поддерживает режимы выбора даты, месяца, года и другие.

## Базовое использование

<DemoBlock title="Базовое использование">
  <LhDatePicker v-model="baseDate" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const baseDate = ref(new Date(2024, 0, 1))
</script>

<template>
  <LhDatePicker v-model="baseDate" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      baseDate: new Date(2024, 0, 1),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="baseDate" />
</template>
```

## Недоступное состояние

<DemoBlock title="Недоступное состояние">
  <LhDatePicker v-model="disabledDate" disabled />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const disabledDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="disabledDate" disabled />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      disabledDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="disabledDate" disabled />
</template>
```

## Форматирование даты

<DemoBlock title="Форматирование даты">
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const formatDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      formatDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</template>
```

## Кнопка очистки

<DemoBlock title="Кнопка очистки">
  <LhDatePicker v-model="clearDate" clearable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const clearDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="clearDate" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      clearDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="clearDate" clearable />
</template>
```

## Размер

<DemoBlock title="Размер">
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const smallDate = ref(new Date())
const mediumDate = ref(new Date())
const largeDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      smallDate: new Date(),
      mediumDate: new Date(),
      largeDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</template>
```

## Режим выбора

`mode` поддерживает `'date'` (по умолчанию) / `'month'` / `'year'`. Внутри панели по клику на заголовок выполняется пошаговое углубление: дата → месяц → год; в режимах месяца/года панель открывается сразу на нужной сетке, а кликом выбирается значение и панель закрывается (без нижних кнопок).

<DemoBlock title="Режимы месяца и года">
  <div class="demo-row">
    <LhDatePicker v-model="monthDate" mode="month" />
    <LhDatePicker v-model="yearDate" mode="year" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const monthDate = ref(new Date())
const yearDate = ref(new Date(2024, 0, 1))
</script>

<template>
  <LhDatePicker v-model="monthDate" mode="month" />
  <LhDatePicker v-model="yearDate" mode="year" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      monthDate: new Date(),
      yearDate: new Date(2024, 0, 1),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="monthDate" mode="month" />
  <LhDatePicker v-model="yearDate" mode="year" />
</template>
```

## Плейсхолдер, только чтение и настройка

`placeholder` задаёт плейсхолдер; `readonly` — только для чтения (панель можно просматривать, но нельзя выбирать); `range-separator` — пользовательский разделитель диапазона; `cell-class-name` добавляет пользовательский класс к ячейке даты; `popper-class` настраивает стили панели.

<DemoBlock title="placeholder / readonly / range-separator">
  <LhDatePicker v-model="dp1" placeholder="Выберите дату заезда" />
  <LhDatePicker :model-value="dp2" readonly />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const dp1 = ref(null)
const dp2 = ref(new Date())
</script>

<template>
  <!-- Плейсхолдер -->
  <LhDatePicker v-model="dp1" placeholder="Выберите дату заезда" />
  <!-- Только для чтения -->
  <LhDatePicker :model-value="dp2" readonly />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      dp1: null,
      dp2: new Date(),
    }
  },
}
</script>

<template>
  <!-- Плейсхолдер -->
  <LhDatePicker v-model="dp1" placeholder="Выберите дату заезда" />
  <!-- Только для чтения -->
  <LhDatePicker :model-value="dp2" readonly />
</template>
```

## DatePicker API

> **Внимание**: выбор `datetime` / диапазона сейчас **существует только на уровне типов, соответствующий UI выбора отсутствует** (столбцы времени и панель диапазона не реализованы, см. P-08 в журнале семейства). При передаче значения диапазона `[Date, Date]` снаружи панель отображается корректно, но подтверждение в панели не перезаписывает значение диапазона.

| Свойство            | Описание             | Тип                                                   | По умолчанию      |
| --------------- | ---------------- | ------------------------------------------------------ | ----------- |
| modelValue | Привязанная дата | `Date \| [Date, Date]` | `null` |
| mode | Режим выбора | `"date" \| "month" \| "year" \| "datetime"` | `'date'` |
| size | Размер | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | Отключён ли компонент | `boolean` | `false` |
| clearable | Показывать ли кнопку очистки | `boolean` | `true` |
| placeholder | Плейсхолдер (если не передано, генерируется по format из языкового пакета `datepicker.year/month`) | `string` | `''` |
| format | Формат даты | `string` | `'yyyy-MM-dd'` |
| readonly | Поле ввода только для чтения | `boolean` | `true` |
| rangeSeparator | Разделитель диапазона | `string` | `'~'` |
| cellClassName | — | `(date: Date) => string` | — |
| popperClass | — | `string` | — |
| sx | Сокращённые свойства компоновки (например `{ mt: 2, w: '50%' }`), преобразуются в инлайн-стили и применяются к корневому элементу триггера (на всплывающую панель не влияют) | `LhSxProps` | — |

## DatePicker Events

| Событие             | Описание             | Тип                                  |
| ------------------ | ---------------- | ------------------------------------- |
| update:model-value | Срабатывает при изменении значения     | `(value: Date \| [Date, Date]) => void` |
| change             | Срабатывает при подтверждении изменения значения | `(value: Date \| [Date, Date]) => void` |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Типы

TypeScript-типы, экспортируемые этим компонентом (извлечены автоматически из `packages/components/date-picker/src/types.ts` и исходников `@lh-ui/share/core/*`; раскройте нужный пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhDatePickerProps">
<summary><code>LhDatePickerProps</code></summary>

```ts
export interface LhDatePickerProps {
  modelValue?: Date | [Date, Date] | null
  mode?: LhDatePickerMode
  size?: LhComponentSize
  disabled?: boolean
  clearable?: boolean
  placeholder?: string
  format?: string
  readonly?: boolean
  rangeSeparator?: string
  cellClassName?: (date: Date) => string
  popperClass?: string
  /** Сокращённые свойства компоновки sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhDatePickerMode">
<summary><code>LhDatePickerMode</code> <sub>(из @lh-ui/share/core/date-picker)</sub></summary>

```ts
/**
 * Режим DatePicker
 */
export type LhDatePickerMode = 'date' | 'month' | 'year' | 'datetime'
```

</details>

<details id="type-LhComponentSize">
<summary><code>LhComponentSize</code> <sub>(из @lh-ui/share/core/shared)</sub></summary>

```ts
export type LhComponentSize = (typeof LH_SIZE_CONST)[keyof typeof LH_SIZE_CONST]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'

const baseDate = ref(new Date(2024, 0, 1))
const disabledDate = ref(new Date(2024, 0, 1))
const formatDate = ref(new Date())
const clearDate = ref(new Date())
const smallDate = ref(new Date())
const mediumDate = ref(new Date())
const largeDate = ref(new Date())
const monthDate = ref(new Date())
const yearDate = ref(new Date(2024, 0, 1))
const dp1 = ref(null)
const dp2 = ref(new Date())
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
