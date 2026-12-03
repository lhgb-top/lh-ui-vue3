# Просмотр изображений

Компонент полноэкранного предпросмотра изображений (собственная реализация для
web): корневой узел `Teleport` в виде затемняющего оверлея на `body`, индекс
управляется через `v-model` (`-1` / не передан = закрыто), поддерживаются
циклическое перелистывание, индикатор индекса, масштаб колесом мыши,
перетаскивание панорамики в увеличенном состоянии, перелистывание жестом
горизонтального свайпа в исходном размере и управление с клавиатуры. Пересчёт
индекса, ограничение масштаба, границы панорамики, тексты и метки доступности
полностью вычисляются чистой логикой
`@lh-ui/share/core/image-preview`
(`resolveImagePreviewIndex` / `clampScale` / `clampPan` / `getImagePreviewIndexText`),
сам компонент содержит только реактивный клей и привязку жестов.

Граница со встроенным viewer компонента `Image`: `preview` +
`preview-src-list` компонента `Image` — это лёгкая встроенная форма
«кликнул по картинке и смотришь» (масштаб / поворот кнопками тулбара, без
индекса `v-model`); `ImagePreview` — отдельный управляемый слой предпросмотра,
сам держит список изображений и текущий индекс, подходит для списков / masonry-лент,
где «изображения не отрендерены на странице». Компоненты не зависят друг от друга,
их можно выбирать по сценарию, а также заменить точку входа предпросмотра `Image`
на `ImagePreview` (самостоятельно перехватив `@click` и `images`).

## Базовое использование

Два режима управления: привязка индекса через `v-model` (открытие/закрытие
контролируется внешним состоянием) или вызов `open()` / `close()` через `ref`
(откат к внутреннему состоянию компонента, работает и без привязки).

<DemoBlock title="Управляемый индекс">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">Открыть первое</LhButton>
  <LhButton size="small" @click="index = 2">Открыть третье</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / не передан = закрыто; >= 0 — текущий индекс
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">Открыть первое</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="Вызов методов">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">Метод open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">Метод open(2)</LhButton>
</div>
<LhImagePreview ref="preview" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="preview?.open(0)">Метод open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## Жесты и клавиатура

- **Масштаб колесом мыши**: прокрутка колеса над изображением масштабирует его
  (без необходимости в комбинации с Ctrl), диапазон
  `minZoom`–`maxZoom` (по умолчанию 1–3), ограничивается функцией `clampScale`
- **Перетаскивание панорамики**: при `scale > 1` изображение можно перетаскивать
  с удержанием, границы ограничиваются функцией `clampPan`
  (чёрная подложка не оголяется); после отпускания — возврат по `swipeDuration`
- **Горизонтальный свайп для перелистывания**: при `scale == 1` свайп влево/вправо
  больше 50px переключает на предыдущее / следующее изображение,
  на узких экранах (≤768px) кнопки перелистывания desktop-а автоматически
  скрываются, управление переходит к жестам
- **Клавиатура**: пока открыто — `←` / `→` перелистывание, `Escape` закрытие
  (слушатель на уровне окна, работает и если фокус не внутри компонента)
- Закрытие по клику на оверлей можно отключить через `closeOnPressOverlay`

<DemoBlock title="Циклическое и нециклическое">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">Открыть (циклически)</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">Открыть (нециклически)</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## API

### ImagePreview Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| images | Список адресов изображений (пустые значения отфильтровываются автоматически) | `string[]` | — |
| modelValue | Текущий индекс (управляемый; -1 или не передан = закрыто) | `number` | — |
| loop | Циклическое перелистывание (по умолчанию true) | `boolean` | `true` |
| showIndex | Показывать индикатор индекса (по умолчанию true) | `boolean` | `true` |
| swipeDuration | Длительность анимации свайпа мс (по умолчанию 300) | `number` | `300` |
| closeOnPressOverlay | Закрытие по клику на оверлей (по умолчанию true) | `boolean` | `true` |
| showClose | Кнопка закрытия на desktop (по умолчанию true) | `boolean` | `true` |
| minZoom | Нижний предел масштаба (по умолчанию 1) | `number` | `1` |
| maxZoom | Верхний предел масштаба (по умолчанию 3) | `number` | `3` |
| label | Доступное имя (по умолчанию «просмотр изображений, i / N») | `string` | — |

### ImagePreview Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:modelValue | Обратная запись текущего индекса (включая закрытое состояние `-1`) | `(index: number)` |
| change | Срабатывает при переключении индекса пользователем (открытие / предыдущее / следующее / свайп / клавиатура) | `(index: number)` |
| close | Срабатывает при закрытии | — |

### ImagePreview методы

Через `ref` можно вызывать методы, предоставляемые компонентом:

| Метод | Описание | Параметры |
| --- | --- | --- |
| open | Открыть предпросмотр (индекс нормализуется ядром: для loop — по модулю с закольцеванием, для не-loop — ограничивается по краям; по умолчанию 0) | `(index?: number)` |
| close | Закрыть предпросмотр (индекс устанавливается в `-1` и генерируется `close`) | — |

### Доступность

- Корневой узел `role="dialog"` + `aria-modal="true"`, доступное имя по
  умолчанию «просмотр изображений, i / N», может быть переопределено через `label`
- Кнопки закрытия и перелистывания с `aria-label` (закрыть / предыдущее /
  следующее)
- Доступно с клавиатуры: `←` / `→` перелистывание, `Escape` закрытие, фокус
  внутри компонента не требуется
- В закрытом состоянии изображения не рендерятся (`v-if`), в DOM не остаётся
  медиаузлов

<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const index = ref(-1)
const loopIndex = ref(-1)
const noloopIndex = ref(-1)
const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}
</style>
