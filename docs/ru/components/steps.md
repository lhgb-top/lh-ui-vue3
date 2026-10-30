# Шаги

Индикатор этапов процесса: четыре состояния (текущий / выполнен / ожидание / ошибка), горизонтальное и вертикальное направления, опциональная навигация по клику. Горизонтальный шагомер автоматически переносит шаги на новую строку по фиксированной базовой ширине, а заголовки всегда отображаются в одну строку.

## Базовое использование

<DemoBlock title="Базовое использование">
  <LhSteps :current="1">
    <LhStep title="Растирание туши" />
    <LhStep title="Взмах кисти" />
    <LhStep title="Постановка печати" />
  </LhSteps>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSteps :current="1">
    <LhStep title="Растирание туши" />
    <LhStep title="Взмах кисти" />
    <LhStep title="Постановка печати" />
  </LhSteps>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSteps :current="1">
    <LhStep title="Растирание туши" />
    <LhStep title="Взмах кисти" />
    <LhStep title="Постановка печати" />
  </LhSteps>
</template>
```

## С описанием

<DemoBlock title="С описанием">
  <LhSteps :current="1">
    <LhStep title="Регистрация" description="Заполнение базовой информации" />
    <LhStep title="Проверка" description="Подтверждение по почте и телефону" />
    <LhStep title="Активация" description="Выдача прав доступа аккаунту" />
  </LhSteps>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSteps :current="1">
    <LhStep title="Регистрация" description="Заполнение базовой информации" />
    <LhStep title="Проверка" description="Подтверждение по почте и телефону" />
    <LhStep title="Активация" description="Выдача прав доступа аккаунту" />
  </LhSteps>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSteps :current="1">
    <LhStep title="Регистрация" description="Заполнение базовой информации" />
    <LhStep title="Проверка" description="Подтверждение по почте и телефону" />
    <LhStep title="Активация" description="Выдача прав доступа аккаунту" />
  </LhSteps>
</template>
```

`icon` задаёт шагу пользовательский значок (принимается имя встроенного значка `LhIcon`, например `user`/`check`/`star`); если значок не передан, для выполненного шага и ошибки используются галочка и крестик, а в остальных случаях выводится порядковый номер. Чтобы полностью переопределить отрисовку значка, можно воспользоваться слотом `#icon`.

<DemoBlock title="Пользовательский значок">
  <LhSteps :current="1">
    <LhStep icon="user" title="Регистрация" />
    <LhStep icon="check" title="Проверка" />
    <LhStep icon="star" title="Активация" />
  </LhSteps>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSteps :current="1">
    <LhStep icon="user" title="Регистрация" />
    <LhStep icon="check" title="Проверка" />
    <LhStep icon="star" title="Активация" />
  </LhSteps>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSteps :current="1">
    <LhStep icon="user" title="Регистрация" />
    <LhStep icon="check" title="Проверка" />
    <LhStep icon="star" title="Активация" />
  </LhSteps>
</template>
```

## Состояние ошибки

<DemoBlock title="Состояние ошибки">
  <LhSteps :current="1" status="error">
    <LhStep title="Загрузка" />
    <LhStep title="Проверка" />
    <LhStep title="Готово" />
  </LhSteps>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSteps :current="1" status="error">
    <LhStep title="Загрузка" />
    <LhStep title="Проверка" />
    <LhStep title="Готово" />
  </LhSteps>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSteps :current="1" status="error">
    <LhStep title="Загрузка" />
    <LhStep title="Проверка" />
    <LhStep title="Готово" />
  </LhSteps>
</template>
```

> `status` — это глобальное переопределение: после установки все шаги получают указанное состояние, что удобно для пользовательского отображения.

## Навигация по клику

