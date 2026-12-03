# Elipsis

Truncamiento de texto: se prioriza `line-clamp` de CSS multilínea (el número de líneas se controla
con la variable CSS `--lh-ellipsis-rows`); `middle` (elipsis central) utiliza el truncado por JS
(`truncateMiddle`, idéntico en todas las plataformas). Da servicio a los escenarios de
«expandible / plegable, elipsis central, action personalizado» (para truncado puro, sigue sirviendo
el ellipsis del componente Text). Tanto el truncado como el cálculo de estado consumen íntegramente
la lógica pura de `@lh-ui/share/core/ellipsis`.

## Uso básico

<DemoBlock title="Elipsis de una línea / varias líneas (CSS line-clamp)">
<div class="demo-row">
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui es una familia de bibliotecas de componentes multiplataforma, con arquitectura de dos linajes y ocho repositorios'
</script>

<template>
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</template>
```

## Elipsis central (middle)

`position="middle"` solo funciona en una línea y usa el truncado por JS para conservar el principio
y el final:

<DemoBlock title="Elipsis central">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## Expandible / plegable

`expandable` renderiza el action; si se pasa `expanded` pasa a ser controlado (v-model); al pulsar
se disparan `change` / `clickAction` / `update:expanded`:

<DemoBlock title="Expandir y plegar (no controlado + el texto del action proviene del paquete de idioma)">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## API

### Ellipsis Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido del texto | `string` | — |
| rows | Número de líneas que se muestran en estado plegado (≥1; los valores no válidos se tratan como 1) | `number` | `1` |
| expandable | Si es expandible (renderiza el action) | `boolean` | `false` |
| expanded | Estado expandido (controlado; si no se pasa, se gestiona de forma no controlada) | `boolean` | — |
| actionText | Texto del action (si no se pasa, se usa el paquete de idioma ellipsis.expand/collapse) | `string` | — |
| position | Posición de la elipsis (`end` / `middle`; middle solo para una línea) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | Nombre de accesibilidad (si no se pasa, se toma el resumen de los primeros 40 caracteres del contenido) | `string` | — |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### Ellipsis Events

| Evento | Descripción | Parámetros de la retrollamada |
| --- | --- | --- |
| update:expanded | Cambio del estado expandido (escritura de retorno controlada) | `expanded: boolean` |
| change | Cambio del estado expandido (pulsación del action) | `expanded: boolean` |
| clickAction | El action ha sido pulsado (simultáneo con change) | — |

### Accesibilidad

El action es un elemento enfocable independiente (`role="button"` + `tabindex="0"`, se activa con
Enter / Space); `aria-expanded` se sincroniza con el estado expandido; el `aria-label` del nodo raíz
procede de `ellipsisLabel` o del resumen del contenido.

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui es una familia de bibliotecas de componentes multiplataforma, con arquitectura de dos linajes, ocho repositorios, diez sites de documentación y diez repositorios en total.'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
