# Progreso circular

Progreso anular: el `viewBox` escala de forma proporcional con `size` (a diferencia del lienzo fijo
de 100×100 de la forma circle del componente progress). El radio, la circunferencia y el
`stroke-dasharray` se calculan íntegramente con la lógica pura de `@lh-ui/share/core/circle-progress`
(`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`), sin ninguna bifurcación
visual. Admite color degradado (`color` como array), ángulo de inicio personalizado (`startAngle`),
sentido antihorario (`clockwise`), extremos del trazo (`linecap`) y formato de texto (`format`).

## Uso básico

<DemoBlock title="Porcentaje controlado">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// Componente puramente controlado: no emite eventos; el porcentaje lo impulsa el estado externo
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## Color degradado

Cuando `color` es un array (≥2 elementos), el componente renderiza un único `linearGradient` dentro
de `defs` (el id se basa en el uid de la instancia, de modo que múltiples instancias no colisionan),
alineando los extremos con los del array:

<DemoBlock title="Anillo de progreso con degradado">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## Sentido antihorario y ángulo de inicio

Con `clockwise=false`, el svg añade un espejado `scaleX(-1)`; `startAngle` toma la dirección de las
12 en punto como 0 grados y crece en sentido horario (0 = arriba, 90 = las 3 en punto, 180 = abajo,
270 = las 9 en punto):

<DemoBlock title="Dirección y punto de inicio">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## Texto personalizado y color de pista

`format` formatea el texto por defecto; el slot por defecto reemplaza el texto completo; `trackColor`
transmite el color del trazo de la pista (si no se pasa, se usa el token `--lh-bg-color-disabled`):

<DemoBlock title="Texto y pista">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `Completado ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">Progreso {{ percentage }} puntos</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| modelValue | Porcentaje de progreso 0-100 (controlado, por defecto 0; se limita automáticamente si está fuera de rango) | `number` | `0` |
| size | Tamaño del anillo en px (diámetro) | `number` | `120` |
| strokeWidth | Ancho del trazo en px | `number` | `6` |
| color | Color del progreso: cadena de un solo color o array de degradado (un array ≥2 elementos usa los extremos como puntos del degradado) | `string \| string[]` | — |
| trackColor | Color de la pista (si no se pasa, se usa el token lh-circle-progress-track) | `string` | — |
| clockwise | Sentido horario (por defecto true) | `boolean` | `true` |
| startAngle | Ángulo de inicio (grados; 0 = dirección de las 12 en punto, crece en sentido horario) | `number` | `0` |
| showText | Muestra el texto porcentual por defecto | `boolean` | `true` |
| format | Formato del texto (por defecto, porcentaje entero) | `LhCircleProgressFormatter` | — |
| linecap | Forma de los extremos del trazo (por defecto round) | `LhCircleProgressLinecap` | `'round'` |
| label | Nombre accesible | `string` | — |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### CircleProgress Slots

| Slot | Descripción | Parámetros de alcance |
| --- | --- | --- |
| default | Reemplaza el texto porcentual por defecto | `{ percentage: number }` |

### Accesibilidad

El nodo raíz lleva `role="progressbar"`, con `aria-valuemin=0` / `aria-valuemax=100` /
`aria-valuenow=porcentaje limitado`; `label` actúa como nombre accesible (se recomienda pasarlo
obligatoriamente cuando no haya texto visible). El contenedor del texto lleva `pointer-events: none`
y no interfiere con la interacción.

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
