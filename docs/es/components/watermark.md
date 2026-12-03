# Marca de agua

Marca de agua: la baldosa unitaria se genera fuera de pantalla en un canvas como dataURL y luego se
embaldosa como imagen de fondo sobre el contenido protegido (`pointer-events:none` + bloqueo de
selección). Dos modos: texto e imagen; en H5, un MutationObserver aporta autoreparación
anti-manipulación. El cálculo del embaldosado (`computeWatermarkTile`) y la decisión de renderizado
consumen íntegramente la lógica pura de `@lh-ui/share/core/watermark`.

## Uso básico

<DemoBlock title="Marca de agua de texto (las líneas múltiples se separan con \\n)">
<div class="demo-row">
  <LhWatermark content="familia lh-ui\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>Contenido protegido: arrastra imágenes, texto o cualquier bloque de negocio.</p>
      <p class="demo-note">La marca de agua se superpone a esta zona sin bloquear la interacción.</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="familia lh-ui" :font-size="16" :gap-x="120">
    <div>Contenido protegido</div>
  </LhWatermark>
</script>
```

## Marca de agua de imagen y a pantalla completa

`image` tiene prioridad sobre `content`; `fullscreen` cubre la ventana gráfica (posición fixed):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## API

### Watermark Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Texto de la marca de agua (las líneas múltiples se separan con `\n`); entra en vigor cuando no se pasa image | `string` | — |
| image | Dirección de la imagen de la marca de agua; si se pasa, tiene prioridad sobre content | `string` | — |
| opacity | Opacidad global (0-1) | `number` | `0.15` |
| rotate | Ángulo de rotación de la baldosa unitaria | `number` | `-22` |
| gapX | Espaciado horizontal en px | `number` | `100` |
| gapY | Espaciado vertical en px (si no se pasa, se toma gapX) | `number` | — |
| fontSize | Tamaño de la fuente del texto en px (si no se pasa, se toma el token watermark.fontSize) | `number` | `14` |
| fontColor | Color del texto (si no se pasa, se toma el token color.text.primary) | `string` | — |
| zIndex | Nivel de la capa de la marca de agua (si no se pasa, se toma zIndex.normal) | `number` | `100` |
| fullscreen | true cubre toda la pantalla; false se posiciona de forma absoluta respecto al padre posicionado más cercano | `boolean` | `false` |
| disabled | Desactiva la marca de agua (no se renderiza la capa) | `boolean` | `false` |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### Watermark Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido protegido (la marca de agua se superpone sobre él) |

### Accesibilidad

La capa de la marca de agua lleva `aria-hidden="true"`; el nodo raíz `aria-label="Marca de agua"`.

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
