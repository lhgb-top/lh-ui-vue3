# Индексная панель

Индексная панель в стиле адресной книги: алфавитный индекс справа + переход к
якорям групп. Пересчёт активного элемента при scroll-spy (`resolveActiveIndex`)
и пересчёт при касании (`hitIndexBar`) полностью потребляют чистую логику
`@lh-ui/share/core/index-bar`; платформенная часть — это измерение DOM +
клей для scrollTo.

## Базовое использование

<DemoBlock title="Индексная панель (переход к группе кликом / касанием)">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
      <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
        <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
      </LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
<p class="demo-note">Текущий индекс: {{ current }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Абай', 'Аждай'],
  B: ['Бо чжоу', 'Бохэ'],
  C: ['Чуньжи', 'Чунь'],
}

function onSelect(index: string) {
  current.value = index
}
</script>

<template>
  <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
    <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
      <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
    </LhIndexBarGroup>
  </LhIndexBar>
</template>
```

## Закрепление заголовка и пользовательская подсветка

`sticky` включает закрепление заголовка группы (по умолчанию включено),
`sticky-offset-top` — смещение под навигационную панель, `highlight-color` —
пользовательский цвет подсветки активного индекса.

<DemoBlock title="Закрепление + пользовательский цвет подсветки">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['А', 'Б', 'В']" :sticky-offset-top="0" highlight-color="#c0392b">
      <LhIndexBarGroup index="А"><LhIndexBarItem>А1</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="Б"><LhIndexBarItem>Б1</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="В"><LhIndexBarItem>В1</LhIndexBarItem></LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
</DemoBlock>

## API

### IndexBar Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index-list | Массив элементов индекса (не передан — по умолчанию A-Z, 26 элементов; пустой массив — боковая панель не рендерится) | `string[]` | A-Z |
| sticky | Закрепление заголовка группы-якоря | `boolean` | `true` |
| sticky-offset-top | Смещение закрепления px (под навигационную панель) | `number` | `0` |
| highlight-color | Цвет подсветки активного индекса (не передан — токен indexBar.highlightColor) | `string` | — |

### IndexBar Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| select | Клик / касание по элементу индекса в боковой панели | `index: string` |

### IndexBar Slots

| Название | Описание | Данные |
| --- | --- | --- |
| default | Содержимое групп (пара LhIndexBarGroup / LhIndexBarItem) | — |
| item | Пользовательский рендер элемента индекса | `{ index }` |

### IndexBarGroup Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index | Ключ индекса группы (выравнивается с элементами indexList) | `string` | — |

### IndexBarItem Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| disabled | Отключить (пониженный контраст) | `boolean` | `false` |

### IndexBarItem Slots

| Название | Описание |
| --- | --- |
| default | Содержимое элемента |

<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Абай', 'Аждай'],
  B: ['Бо чжоу', 'Бохэ'],
  C: ['Чуньжи', 'Чунь'],
}

function onSelect(index: string) {
  current.value = index
}
</script>

<style scoped>
.index-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
}
</style>
