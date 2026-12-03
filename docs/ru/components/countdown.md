# Обратный отсчёт

Обратный отсчёт в реальном времени: на основе разницы с показаниями часов
(не уходит при переключении фоновых вкладок), поддерживаются два режима —
управляемый прямой показ и неуправляемый самостоятельный ход,
токены форматирования `DD / HH / mm / ss / S`.

## Базовое использование

<DemoBlock title="Базовое использование">
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const time = ref(2 * 3600 * 1000)
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="time" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

## Управляемый прямой показ

После передачи `v-model` компонент не идёт сам — продвижение становится
ответственностью внешнего кода (подходит для работы с собственным источником времени).

<DemoBlock title="Управляемый прямой показ">
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown, LhButton } from '@lh-ui/vue3'

const controlled = ref(65_000)
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

```vue options
<script>
import { LhCountdown, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhCountdown, LhButton },
  data() {
    return { controlled: 65_000 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

## Формат с днями и миллисекундами, обратный вызов окончания

<DemoBlock title="Сегмент DD + миллисекунды">
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCountdown } from '@lh-ui/vue3'
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

## Countdown API

### Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| v-model / modelValue | Оставшиеся миллисекунды (управляемый прямой показ: компонент не идёт сам) | `number` | — |
| time | Полная длительность в неуправляемом режиме мс (после монтирования идёт при autoStart) | `number` | — |
| format | Строка форматирования (токены `DD/HH/mm/ss/S`; без DD общее количество часов уходит в HH) | `string` | `'HH:mm:ss'` |
| autoStart | Автоматический старт после монтирования в неуправляемом режиме | `boolean` | `true` |
| millisecond | Обновление каждый кадр (рекомендуется при отображении миллисекунд) | `boolean` | `false` |
| disabled | Отключить (серый цвет и пауза отсчёта) | `boolean` | `false` |
| ariaLabel | Имя для доступности (не передан — берётся форматированный текст) | `string` | — |
| sx | Свойства быстрой раскладки | `LhSxProps` | — |

### Events

| Свойство | Описание | Тип |
| --- | --- | --- |
| update:modelValue | Изменение управляемого значения | `(value: number)` |
| change | Изменение оставшихся миллисекунд (пошаговый обратный вызов в неуправляемом режиме) | `(value: number)` |
| finish | Отсчёт дошёл до нуля | `()` |

### Методы (ref)

| Метод | Описание |
| --- | --- |
| start() | Старт / возобновление (продолжение с точки паузы) |
| pause() | Пауза (запоминает остаток) |
| reset() | Сброс к полной длительности time (при autoStart немедленный перезапуск) |

### Доступность

- Корневой элемент `role="timer"`, доступное имя берётся из `ariaLabel` или форматированного текста

<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const controlled = ref(60 * 1000)
</script>

<style scoped>
</style>
