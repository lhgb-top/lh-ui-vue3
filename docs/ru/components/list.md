# Список

Подгрузка списка при пролистывании до конца: определение достижения дна и
конечный автомат (idle → loading → finished / error) полностью потребляют
`@lh-ui/share/core/list`; прокручиваемый контейнер определяется автоматически
(ближайший прокручиваемый родитель, если нет — window), проверка выполняется
каждый кадр с троттлингом rAF. Индикатор loading переиспользует компонент spinner.

## Базовое использование

<DemoBlock title="Базовое использование (подгрузка при достижении дна + «больше нет»)">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">Заказ {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">Загружено {{ items.length }} записей, прокрутка до конца вызывает load (по 8 на странице, всего 20)</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) {
      items.value.push(items.value.length + 1)
    }
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">Заказ {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { items: [], loading: false, finished: false, error: false }
  },
  methods: {
    onLoad() {
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">Заказ {{ item }}</div>
  </LhList>
</div>
</template>
```

## Ошибка и пустое состояние

<DemoBlock title="Ошибка загрузки (клик для повтора) и текст пустого состояния">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="Заказов нет" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">Заказ {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">При первом достижении дна имитируется ошибка (кликните «Повторить», чтобы сбросить), при пустых данных показывается emptyText</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)
const attempts = ref(0)

function onFailLoad() {
  attempts.value += 1
  if (attempts.value === 1) {
    failError.value = true
    return
  }
  failFinished.value = true
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="Заказов нет" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">Заказ {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { failItems: [], failError: false,	failFinished: false, attempts: 0 }
  },
  methods: {
    onFailLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.failError = true
        return
      }
      this.failFinished = true
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="Заказов нет" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">Заказ {{ item }}</div>
  </LhList>
</div>
</template>
```

## List API

### Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| loading | Идёт загрузка (перед загрузкой данных ставится true, по завершении false) | `boolean` | `false` |
| finished | Больше нет данных (внизу рендерится текст из языкового пакета или слот finished) | `boolean` | `false` |
| error | Ошибка загрузки (внизу рендерится точка входа для повтора) | `boolean` | `false` |
| offset | Упреждающий порог достижения дна px | `number` | `100` |
| immediateCheck | Немедленная проверка достижения дна после монтирования | `boolean` | `true` |
| emptyText | Текст пустого состояния (рендерится при finished и отсутствии содержимого) | `string` | — |
| ariaLabel | Имя для доступности | `string` | — |
| sx | Свойства быстрой раскладки | `LhSxProps` | — |

### Events

| Свойство | Описание | Тип |
| --- | --- | --- |
| load | Достижение дна (после загрузки данных использующая сторона меняет loading / finished) | `[]` |
| update:error | Обратная запись при клике на «повторить» (сброс error в управляемом режиме) | `(value: boolean)` |

### Slots

| Свойство | Описание |
| --- | --- |
| default | Содержимое списка |
| loading | Индикатор загрузки (по умолчанию spinner) |
| finished | Текст «больше нет данных» (по умолчанию из языкового пакета `list.finished`) |
| error | Область ошибки (по умолчанию «ошибка загрузки, кликните, чтобы повторить» — точка входа для повтора) |
| empty | Пустое состояние (по умолчанию рендерится emptyText) |

### Доступность

- `aria-busy` корневого элемента отражает состояние загрузки; доступное имя берётся из `ariaLabel`

<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) items.value.push(items.value.length + 1)
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)

function onFailLoad() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    if (!failError.value && !failFinished.value) {
      // При первой попытке имитируется ошибка, после повтора приходят пустые данные
      failError.value = true
    } else if (!failFinished.value) {
      failError.value = false
      failFinished.value = true
    }
  }, 500)
}
</script>

<style scoped>
.list-demo-scroll {
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.list-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
