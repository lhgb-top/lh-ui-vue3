# Бейдж

`LhBadge` используется для отображения количества непрочитанных сообщений или статусной метки.

## Базовое использование

<DemoBlock title="Базовое использование">
  <LhBadge :value="5">
    <div style="width: 100px; height: 100px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhBadge :value="5">
    <div>Содержимое</div>
  </LhBadge>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhBadge :value="5">
    <div>Содержимое</div>
  </LhBadge>
</template>
```

## Свой максимум

<DemoBlock title="Свой максимум">
  <LhBadge :value="100" :max="99">
    <div style="width: 100px; height: 100px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhBadge
    :value="100"
    :max="99"
  >
    <div>Содержимое</div>
  </LhBadge>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhBadge
    :value="100"
    :max="99"
  >
    <div>Содержимое</div>
  </LhBadge>
</template>
```

## Точка

`is-dot` показывает только маленькую точку без числового значения; подходит для подсказок вида «есть обновления», цвет можно изменить через `type`.

<DemoBlock title="Точка">
  <LhBadge is-dot>
    <div style="width: 60px; height: 60px; border: 1px solid #eee; border-radius: 4px">Сообщения</div>
  </LhBadge>
  <LhBadge is-dot type="warning">
    <div style="width: 60px; height: 60px; border: 1px solid #eee; border-radius: 4px">Задачи</div>
  </LhBadge>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Точка -->
  <LhBadge is-dot>
    <div>Содержимое</div>
  </LhBadge>
  <!-- Точка (предупреждающий цвет) -->
  <LhBadge is-dot type="warning">
    <div>Содержимое</div>
  </LhBadge>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Точка -->
  <LhBadge is-dot>
    <div>Содержимое</div>
  </LhBadge>
  <!-- Точка (предупреждающий цвет) -->
  <LhBadge is-dot type="warning">
    <div>Содержимое</div>
  </LhBadge>
</template>
```

## Смещение, нулевое значение и пользовательское содержимое

`offset` точно настраивает позицию бейджа (смещение в пикселях `[x, y]`); `show-zero` показывает бейдж даже при нулевом значении; `content` заменяет число пользовательским текстом.

<DemoBlock title="Смещение / ноль / своё содержимое">
  <LhBadge :value="5" :offset="[6, 6]">
    <div style="width: 80px; height: 80px; border: 1px solid #eee; border-radius: 4px">offset</div>
  </LhBadge>
  <LhBadge :value="0" show-zero>
    <div style="width: 80px; height: 80px; border: 1px solid #eee; border-radius: 4px">show-zero</div>
  </LhBadge>
  <LhBadge value="Нов" content="Нов">
    <div style="width: 80px; height: 80px; border: 1px solid #eee; border-radius: 4px">content</div>
  </LhBadge>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Смещение -->
  <LhBadge :value="5" :offset="[6, 6]">
    <div>Содержимое</div>
  </LhBadge>
  <!-- Ноль тоже показывается -->
  <LhBadge :value="0" show-zero>
    <div>Содержимое</div>
  </LhBadge>
  <!-- Пользовательское содержимое -->
  <LhBadge value="Нов" content="Нов">
    <div>Содержимое</div>
  </LhBadge>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Смещение -->
  <LhBadge :value="5" :offset="[6, 6]">
    <div>Содержимое</div>
  </LhBadge>
  <!-- Ноль тоже показывается -->
  <LhBadge :value="0" show-zero>
    <div>Содержимое</div>
  </LhBadge>
  <!-- Пользовательское содержимое -->
  <LhBadge value="Нов" content="Нов">
    <div>Содержимое</div>
  </LhBadge>
</template>
```


<DemoBlock title="Точка">
  <LhBadge is-dot>
    <div style="width: 100px; height: 100px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhBadge is-dot>
    <div>Содержимое</div>
  </LhBadge>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhBadge is-dot>
    <div>Содержимое</div>
  </LhBadge>
</template>
```

## Тип

<DemoBlock title="Тип">
  <LhBadge type="primary" :value="2">
    <div style="width: 50px; height: 50px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
  <LhBadge type="success" :value="1">
    <div style="width: 50px; height: 50px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
  <LhBadge type="warning" :value="1">
    <div style="width: 50px; height: 50px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
  <LhBadge type="info" :value="1">
    <div style="width: 50px; height: 50px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhBadge
    type="primary"
    :value="2"
  >
    <div>Primary</div>
  </LhBadge>
  <LhBadge
    type="success"
    :value="1"
  >
    <div>Success</div>
  </LhBadge>
  <LhBadge
    type="warning"
    :value="1"
  >
    <div>Warning</div>
  </LhBadge>
  <LhBadge
    type="info"
    :value="1"
  >
    <div>Info</div>
  </LhBadge>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhBadge
    type="primary"
    :value="2"
  >
    <div>Primary</div>
  </LhBadge>
  <LhBadge
    type="success"
    :value="1"
  >
    <div>Success</div>
  </LhBadge>
  <LhBadge
    type="warning"
    :value="1"
  >
    <div>Warning</div>
  </LhBadge>
  <LhBadge
    type="info"
    :value="1"
  >
    <div>Info</div>
  </LhBadge>
</template>
```

## Размер

