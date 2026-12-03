# Сворачиваемая панель

Группа сворачиваемых панелей в режиме аккордеона или с несколькими раскрытыми элементами; строго соответствует шаблону APG accordion.

## Базовое использование

<DemoBlock title="Базовое использование">
  <LhCollapse>
    <LhCollapseItem name="a" title="Согласованность и разнообразие">
      Единый визуальный стиль и взаимодействие со страницей в целом.
    </LhCollapseItem>
    <LhCollapseItem name="b" title="Обратная связь">
      Чёткая и своевременная обратная связь после выполнения действия.
    </LhCollapseItem>
  </LhCollapse>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhCollapse>
    <LhCollapseItem name="a" title="Согласованность и разнообразие">Содержимое</LhCollapseItem>
    <LhCollapseItem name="b" title="Обратная связь">Содержимое</LhCollapseItem>
  </LhCollapse>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhCollapse>
    <LhCollapseItem name="a" title="Согласованность и разнообразие">Содержимое</LhCollapseItem>
    <LhCollapseItem name="b" title="Обратная связь">Содержимое</LhCollapseItem>
  </LhCollapse>
</template>
```

## Аккордеон

<DemoBlock title="Аккордеон">
  <LhCollapse accordion>
    <LhCollapseItem name="a" title="Только один открыт">
      Одновременно раскрыт максимум один элемент.
    </LhCollapseItem>
    <LhCollapseItem name="b" title="Повторный клик сворачивает">
      Допустимо полностью свёрнутое состояние.
    </LhCollapseItem>
  </LhCollapse>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhCollapse accordion>
    <LhCollapseItem name="a" title="Только один открыт">Содержимое</LhCollapseItem>
    <LhCollapseItem name="b" title="Повторный клик сворачивает">Содержимое</LhCollapseItem>
  </LhCollapse>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhCollapse accordion>
    <LhCollapseItem name="a" title="Только один открыт">Содержимое</LhCollapseItem>
    <LhCollapseItem name="b" title="Повторный клик сворачивает">Содержимое</LhCollapseItem>
  </LhCollapse>
</template>
```

## Управляемый v-model и отключаемые элементы

`v-model` управляет текущими раскрытыми панелями (одно значение или массив в зависимости от режима accordion); `disabled` отключает отдельную панель.

<DemoBlock title="Управляемое раскрытие">
  <LhCollapse v-model="activeNames">
    <LhCollapseItem name="a" title="Панель A">Управляемое содержимое A</LhCollapseItem>
    <LhCollapseItem name="b" title="Панель B (отключена)" disabled>Отключённое содержимое</LhCollapseItem>
    <LhCollapseItem name="c" title="Панель C">Управляемое содержимое C</LhCollapseItem>
  </LhCollapse>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const activeNames = ref(['a'])
</script>

<template>
  <LhCollapse v-model="activeNames">
    <LhCollapseItem name="a" title="Панель A">Управляемое содержимое A</LhCollapseItem>
    <LhCollapseItem name="b" title="Панель B (отключена)" disabled>Отключённое содержимое</LhCollapseItem>
    <LhCollapseItem name="c" title="Панель C">Управляемое содержимое C</LhCollapseItem>
  </LhCollapse>
</template>
```

```vue options
<script>
export default {
  data() {
    return { activeNames: ['a'] }
  },
}
</script>

<template>
  <LhCollapse v-model="activeNames">
    <LhCollapseItem name="a" title="Панель A">Управляемое содержимое A</LhCollapseItem>
    <LhCollapseItem name="b" title="Панель B (отключена)" disabled>Отключённое содержимое</LhCollapseItem>
    <LhCollapseItem name="c" title="Панель C">Управляемое содержимое C</LhCollapseItem>
  </LhCollapse>
</template>
```

## API

### LhCollapse Props

| Свойство | Описание | Тип | По умолчанию |
|--------|------|------|--------|
| modelValue | Текущие активные панели (управляемый v-model; одно значение или массив) | `LhCollapseKey \| LhCollapseKey[]` | — |
| accordion | Режим аккордеона: одновременно раскрыт только один элемент | `boolean` | `false` |
| sx | Сокращённые свойства компоновки sx | `LhSxProps` | — |

### Events

| Событие | Описание | Параметр обратного вызова |
|--------|------|----------|
| update:modelValue | Срабатывает при изменении раскрытых панелей (управляемый v-model) | `(value: LhCollapseKey \| LhCollapseKey[])` |
| change | Срабатывает при изменении раскрытых панелей (неуправляемый режим; в режиме accordion — одно значение) | `(value: LhCollapseKey \| LhCollapseKey[])` |

### LhCollapseItem Props

| Свойство | Описание | Тип | По умолчанию |
|--------|------|------|--------|
| name | Уникальный идентификатор панели | `string \| number` | — |
| title | Заголовок (можно также использовать слот title) | `string` | — |
| disabled | Отключена ли панель | `boolean` | `false` |
| sx | Сокращённые свойства компоновки sx | `LhSxProps` | — |

Слоты: `title` — заголовок, `default` — содержимое.

## Доступность

- Соответствие шаблону APG accordion: заголовок — настоящий `<button aria-expanded aria-controls>`, область содержимого — `role="region"` + `aria-labelledby`
- Переключение через Enter / Space; отключённые элементы выводятся как нативные `disabled` и исключаются из взаимодействия
- Переход высоты выполнён на CSS `grid-template-rows: 0fr/1fr` (без JS-измерения), уважает `prefers-reduced-motion`

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Типы

TypeScript-типы, экспортируемые этим компонентом (извлечены автоматически из `packages/components/collapse/src/types.ts` и исходников `@lh-ui/share/core/*`; раскройте нужный пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhCollapseProps">
<summary><code>LhCollapseProps</code></summary>

```ts
/** Props сворачиваемой панели */
export interface LhCollapseProps {
  /** Текущие активные панели (управляемый v-model: Omit facilitates accordion single value) */
  modelValue?: LhCollapseKey | LhCollapseKey[]
  /** Режим аккордеона: одновременно раскрыт только один элемент */
  accordion?: boolean
  /** Сокращённые свойства компоновки sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhCollapseItemProps">
<summary><code>LhCollapseItemProps</code></summary>

```ts
/** Props элемента панели */
export interface LhCollapseItemProps {
  /** Уникальный идентификатор панели (обязателен) */
  name: LhCollapseKey
  /** Заголовок (можно также использовать слот title) */
  title?: string
  disabled?: boolean
  /** Сокращённые свойства компоновки sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhCollapseKey">
<summary><code>LhCollapseKey</code> <sub>(из @lh-ui/share/core/collapse)</sub></summary>

```ts
export type LhCollapseKey = string | number
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'

const activeNames = ref(['a'])
</script>
