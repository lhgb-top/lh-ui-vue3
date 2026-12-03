# Vista previa de imagen

Componente de vista previa de imágenes a pantalla completa (forma dibujada por nosotros para web):
el nodo raíz es una máscara de sombra suspendida mediante `Teleport` al `body`; el índice pasa por un
`v-model` controlado (`-1` / no pasarlo = cerrado) y admite paso de página cíclico, indicador de
índice, zoom con la rueda del ratón, arrastre de panorámica en estado ampliado, deslizamiento
horizontal para pasar de página en tamaño original y manejo con el teclado. El cálculo del índice,
la limitación del zoom, los límites de la panorámica, los textos y las etiquetas de accesibilidad
corren por completo a cargo de la lógica pura de `@lh-ui/share/core/image-preview`
(`resolveImagePreviewIndex` / `clampScale` / `clampPan` / `getImagePreviewIndexText`); este
componente solo aporta el pegamento reactivo y el enlace de los gestos.

Frontera con el viewer integrado del componente `Image`: `preview` + `preview-src-list` de `Image`
es la forma ligera integrada de «pulsa la imagen para verla» (zoom / rotación con los botones de la
barra de herramientas, sin índice `v-model`); `ImagePreview` es una capa de previsualización
controlada e independiente, que mantiene su propia lista de imágenes y su índice actual, adecuada
para escenarios de listas / muros de imágenes en los que «la imagen no está renderizada en la
página». Ambos son independientes entre sí: se puede elegir según el escenario y también sustituir
la entrada de vista previa de `Image` por `ImagePreview` (asumiendo manualmente `@click` e
`images`).

## Uso básico

Dos formas de manejarlo: vincular el índice con `v-model` (el estado externo controla la apertura y
el cierre), u obtener un `ref` y llamar a `open()` / `close()` (el estado interno del componente
sirve de respaldo y también funciona sin vinculación).

<DemoBlock title="Índice controlado">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">Abrir la primera</LhButton>
  <LhButton size="small" @click="index = 2">Abrir la tercera</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / no pasarlo = cerrado; >= 0 es el índice actual
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">Abrir la primera</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="Llamada a métodos">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">Método open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">Método open(2)</LhButton>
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
  <LhButton size="small" @click="preview?.open(0)">Método open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## Gestos y teclado

- **Zoom con la rueda**: desplazar la rueda sobre la imagen la escala (sin necesidad de combinar con
  Ctrl), dentro del rango `minZoom`–`maxZoom` (por defecto 1–3), limitado por `clampScale`
- **Panorámica por arrastre**: con `scale > 1`, mantener pulsado y arrastrar desplaza la imagen; el
  límite lo gestiona `clampPan` como respaldo (sin mostrar bordes negros); al soltar, regresa según
  `swipeDuration`
- **Paso de página por deslizamiento horizontal**: con `scale == 1`, deslizar a izquierda o derecha
  más de 50px cambia a la imagen anterior / siguiente; en pantallas estrechas (≤768px), los botones
  de paso de página de escritorio se ocultan automáticamente y toman el relevo los gestos
- **Teclado**: mientras está abierto, `←` / `→` pasan de página y `Escape` cierra (escucha a nivel
  de ventana: funciona aunque el foco no esté en el componente)
- El cierre al pulsar la máscara se puede desactivar con `closeOnPressOverlay`

<DemoBlock title="Cíclico y no cíclico">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">Abrir (cíclico)</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">Abrir (no cíclico)</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## API

### ImagePreview Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| images | Lista de direcciones de las imágenes (los valores vacíos se filtran automáticamente) | `string[]` | — |
| modelValue | Índice actual (controlado; -1 o no pasarlo = cerrado) | `number` | — |
| loop | Paso de página cíclico (por defecto true) | `boolean` | `true` |
| showIndex | Muestra el indicador de índice (por defecto true) | `boolean` | `true` |
| swipeDuration | Duración en ms de la animación de deslizamiento (por defecto 300) | `number` | `300` |
| closeOnPressOverlay | Cierra al pulsar la máscara (por defecto true) | `boolean` | `true` |
| showClose | Muestra el botón de cierre en escritorio (por defecto true) | `boolean` | `true` |
| minZoom | Límite inferior del zoom (por defecto 1) | `number` | `1` |
| maxZoom | Límite superior del zoom (por defecto 3) | `number` | `3` |
| label | Nombre accesible (por defecto, «Vista previa de imagen, imagen i / N») | `string` | — |

### ImagePreview Events

| Evento | Descripción | Parámetros de la retrollamada |
| --- | --- | --- |
| update:modelValue | Escritura de retorno del índice actual (incluido el estado de cierre `-1`) | `(index: number)` |
| change | Se dispara cuando el usuario cambia de índice mediante interacción (apertura / anterior / siguiente / deslizamiento / teclado) | `(index: number)` |
| close | Se disparta al cerrar | — |

### Métodos de ImagePreview

A través de `ref` se pueden invocar los métodos expuestos por el componente:

| Método | Descripción | Parámetros |
| --- | --- | --- |
| open | Abre la vista previa (el índice se normaliza en el core: con loop, módulo de retorno; sin loop, limitado a los bordes; por defecto 0) | `(index?: number)` |
| close | Cierra la vista previa (el índice pasa a `-1` y se emite `close`) | — |

### Accesibilidad

- El nodo raíz es `role="dialog"` + `aria-modal="true"`; el nombre accesible por defecto es
  «Vista previa de imagen, imagen i / N» y se puede sobrescribir con `label`
- Todos los botones de cierre y de paso de página llevan `aria-label` (cerrar / anterior / siguiente)
- Accesible con el teclado: `←` / `→` pasan de página, `Escape` cierra, sin necesidad de enfocar el
  interior del componente
- En estado cerrado no se renderiza ninguna imagen (`v-if`); no quedan nodos multimedia residuales en
  el DOM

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
