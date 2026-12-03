# Firma

Componente de lienzo para firmas manuscritas: forma unificada en canvas 2d para todas las
plataformas; los eventos pointer/touch pasan por `toSignaturePoint` de `@lh-ui/share/core/signature`
para normalizarlos a coordenadas de lienzo y, a continuación, `drawSmoothSegment` (interpolación del
punto medio de una curva de Bézier cuadrática entre tres puntos adyacentes) realiza el trazado
incremental, de modo que no se ven ángulos en las líneas. El deshacer se apoya en una pila de
instantáneas de los trazos (`LhSignatureStroke[]`); al desapilar, `redrawSnapshot` redibuja. Admite
goma de borrar, línea guía de referencia, color de fondo, estado deshabilitado y aviso de estado
vacío.

## Uso básico

<DemoBlock title="Firma básica">
<LhSignature />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSignature } from '@lh-ui/vue3'

const signatureRef = ref<InstanceType<typeof LhSignature>>()

function handleExport() {
  const dataUrl = signatureRef.value?.toDataURL('image/png')
  console.log(dataUrl)
}
</script>

<template>
  <LhSignature ref="signatureRef" @end="handleExport" />
</template>
```

## Color del trazo / ancho de línea / color de fondo / línea guía

Si no se pasa `penColor`, se usa como respaldo el token de color oscuro (el canvas no puede resolver
variables CSS, de modo que se toma el color de respaldo `#1D2129` del token `--lh-text-primary`);
al establecer `backgroundColor`, el lienzo se rellena con ese color y el mapa de bits exportado
incluye el fondo; `guideline` dibuja una línea discontinua de referencia situada en los 2/3 del
lienzo:

<DemoBlock title="Personalización del aspecto">
<div class="demo-column">
  <LhSignature pen-color="#D9393B" :line-width="4" />
  <LhSignature background-color="#F5F5F5" guideline :height="160" />
</div>
</DemoBlock>

```vue
<LhSignature pen-color="#D9393B" :line-width="4" />
<LhSignature background-color="#F5F5F5" guideline :height="160" />
```

## Goma de borrar y deshacer

`eraser` activa el modo goma de borrar: **si no se ha establecido `backgroundColor`, se borra al
instante con la composición `destination-out`; si se ha establecido `backgroundColor`, se redibuja
cubriendo con el color de fondo** (ambas implementaciones se registran en la instantánea, de modo
que el deshacer las cancela al desapilar). `disabled` deshabilita el trazado (añade el modificador
`--disabled`; la hoja de estilos corta los eventos de puntero):

<DemoBlock title="Goma de borrar / deshacer / limpiar">
<div class="demo-column">
  <LhSignature eraser />
</div>
</DemoBlock>

```vue
<LhSignature eraser />
```

Llamada a métodos (`defineExpose` en el `ref`): `toDataURL(type, quality)` exporta el mapa de
bits, `clear()` lo limpia, `undo()` deshace el último trazo e `isEmpty()` comprueba si está vacío
(la instantánea está vacía o todos los píxeles son del color de fondo).

## API

### Signature Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| penColor | Color del trazo (si no se pasa, se usa el token de color oscuro como respaldo) | `string` | — |
| lineWidth | Ancho de la línea en px | `number` | `3` |
| backgroundColor | Color de fondo (al establecerlo, el lienzo se rellena con ese color y la goma de borrar redibuja cubriendo con el color de fondo) | `string` | — |
| disabled | Deshabilita el trazado | `boolean` | `false` |
| guideline | Línea guía (línea discontinua de referencia situada en los 2/3 del lienzo) | `boolean` | `false` |
| height | Altura del lienzo en px | `number` | `200` |
| eraser | Modo goma de borrar (borrado con destination-out; si se ha establecido backgroundColor, se redibuja cubriendo con el color de fondo) | `boolean` | `false` |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### Signature Events

| Evento | Descripción | Parámetros de la retrollamada |
| --- | --- | --- |
| start | Comienza un trazo (pointerdown) | — |
| signing | Trazado en curso (pointermove), transporta los puntos del trazo ya normalizados | `(point: LhSignaturePoint)` |
| end | Termina un trazo (pointerup / pointercancel) | — |

### Métodos de Signature (defineExpose)

| Método | Descripción | Parámetros |
| --- | --- | --- |
| toDataURL | Exporta el mapa de bits del lienzo (envoltorio de canvas.toDataURL) | `(type?: string, quality?: number) => string` |
| clear | Limpia la instantánea y el lienzo (redibuja también el fondo / la línea guía) | — |
| undo | Deshace el último trazo (desapilado de la instantánea + redibujado) | — |
| isEmpty | Si el lienzo está vacío (la instantánea está vacía o todos los píxeles son del color de fondo) | `() => boolean` |

### Accesibilidad

El nodo raíz es `role="img"` y su nombre accesible fijo es «Lienzo de firma»; el aviso de estado
vacío (`__placeholder`) lleva `pointer-events: none` y `aria-hidden`, de modo que no interfiere con
el trazado.

<script setup lang="ts">
import { LhSignature } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
}
</style>
