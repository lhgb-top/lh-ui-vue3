# Водяной знак

Водяной знак: единичный тайл генерируется на оффскрин-canvas в dataURL, а затем
плиткой размножается как фоновое изображение поверх защищаемого содержимого
(`pointer-events:none` + защита от выделения). Два режима — текст и картинка;
на стороне H5 есть защита от подделки с самовосстановлением через
MutationObserver. Пересчёт плиточной размножки (`computeWatermarkTile`) и
определение рендеринга полностью потребляют чистую логику
`@lh-ui/share/core/watermark`.

## Базовое использование

<DemoBlock title="Текстовый водяной знак (несколько строк разделяются \\n)">
<div class="demo-row">
  <LhWatermark content="семейство lh-ui\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>Защищаемое содержимое: перетащите сюда картинку, текст или любой бизнес-блок.</p>
      <p class="demo-note">Водяной знак накладывается поверх этой области и не блокирует взаимодействие.</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="семейство lh-ui" :font-size="16" :gap-x="120">
    <div>Защищаемое содержимое</div>
  </LhWatermark>
</template>
```

## Картинка в качестве водяного знака и полноэкранный режим

`image` имеет приоритет над `content`; `fullscreen` покрывает весь viewport
(позиционирование fixed):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## API

### Watermark Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текст водяного знака (несколько строк разделяются `\n`); действует, если не передан image | `string` | — |
| image | Адрес картинки водяного знака; при передаче имеет приоритет над content | `string` | — |
| opacity | Общая непрозрачность (0-1) | `number` | `0.15` |
| rotate | Угол поворота единичного тайла | `number` | `-22` |
| gapX | Горизонтальный интервал px | `number` | `100` |
| gapY | Вертикальный интервал px (не передан — берётся gapX) | `number` | — |
| fontSize | Размер шрифта px (не передан — токен watermark.fontSize) | `number` | `14` |
| fontColor | Цвет текста (не передан — токен color.text.primary) | `string` | — |
| zIndex | Уровень слоя водяного знака (не передан — zIndex.normal) | `number` | `100` |
| fullscreen | true — покрывает весь экран; false — абсолютное позиционирование относительно ближайшего позиционированного родителя | `boolean` | `false` |
| disabled | Выключить водяной знак (слой знака не рендерится) | `boolean` | `false` |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

### Watermark Slots

| Название | Описание |
| --- | --- |
| default | Защищаемое содержимое (знак накладывается поверх него) |

### Доступность

Слой водяного знака `aria-hidden="true"`; `aria-label` корневого узла — «водяной знак».

<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<style scoped>
.watermark-demo-content {
  min-height: 140px;
  padding: 16px;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  background: #fff;
}
</style>
