# Highlight подсветка текста

Подсветка ключевых слов: содержимое разрезается на обычный текст и совпадающие
фрагменты по ключевым словам (`splitByKeywords`), совпадения рендерятся как
`<mark class="lh-highlight__mark">`; нормализация регистра (по умолчанию),
максимальное совпадение для пересекающихся слов, экранирование
метасимволов регулярных выражений (ключевые слова как литералы) — всё это
выполняется чистой логикой `@lh-ui/share/core/highlight`, визуально без
расхождений. Если нет ни одного совпадения, корневой узел получает модификатор
`lh-highlight--plain`.

## Базовое использование

<DemoBlock title="Одно / несколько ключевых слов">
<div class="demo-row">
  <LhHighlight :content="content" keywords="cross-платформенных" />
  <LhHighlight :content="content" :keywords="['два направления', 'восемь репозиториев']" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui — это семейство cross-платформенных библиотек компонентов, два направления, восемь репозиториев'
</script>

<template>
  <LhHighlight :content="content" keywords="cross-платформенных" />
  <LhHighlight :content="content" :keywords="['два направления', 'восемь репозиториев']" />
</template>
```

## Чувствительность к регистру

По умолчанию сопоставление идёт с нормализацией регистра (совпавший текст
выводится как есть); после включения `caseSensitive` совпадают только точные
совпадения:

<DemoBlock title="Чувствительность к регистру">
<div class="demo-row">
  <LhHighlight content="LH-UI cross-платформенная библиотека компонентов lh-ui" keywords="lh-ui" />
  <LhHighlight content="LH-UI cross-платформенная библиотека компонентов lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## Усечение содержимого

При `maxLength > 0` содержимое сначала усекается (с добавлением `…`), а затем
разрезается — положение многоточия стабильно и не уходит в зависимости от
распределения ключевых слов:

<DemoBlock title="Усечение maxLength">
<div class="demo-row">
  <LhHighlight :content="content" keywords="cross-платформенных" :max-length="10" />
</div>
</DemoBlock>

## Пользовательский стиль совпадающих фрагментов

`highlightClass` / `highlightStyle` пробрасываются каждому элементу `mark`:

<DemoBlock title="Имя класса и инлайновый стиль">
<div class="demo-row">
  <LhHighlight
    :content="content"
    keywords="cross-платформенных"
    highlight-class="custom-mark"
    highlight-style="text-decoration: underline;"
  />
</div>
</DemoBlock>

## scoped-слот

Слот `highlight` получает `{ keyword, index, segment }` — пользовательский рендер
совпадающего фрагмента (замещает текст в mark по умолчанию):

<DemoBlock title="scoped-слот highlight">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['два направления', 'восемь репозиториев']">
    <template #highlight="{ keyword, index }">
      <b class="custom-hit">[{{ index }}]{{ keyword }}</b>
    </template>
  </LhHighlight>
</div>
</DemoBlock>

```vue
<LhHighlight :content="content" keywords="cross-платформенных">
  <template #highlight="{ keyword, index, segment }">
    <b>{{ index }}: {{ keyword }} ({{ segment.text }})</b>
  </template>
</LhHighlight>
```

## API

### Highlight Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текстовое содержимое (обязательно) | `string` | — |
| keywords | Ключевые слова для подсветки (одно или несколько; для пересекающихся в одной позиции берётся максимальное совпадение) | `string \| string[]` | — |
| caseSensitive | Чувствительность к регистру (по умолчанию сопоставление с нормализацией регистра) | `boolean` | `false` |
| highlightClass | Имя класса, добавляемое элементу mark | `string` | — |
| highlightStyle | Строка инлайнового стиля элемента mark | `string` | — |
| maxLength | Максимальная длина содержимого (>0 — усечение с добавлением `…`, затем разрезание) | `number` | — |
| highlightLabel | Имя для доступности (не передан — сокращение первых 40 символов содержимого) | `string` | — |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

### Highlight Slots

| Слот | Описание | scoped-параметры |
| --- | --- | --- |
| highlight | Пользовательский рендер совпадающего фрагмента (замещает текст в mark по умолчанию) | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### Доступность

`aria-label` корневого узла берётся из `highlightLabel` или сокращения первых
40 символов содержимого; совпадающие фрагменты — семантические элементы `<mark>`.

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui — это семейство cross-платформенных библиотек компонентов, два направления, восемь репозиториев, десять сайтов документации'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 480px;
}

.demo-row :deep(.custom-mark) {
  text-decoration: underline;
}

.demo-row :deep(.custom-hit) {
  color: var(--lh-danger-color, #D9393B);
}
</style>
