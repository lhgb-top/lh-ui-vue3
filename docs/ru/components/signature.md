# Подпись

Компонент canvas для рукописной подписи: единая форма на всех платформах на
canvas 2d, события pointer/touch проходят нормализацию к координатам холста
через `toSignaturePoint` из `@lh-ui/share/core/signature`, а затем рисуются
инкрементально через `drawSmoothSegment` (интерполяция средней точки
квадратичной кривой Безье по трём соседним точкам) — визуально без ломаных.
undo работает со стеком снимков мазков (`LhSignatureStroke[]`), после
извлечения из стека перерисовка выполняется функцией `redrawSnapshot`.
Поддерживаются ластик, базовая вспомогательная линия, цвет фона, отключённое
состояние и подсказка для пустого состояния.

## Базовое использование

<DemoBlock title="Базовая подпись">
<LhSignature />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSignature } from '@lh-ui/vue3'

const signatureRef = ref<InstanceType<typeof LhSignature>>()

function handleExport() {
  const dataUrl = signatureRef.value?.toDataURL('image/png')
  console.log(dataUrl)
}
</script>

<template>
  <LhSignature ref="signatureRef" @end="handleExport" />
</template>
```

## Цвет пера / ширина линии / цвет фона / вспомогательная линия

Если `penColor` не передан, используется откат к токену с тёмным цветом
(canvas не может разобрать CSS-переменные, берётся резервный цвет
токена `--lh-text-primary` `#1D2129`); после задания `backgroundColor` холст
заливается этим цветом, и экспортируемое растровое изображение получается с
фоном; `guideline` рисует базовую пунктирную линию на высоте 2/3 холста:

<DemoBlock title="Настройка внешнего вида">
<div class="demo-column">
  <LhSignature pen-color="#D9393B" :line-width="4" />
  <LhSignature background-color="#F5F5F5" guideline :height="160" />
</div>
</DemoBlock>

```vue
<LhSignature pen-color="#D9393B" :line-width="4" />
<LhSignature background-color="#F5F5F5" guideline :height="160" />
```

## Ластик и отмена

`eraser` включает режим ластика: **если `backgroundColor` не задан, стирает
насквозь через композиционный режим `destination-out`; если `backgroundColor`
задан, перерисовывает фоновым цветом** (обе реализации регистрируются в
снимках, undo извлекает из стека и синхронно отменяет). `disabled` отключает
рисование (добавляется модификатор `--disabled`, таблица стилей обрезает
события указателя):

<DemoBlock title="Ластик / отмена / очистка">
<div class="demo-column">
  <LhSignature eraser />
</div>
</DemoBlock>

```vue
<LhSignature eraser />
```

Вызов методов (`defineExpose` на `ref`): `toDataURL(type, quality)` экспортирует
растровое изображение, `clear()` очищает, `undo()` отменяет последний мазок,
`isEmpty()` проверяет пустоту (снимок пуст или все пиксели — цвет фона).

## API

### Signature Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| penColor | Цвет пера (не передан — откат к токену с тёмным цветом) | `string` | — |
| lineWidth | Ширина линии px | `number` | `3` |
| backgroundColor | Цвет фона (после задания холст заливается этим цветом, ластик перерисовывает фоновым цветом) | `string` | — |
| disabled | Отключить рисование | `boolean` | `false` |
| guideline | Вспомогательная линия (базовая пунктирная, на высоте 2/3 холста) | `boolean` | `false` |
| height | Высота холста px | `number` | `200` |
| eraser | Режим ластика (стирание через destination-out, при заданном backgroundColor — перерисовка фоновым цветом) | `boolean` | `false` |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

### Signature Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| start | Начало мазка (pointerdown) | — |
| signing | Идёт рисование (pointermove), несёт нормализованные точки мазка | `(point: LhSignaturePoint)` |
| end | Конец мазка (pointerup / pointercancel) | — |

### Signature методы (defineExpose)

| Метод | Описание | Параметры |
| --- | --- | --- |
| toDataURL | Экспорт растрового изображения холста (обёртка canvas.toDataURL) | `(type?: string, quality?: number) => string` |
| clear | Очистка снимков и холста (фон / вспомогательная линия перерисовываются вместе) | — |
| undo | Отмена последнего мазка (извлечение снимка из стека + перерисовка) | — |
| isEmpty | Пуст ли холст (снимок пуст или все пиксели — цвет фона) | `() => boolean` |

### Доступность

Корневой узел `role="img"`, доступное имя фиксировано — «холст подписи»;
подсказка пустого состояния (`__placeholder`) имеет `pointer-events: none` и
`aria-hidden`, не мешает рисованию.

<script setup lang="ts">
import { LhSignature } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
}
</style>
