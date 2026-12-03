# IndexBar

A contacts-style index bar: a right-side letter index plus anchored group positioning. The scroll-spy active computation (`resolveActiveIndex`) and the touch computation (`hitIndexBar`) all consume the pure logic in `@lh-ui/share/core/index-bar`; this side is only DOM measurement + scrollTo glue.

## Basic Usage

<DemoBlock title="Index bar (tap / touch to position a group)">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
      <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
        <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
      </LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
<p class="demo-note">Current index: {{ current }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Alan', 'Amber'],
  B: ['Bella', 'Brian'],
  C: ['Chloe', 'Claire'],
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

## Sticky headers and custom highlight

`sticky` enables sticky group headers (on by default); `sticky-offset-top` is the navbar placeholder offset; `highlight-color` customizes the active index highlight color.

<DemoBlock title="Sticky + custom highlight color">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['X', 'Y', 'Z']" :sticky-offset-top="0" highlight-color="#c0392b">
      <LhIndexBarGroup index="X"><LhIndexBarItem>Item X-1</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="Y"><LhIndexBarItem>Item Y-1</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="Z"><LhIndexBarItem>Item Z-1</LhIndexBarItem></LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
</DemoBlock>

## API

### IndexBar Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index-list | Index item array (defaults to the 26 items A-Z when not passed; an empty array renders no sidebar) | `string[]` | A-Z |
| sticky | Sticky anchor group headers | `boolean` | `true` |
| sticky-offset-top | Sticky offset in px (for the navbar placeholder) | `number` | `0` |
| highlight-color | Active index highlight color (falls back to the indexBar.highlightColor token when not passed) | `string` | — |

### IndexBar Events

| Event | Description | Callback |
| --- | --- | --- |
| select | Tap / touch a sidebar index item | `index: string` |

### IndexBar Slots

| Slot | Description | Scoped props |
| --- | --- | --- |
| default | Group content (LhIndexBarGroup / LhIndexBarItem pairs) | — |
| item | Custom index item rendering | `{ index }` |

### IndexBarGroup Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| index | Group index key (aligned with an indexList item) | `string` | — |

### IndexBarItem Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| disabled | Disabled (reduced contrast) | `boolean` | `false` |

### IndexBarItem Slots

| Slot | Description |
| --- | --- |
| default | Item content |

<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Alan', 'Amber'],
  B: ['Bella', 'Brian'],
  C: ['Chloe', 'Claire'],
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