<DemoBlock title="Навигация по клику">
  <LhSteps v-model:current="current" clickable>
    <LhStep title="Выбор эскиза" description="Подбор образца" />
    <LhStep title="Копирование" description="Копия с оригинала или по памяти" />
    <LhStep title="Оформление" description="Натяжка на подрамник" />
  </LhSteps>
  <p class="demo-steps-current">Текущий шаг: {{ current }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const current = ref(1)
</script>

<template>
  <LhSteps v-model:current="current" clickable>
    <LhStep title="Выбор эскиза" description="Подбор образца" />
    <LhStep title="Копирование" description="Копия с оригинала или по памяти" />
    <LhStep title="Оформление" description="Натяжка на подрамник" />
  </LhSteps>
</template>
```

```vue options
<script>
export default {
  data() {
    return { current: 1 }
  },
}
</script>

<template>
  <LhSteps v-model:current="current" clickable>
    <LhStep title="Выбор эскиза" description="Подбор образца" />
    <LhStep title="Копирование" description="Копия с оригинала или по памяти" />
    <LhStep title="Оформление" description="Натяжка на подрамник" />
  </LhSteps>
</template>
```

## Вертикальное направление

<DemoBlock title="Вертикальное направление">
  <LhSteps :current="1" direction="vertical">
    <LhStep title="Начало" description="Замах со скрытым острием кисти" />
    <LhStep title="Ведение" description="Ведение кисти центральным пером" />
    <LhStep title="Завершение" description="Возвратное движение кисти в конце" />
  </LhSteps>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSteps :current="1" direction="vertical">
    <LhStep title="Начало" description="Замах со скрытым острием кисти" />
    <LhStep title="Ведение" description="Ведение кисти центральным пером" />
    <LhStep title="Завершение" description="Возвратное движение кисти в конце" />
  </LhSteps>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSteps :current="1" direction="vertical">
    <LhStep title="Начало" description="Замах со скрытым острием кисти" />
    <LhStep title="Ведение" description="Ведение кисти центральным пером" />
    <LhStep title="Завершение" description="Возвратное движение кисти в конце" />
  </LhSteps>
</template>
```

## Перенос по фиксированной ширине

Горизонтальный шагомер располагается по базовой ширине `--lh-steps-item-basis` (по умолчанию `160px`): если контейнер вмещает все шаги, они равномерно распределяются в одну строку, если нет — целый шаг переносится на следующую строку, а не разрывает заголовок. Заголовок всегда отображается одной строкой и при переполнении обрезается многоточием; после переноса соединительная линия у последнего шага в строке автоматически скрывается, чтобы не указывать в пустое пространство.

<DemoBlock title="Перенос по фиксированной ширине">
  <div class="demo-steps-narrow">
    <LhSteps :current="1">
      <LhStep title="Выбор эскиза" description="Подбор образца" />
      <LhStep title="Копирование" description="Копия с оригинала или по памяти" />
      <LhStep title="Надпись" description="Подпись и постановка печати" />
      <LhStep title="Оформление" description="Натяжка на подрамник" />
    </LhSteps>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSteps :current="1">
    <LhStep title="Выбор эскиза" description="Подбор образца" />
    <LhStep title="Копирование" description="Копия с оригинала или по памяти" />
    <LhStep title="Надпись" description="Подпись и постановка печати" />
    <LhStep title="Оформление" description="Натяжка на подрамник" />
  </LhSteps>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSteps :current="1">
    <LhStep title="Выбор эскиза" description="Подбор образца" />
    <LhStep title="Копирование" description="Копия с оригинала или по памяти" />
    <LhStep title="Надпись" description="Подпись и постановка печати" />
    <LhStep title="Оформление" description="Натяжка на подрамник" />
  </LhSteps>
</template>
```

> В примере выше ширина контейнера ограничена `280px` для демонстрации переноса. Чтобы изменить ритм переноса, переопределите `steps-item-basis` через `themeVars` (ключ автоматически получает префикс `--lh-`): `<LhSteps :theme-vars="{ 'steps-item-basis': '220px' }">`; также его можно задать глобально через `componentTheme.steps` в `LhConfigProvider`.

## Steps API

### LhSteps Props

| Свойство | Описание | Тип | По умолчанию |
| -------- | -------- | --- | ------------ |
| current | Индекс текущего шага (`v-model:current`, отсчёт с 0) | `number` | `0` |
| direction | Направление | `"horizontal" \| "vertical"` | `'horizontal'` |
| clickable | Доступна ли навигация по шагам по клику | `boolean` | `false` |
| status | Глобальное состояние, переопределяющее все шаги (для пользовательского отображения) | `"wait" \| "process" \| "finish" \| "error"` | — |
| themeVars | Переменные темы на уровне компонента (ключи автоматически получают префикс --lh-) | `{ [x: string]: string; }` | — |
| sx | Свойство sx для быстрой вёрстки | `LhSxProps` | — |

### LhSteps События

| Событие | Описание | Параметры обратного вызова |
| ------- | -------- | -------------------------- |
| update:current | Изменение текущего шага (v-model) | `(index: number)` |
| change | Изменение текущего шага | `(index: number)` |

### LhStep Props

| Свойство | Описание | Тип | По умолчанию |
| -------- | -------- | --- | ------------ |
| title | Заголовок шага (можно также использовать слот title) | `string` | `''` |
| description | Описание шага (можно также использовать слот description) | `string` | `''` |
| icon | Имя пользовательского значка (встроенный значок LhIcon; если не передано, для finish/error используются галочка/крестик, в остальных случаях выводится порядковый номер) | `LhIconName` | — |

### Слоты

| Слот | Описание | Компонент |
| ---- | -------- | --------- |
| default | Шаги (список LhStep) | LhSteps |
| title | Пользовательский заголовок | LhStep |
| description | Пользовательское описание | LhStep |
| icon | Пользовательский значок (переопределяет отрисовку по умолчанию из props icon) | LhStep |

### Переменные компонента

Следующие CSS-переменные задают значения по умолчанию на `.lh-steps` и могут переопределяться глобально или на уровне компонента через `themeVars` (ключ автоматически получает префикс `--lh-`):

| Переменная | Описание | По умолчанию |
| ---------- | -------- | ------------ |
| `--lh-steps-item-basis` | Базовая ширина горизонтального шага; если контейнер не вмещает шаги, перенос выполняется по этой ширине | `160px` |

### Доступность

- Контейнер представляет собой `<ol role="list">`: семантический порядок совпадает с порядком этапов процесса
- Для текущего шага автоматически устанавливается `aria-current="step"`
- При `clickable` заголовки выполненных и текущего шагов являются настоящими элементами `<button>`, а aria-label берётся из языкового пакета (`steps.finish` / `steps.error` / `steps.step`); шаги в состоянии ожидания не кликабельны, чтобы пользователь не мог пропустить ещё не достигнутые этапы
- Соединительные линии нарисованы через псевдоэлементы и не попадают в дерево доступности

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Определения типов

Компонент экспортирует следующие структуры TypeScript (автоматически извлечено из исходников `packages/components/steps/src/types.ts` и `@lh-ui/share/core/*`; раскройте каждый пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhStepsProps">
<summary><code>LhStepsProps</code></summary>

```ts
export interface LhStepsProps {
  /** Индекс текущего шага (v-model:current, отсчёт с 0) */
  current?: number
  /** Направление */
  direction?: LhStepsDirection
  /** Доступна ли навигация по шагам по клику */
  clickable?: boolean
  /** Глобальное состояние, переопределяющее все шаги (для пользовательского отображения) */
  status?: LhStepStatus
  /** Переменные темы на уровне компонента (ключ автоматически получает префикс --lh-, например `steps-item-basis`) */
  themeVars?: Record<string, string>
  /** Свойство sx для быстрой вёрстки */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhStepProps">
<summary><code>LhStepProps</code></summary>

```ts
export interface LhStepProps {
  /** Заголовок шага (можно также использовать слот title) */
  title?: string
  /** Описание шага (можно также использовать слот description) */
  description?: string
  /** Имя пользовательского значка (если не передано, для finish/error используются галочка/крестик, в остальных случае выводится порядковый номер) */
  icon?: LhIconName
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(из @lh-ui/share/core/icon (svgs.ts))</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
```

</details>

<details id="type-LhStepsDirection">
<summary><code>LhStepsDirection</code> <sub>(из @lh-ui/share/core/steps)</sub></summary>

```ts
/**
 * Направление шагомера
 */
export type LhStepsDirection = 'horizontal' | 'vertical'
```

</details>

<details id="type-LhStepStatus">
<summary><code>LhStepStatus</code> <sub>(из @lh-ui/share/core/steps)</sub></summary>

```ts
/**
 * Состояние шага
 */
export type LhStepStatus = 'wait' | 'process' | 'finish' | 'error'
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
const current = ref(1)
</script>

<style scoped>
.demo-steps-narrow {
  width: 280px;
  max-width: 100%;
}
</style>
