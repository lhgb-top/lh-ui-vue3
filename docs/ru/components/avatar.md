# Аватар

`LhAvatar` используется для отображения аватара пользователя или сущности; поддерживаются три варианта — изображение, иконка и текст; при ошибке загрузки изображения выполняется автоматический откат.

## Базовое использование

<DemoBlock title="Аватар-изображение">
  <LhAvatar src="https://api.dicebear.com/9.x/notionists/svg?seed=mo" />
  <LhAvatar
    src="https://api.dicebear.com/9.x/notionists/svg?seed=f"
    fit="cover"
    alt="Аватар пользователя"
  />
</DemoBlock>

`fit` управляет режимом кадрирования (нативный object-fit), `alt` задаёт альтернативный текст.

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Аватар-изображение -->
  <LhAvatar src="https://api.dicebear.com/9.x/notionists/svg?seed=mo" />
  <!-- кадрирование через fit + альтернативный текст alt -->
  <LhAvatar
    src="https://api.dicebear.com/9.x/notionists/svg?seed=f"
    fit="cover"
    alt="Аватар пользователя"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Аватар-изображение -->
  <LhAvatar src="https://api.dicebear.com/9.x/notionists/svg?seed=mo" />
  <!-- кадрирование через fit + альтернативный текст alt -->
  <LhAvatar
    src="https://api.dicebear.com/9.x/notionists/svg?seed=f"
    fit="cover"
    alt="Аватар пользователя"
  />
</template>
```

## Форма и размер

<DemoBlock title="Круглый и квадратный, четыре размера">
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar shape="square" size="small" text="М" />
    <LhAvatar shape="square" size="medium" text="С" />
    <LhAvatar shape="square" size="large" text="Б" />
    <LhAvatar size="large" text="К" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar
      shape="square"
      size="small"
      text="М"
    />
    <LhAvatar
      shape="square"
      size="medium"
      text="С"
    />
    <LhAvatar
      shape="square"
      size="large"
      text="Б"
    />
    <LhAvatar
      size="large"
      text="К"
    />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar
      shape="square"
      size="small"
      text="М"
    />
    <LhAvatar
      shape="square"
      size="medium"
      text="С"
    />
    <LhAvatar
      shape="square"
      size="large"
      text="Б"
    />
    <LhAvatar
      size="large"
      text="К"
    />
  </div>
</template>
```

## Откат к тексту и иконке

<DemoBlock title="Без изображения откат идёт по порядку icon, затем text">
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar text="Тушь" />
    <LhAvatar icon="user" />
    <LhAvatar text="Alice Chen" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar text="Тушь" />
    <LhAvatar icon="user" />
    <LhAvatar text="Alice Chen" />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar text="Тушь" />
    <LhAvatar icon="user" />
    <LhAvatar text="Alice Chen" />
  </div>
</template>
```

Текстовый аватар автоматически показывает первый символ (для китайского — первый иероглиф, для латиницы — первую заглавную букву).

## Ошибка загрузки изображения

<!-- check-demos:ignore demo uses withBase for sub-path deployments; fence intentionally shows the literal path for users to copy -->
<DemoBlock title="После ошибки откат к text и событие error">
  <LhAvatar
    :src="brokenAvatarSrc"
    text="Зап"
    @error="console.log('avatar load error')"
  />
</DemoBlock>

```vue composition
<template>
  <LhAvatar
    src="/broken-avatar.png"
    text="Зап"
    @error="onError"
  />
</template>

<script setup lang="ts">
function onError(e: Event) {
  console.log('avatar load error', e)
}
</script>
```

```vue options
<template>
  <LhAvatar
    src="/broken-avatar.png"
    text="Зап"
    @error="onError"
  />
</template>

<script>
export default {
  methods: {
    onError(e) {
      console.log('avatar load error', e)
    },
  },
}
</script>
```

## API

### Props

| Свойство | Описание | Тип | По умолчанию |
| ----- | ---------------------------------------- | ---------------------------------------------------------- | ---------- |
| src | Адрес изображения; если пусто, откат к иконке/тексту | `string` | — |
| alt | Альтернативный текст | `string` | — |
| icon | Имя иконки (встроенная иконка LhIcon; показывается, когда src не задан) | `LhIconName` | — |
| text | Текстовое содержимое (если src и icon не заданы, показывается первый символ) | `string` | — |
| shape | Форма аватара | `"circle" \| "square"` | `'circle'` |
| size | Размер аватара | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| fit | Режим загрузки изображения: fill / contain / cover | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `'cover'` |
| sx | Сокращённые свойства компоновки sx | `LhSxProps` | — |

### Events

| Событие | Описание | Параметр обратного вызова |
| ------ | ------------------ | ------------ |
| error  | Срабатывает при ошибке загрузки изображения | `(e: Event)` |

### Доступность

- В режиме изображения альтернативный текст предоставляется самим `<img alt>`; если `alt` не передан, откат к `text`, затем к `avatar`
- В режиме иконки / текста корневой элемент получает `role="img"`, а переданный `alt` используется как доступное имя; сама иконка помечается `aria-hidden`

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Типы

TypeScript-типы, экспортируемые этим компонентом (извлечены автоматически из `packages/components/avatar/src/types.ts` и исходников `@lh-ui/share/core/*`; раскройте нужный пункт, чтобы увидеть полное определение; описания свойств — в таблице Props выше):

<details id="type-LhAvatarProps">
<summary><code>LhAvatarProps</code></summary>

```ts
export interface LhAvatarProps {
  /** Адрес изображения; если пусто, по очереди откат к иконке, затем к тексту */
  src?: string
  /** Альтернативный текст при ошибке загрузки изображения; используется как alt */
  alt?: string
  /** Имя иконки (показывается, когда src пуст или не загрузился; берётся из встроенных иконок LhIcon) */
  icon?: LhIconName
  /** Содержимое текстового аватара (если src и icon не заданы, показывается первый символ) */
  text?: string
  /** Форма аватара */
  shape?: LhAvatarComponentShape
  /** Размер аватара */
  size?: LhAvatarSize
  /** Режим загрузки изображения: fill / contain / cover */
  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
  /** Сокращённые свойства компоновки sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhAvatarSize">
<summary><code>LhAvatarSize</code></summary>

```ts
export type LhAvatarSize = LhComponentSize
```

</details>

<details id="type-LhAvatarShape">
<summary><code>LhAvatarShape</code></summary>

```ts
export type LhAvatarShape = LhAvatarComponentShape
```

</details>

<details id="type-LhAvatarComponentShape">
<summary><code>LhAvatarComponentShape</code> <sub>(из @lh-ui/share/core/avatar)</sub></summary>

```ts
export type LhAvatarShape = 'circle' | 'square'
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(из @lh-ui/share/core/icon (svgs.ts))</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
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
import { withBase } from 'vitepress'

// Адрес неработающего изображения для демо пропускается через withBase: при деплое сайта в подпуть
// (например /lhui/vue3/) запрашивается /lhui/vue3/broken-avatar.png, которого не существует на сайте
// (чистый 404, чтобы сработало событие error), а не fallback-страница другого сайта в корне хоста.
// The error-demo URL goes through withBase so the failing request stays inside
// this site's base under a sub-path deployment.
const brokenAvatarSrc = withBase('/broken-avatar.png')
</script>
