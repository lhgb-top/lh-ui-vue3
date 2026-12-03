# Barra de índice

Barra de índice estilo lista de contactos: índice alfabético a la derecha + posicionamiento de anclajes
de grupo. El cálculo de activación del scroll-spy (`resolveActiveIndex`) y el cálculo táctil
(`hitIndexBar`) consumen íntegramente la lógica pura de `@lh-ui/share/core/index-bar`; esta parte
solo aporta la medición del DOM y el pegamento de scrollTo.

## Uso básico

<DemoBlock title="Barra de índice (pulsación / toque para localizar el grupo)">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
      <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
        <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
      </LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
<p class="demo-note">Índice actual: {{ current }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Ana', 'Alberto'],
  B: ['Beatriz', 'Bruno'],
  C: ['Carla', 'Carlos'],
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

## Encabezado fijo y resaltado personalizado

`sticky` activa el encabezado de grupo fijo en la parte superior (activado por defecto),
`sticky-offset-top` es el desplazamiento de reserva para la barra de navegación, y
`highlight-color` personaliza el color de resaltado del índice activo.

<DemoBlock title="Encabezado fijo + color de resaltado personalizado">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['A', 'B', 'C']" :sticky-offset-top="0" highlight-color="#c0392b">
      <LhIndexBarGroup index="A"><LhIndexBarItem>Elemento A1</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="B"><LhIndexBarItem>Elemento B1</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="C"><LhIndexBarItem>Elemento C1</LhIndexBarItem></LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
</DemoBlock>

## API

### IndexBar Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index-list | Array de elementos del índice (si no se pasa, A-Z con 26 elementos por defecto; con un array vacío no se renderiza la barra lateral) | `string[]` | A-Z |
| sticky | Encabezado del grupo anclado fijo en la parte superior | `boolean` | `true` |
| sticky-offset-top | Desplazamiento del anclado fijo en px (reserva para la barra de navegación) | `number` | `0` |
| highlight-color | Color de resaltado del índice activo (si no se pasa, se toma el token indexBar.highlightColor) | `string` | — |

### IndexBar Events

| Evento | Descripción | Parámetros de la retrollamada |
| --- | --- | --- |
| select | Pulsación / toque en un elemento del índice de la barra lateral | `index: string` |

### IndexBar Slots

| Slot | Descripción | Carga útil |
| --- | --- | --- |
| default | Contenido de los grupos (pares LhIndexBarGroup / LhIndexBarItem) | — |
| item | Renderizado personalizado de los elementos del índice | `{ index }` |

### IndexBarGroup Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index | Clave del índice del grupo (alineada con los elementos de indexList) | `string` | — |

### IndexBarItem Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| disabled | Deshabilitado (reduce el contraste) | `boolean` | `false` |

### IndexBarItem Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del elemento |

<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Ana', 'Alberto'],
  B: ['Beatriz', 'Bruno'],
  C: ['Carla', 'Carlos'],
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
