# Потянуть для обновления

Обновление страницы с помощью pull-to-refresh: конечный автомат жестов
pulling → loosing → loading → success, пересчёт демпфирования смещения
(`dampenPull`) и определение достижения верха (`canPull`) полностью потребляют
чистую логику `@lh-ui/share/core/pull-refresh`. На трёх web-платформах жесты
touch написаны вручную; в uniapp/wxapp события scroll-view refresher
отображаются на жесты; в alipay используется page-level onPullDownRefresh
(зарегистрировано page-level использование).

## Базовое использование

<DemoBlock title="Обновление pull (срабатывание при отпускании + уведомление об успехе)">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">Элемент {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }} элементов · обновлено {{ times }} раз</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false // после загрузки ставится false, после уведомления об успехе происходит автоматический сброс
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">Элемент {{ item }}</div>
  </LhPullRefresh>
</template>
```

## Пользовательский заголовок

Именованный слот `head` замещает стандартный текст подсказки
(scoped-параметры `{ state }`):

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">Загрузка…</span>
    <span v-else>{{ state === 'loosing' ? 'Отпустите, чтобы обновить' : 'Потяните, чтобы обновить' }}</span>
  </template>
  <div>Содержимое</div>
</LhPullRefresh>
```

## Отключение

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| modelValue | Идёт обновление (управляемое, v-model; использующая сторона ставит false после загрузки данных) | `boolean` | `false` |
| headHeight | Высота заголовка / порог срабатывания px | `number` | `50` |
| pullingText | Подсказка при оттягивании (не передан — языковой пакет pullRefresh.pulling) | `string` | — |
| loosingText | Подсказка при отпускании (не передан — языковой пакет pullRefresh.loosing) | `string` | — |
| loadingText | Подсказка во время обновления (не передан — языковой пакет pullRefresh.loading) | `string` | — |
| successText | Подсказка об успехе (не передан — языковой пакет pullRefresh.success) | `string` | — |
| disabled | Отключить pull-обновление | `boolean` | `false` |
| sx | Свойства быстрой раскладки sx | `LhSxProps` | — |

## Events

| Событие | Описание | Данные |
| --- | --- | --- |
| update:modelValue | Изменение состояния обновления (обратная запись при старте / окончании обновления, путь v-model) | `value: boolean` |
| refresh | Отпускание после превышения порога оттягивания: использующая сторона ставит modelValue=false после загрузки данных | — |

## Slots

| Название | Описание |
| --- | --- |
| default | Содержимое страницы |
| head | Пользовательский заголовок (scoped-параметры `{ state }`) |

## Доступность

`aria-busy` корневого элемента отражает состояние обновления.

## Кросс-платформенные отличия

- Три web-платформы: жесты touch (автоматическое определение ближайшего
  прокручиваемого родителя, при scrollTop не равном 0 уступают прокрутке);
  перетаскивание мышью на desktop не реализуется, для императивного запуска
  просто ставьте `modelValue=true`
- uniapp / wxapp: отображение событий `refresher-enabled` /
  `refresher-triggered` scroll-view (жесты не пишутся вручную)
- alipay: нет scroll-view refresher, page-level `onPullDownRefresh`
  (зарегистрировано page-level использование)

<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref<number[]>([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false
  }, 800)
}
</script>

<style scoped>
.pull-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.pull-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