<DemoBlock title="Размер">
  <LhBadge size="small" :value="5">
    <div style="width: 50px; height: 50px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
  <LhBadge size="medium" :value="5">
    <div style="width: 50px; height: 50px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
  <LhBadge size="large" :value="5">
    <div style="width: 50px; height: 50px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhBadge
    size="small"
    :value="5"
  >
    <div>Small</div>
  </LhBadge>
  <LhBadge
    size="medium"
    :value="5"
  >
    <div>Medium</div>
  </LhBadge>
  <LhBadge
    size="large"
    :value="5"
  >
    <div>Large</div>
  </LhBadge>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhBadge
    size="small"
    :value="5"
  >
    <div>Small</div>
  </LhBadge>
  <LhBadge
    size="medium"
    :value="5"
  >
    <div>Medium</div>
  </LhBadge>
  <LhBadge
    size="large"
    :value="5"
  >
    <div>Large</div>
  </LhBadge>
</template>
```

## Управление показом и скрытием

<DemoBlock title="Управление показом и скрытием">
  <LhBadge :value="badgeValue" :hidden="isHidden">
    <div style="width: 100px; height: 100px; border: 1px solid #eee; border-radius: 4px;"></div>
  </LhBadge>
  <LhButton @click="isHidden = !isHidden">
    {{ isHidden ? 'Показать' : 'Скрыть' }}
  </LhButton>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const badgeValue = ref(10)
const isHidden = ref(false)
</script>

<template>
  <LhBadge
    :value="badgeValue"
    :hidden="isHidden"
  >
    <div>Содержимое</div>
  </LhBadge>
  <LhButton @click="isHidden = !isHidden">
    {{ isHidden ? 'Показать' : 'Скрыть' }}
  </LhButton>
</template>
```

```vue options
<script>
import { ref } from 'vue'

const badgeValue = ref(10)
const isHidden = ref(false)
</script>

<template>
  <LhBadge
    :value="badgeValue"
    :hidden="isHidden"
  >
    <div>Содержимое</div>
  </LhBadge>
  <LhButton @click="isHidden = !isHidden">
    {{ isHidden ? 'Показать' : 'Скрыть' }}
  </LhButton>
</template>
```

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Типы

TypeScript-типы, экспортируемые этим компонентом (извлечены автоматически из `packages/components/badge/src/types.ts` и исходников `@lh-ui/share/core/*`; раскройте нужный пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhBadgeProps">
<summary><code>LhBadgeProps</code></summary>

```ts
export interface LhBadgeProps {
  type?: LhBadgeType
  value?: string | number
  size?: LhBadgeSize
  max?: number
  isDot?: boolean
  hidden?: boolean
  offset?: [number, number]
  showZero?: boolean
  content?: string
  /** Сокращённые свойства компоновки sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhBadgeSize">
<summary><code>LhBadgeSize</code></summary>

```ts
export type LhBadgeSize = LhComponentSize
```

</details>

<details id="type-LhBadgeOffset">
<summary><code>LhBadgeOffset</code></summary>

```ts
export type LhBadgeOffset = [number, number]
```

</details>

<details id="type-LhBadgeType">
<summary><code>LhBadgeType</code> <sub>(из @lh-ui/share/core/badge)</sub></summary>

```ts
export type LhBadgeType = 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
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
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const badgeValue = ref(10)
const isHidden = ref(false)
const locale = ref('zh-CN')
</script>

## Интернационализация

Текст бейджа можно интернационализировать через `LhConfigProvider` с языковыми пакетами.

<DemoBlock title="Интернационализация">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhBadge :value="5">
      <div>{{ locale === 'zh-CN' ? '消息' : 'Messages' }}</div>
    </LhBadge>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhBadge, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
</script>

<template>
  <!-- Переключение языкового пакета через ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhBadge :value="5">
      <div>{{ locale === 'zh-CN' ? '消息' : 'Messages' }}</div>
    </LhBadge>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhBadge, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhBadge, LhButton },
  data() {
    return {
      locale: 'zh-CN',
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- Переключение языкового пакета через ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhBadge :value="5">
      <div>{{ locale === 'zh-CN' ? '消息' : 'Messages' }}</div>
    </LhBadge>
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

## API

| Свойство | Описание | Тип | По умолчанию |
| -------- | ---------- | ------------------------------------------------------------------------ | ---------- |
| type | Тип бейджа | `"primary" \| "success" \| "warning" \| "danger" \| "info" \| "default"` | `'danger'` |
| value | Отображаемое значение | `string \| number` | — |
| size | Размер | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| max | Максимальное значение | `number` | `99` |
| isDot | Режим точки | `boolean` | `false` |
| hidden | Скрыть ли бейдж | `boolean` | `false` |
| offset | Смещение | `[number, number]` | — |
| showZero | Показывать ли 0 | `boolean` | `false` |
| content | Пользовательское содержимое | `string` | — |
| sx | Сокращённые свойства компоновки (например `{ mt: 2, w: '50%' }`), преобразуются в инлайн-стили и применяются к корневому элементу | `LhSxProps` | — |

## Доступность

- Бейдж в режиме точки (`is-dot`) чисто декоративный: помечается `aria-hidden` и не попадает в дерево доступности
- В числовом режиме текстовое содержимое сохраняется, и скринридер может озвучить счётчик вида «99+»
