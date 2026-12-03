# Gráfico

`LhChart` es un componente de gráficos estadísticos propio, sin dependencias de terceros: cinco
tipos (líneas, barras, área, pastel y rosquilla) sobre un motor de renderizado SVG puro e
independiente del framework (`@lh-ui/share/core/chart`). Los colores de las series pasan por las
variables CSS `--lh-chart-*`, de forma que quedan naturalmente unificadas con los temas claro y
oscuro y con el override a nivel de componente del `ConfigProvider`. Su tamaño es aproximadamente
el 6% del de una solución ECharts bajo demanda.

## Uso básico (gráfico de líneas)

<DemoBlock title="Gráfico de líneas type=「line»: etiquetas de categoría + múltiples series">
  <LhChart
    type="line"
    :data="{
      labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
      series: [
        { name: 'Ingresos', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Costos', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
      series: [
        { name: 'Ingresos', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Costos', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio'],
      series: [
        { name: 'Ingresos', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Costos', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

## Gráfico de barras y apilado

<DemoBlock title="Gráfico de barras type=「bar»: stack activa el apilado, round activa las barras redondeadas">
  <LhChart
    type="bar"
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Este de China', data: [120, 150, 140, 180] },
        { name: 'Norte de China', data: [80, 95, 110, 130] },
      ],
    }"
  />
  <LhChart
    type="bar"
    stack
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Este de China', data: [120, 150, 140, 180] },
        { name: 'Norte de China', data: [80, 95, 110, 130] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Este de China', data: [120, 150, 140, 180] },
        { name: 'Norte de China', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Este de China', data: [120, 150, 140, 180] },
        { name: 'Norte de China', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

## Gráfico de área y curva suavizada

<DemoBlock title="Gráfico de área type=「area」+ smooth: Bézier cúbica monótona, evita el sobreimpulso">
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      series: [{ name: 'Usuarios activos', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      series: [{ name: 'Usuarios activos', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      series: [{ name: 'Usuarios activos', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

## Gráfico de pastel y de rosquilla

<DemoBlock title="Gráfico de pastel / rosquilla type=「pie」「donut»: toma la primera serie; las franjas se pueden ocultar pulsando la leyenda">
  <LhChart
    type="donut"
    :data="{
      labels: ['Acceso directo', 'Motores de búsqueda', 'Enlaces externos', 'Otros'],
      series: [{ name: 'Origen de las visitas', data: [335, 310, 234, 135] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['Acceso directo', 'Motores de búsqueda', 'Enlaces externos', 'Otros'],
      series: [{ name: 'Origen de las visitas', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['Acceso directo', 'Motores de búsqueda', 'Enlaces externos', 'Otros'],
      series: [{ name: 'Origen de las visitas', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

## Estado vacío y carga

<DemoBlock title="loading muestra una máscara de carga; con datos vacíos se renderiza un marcador de estado vacío">
  <LhChart
    :loading="true"
    :data="{
      labels: ['Enero', 'Febrero'],
      series: [{ name: 'Ingresos', data: [30, 60] }],
    }"
  />
  <LhChart :data="{ labels: [], series: [] }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhChart } from '@lh-ui/vue3'

const loading = ref(true)
const data = ref({ labels: [], series: [] })
</script>

<template>
  <LhChart loading :data="data" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { loading: true, data: { labels: [], series: [] } }
  },
}
</script>

<template>
  <LhChart :loading="loading" :data="data" />
</template>
```

## API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo de gráfico | `'line' \| 'bar' \| 'area' \| 'pie' \| 'donut'` | `'line'` |
| data | Datos del gráfico (etiquetas de categoría + series; pie / donut toman la primera serie) | `LhChartData` | — |
| height | Altura del lienzo en px | `number` | `320` |
| smooth | Suavizado de líneas / área (Bézier monótona, evita el sobreimpulso) | `boolean` | `false` |
| stack | Apilado (solo bar / area; los valores negativos cuentan como 0) | `boolean` | `false` |
| round | Barras redondeadas (solo bar) | `boolean` | `false` |
| legend | Leyenda (al pulsar se muestra/oculta la serie) | `boolean` | `true` |
| tooltip | Capa de sugerencia flotante (adsorción por categoría) | `boolean` | `true` |
| grid | Líneas de cuadrícula y etiquetas de los ejes | `boolean` | `true` |
| animated | Animación de entrada (solo en el primer renderizado) | `boolean` | `true` |
| precision | Límite máximo de decimales de los valores | `number` | `2` |
| innerRadius | Proporción del radio interior del pastel (donut por defecto 0.6) | `number` | `0` |
| loading | Máscara de carga | `boolean` | `false` |
| ariaLabel | Nombre accesible (por defecto, los datos sirven como respaldo) | `string` | — |
| themeVars | Variables de tema a nivel de componente (la clave recibe automáticamente el prefijo `--lh-`) | `Record<string, string>` | — |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### Events

| Evento | Descripción | Parámetros de la retrollamada |
| --- | --- | --- |
| legend-change | Se dispara al pulsar la leyenda para mostrar/ocultar una serie | `(legend: { name: string; hidden: boolean }[])` |

### Estructura de datos data

```ts
interface LhChartData {
  /** Etiquetas de categoría; si faltan, se usa el índice como respaldo */
  labels?: string[]
  /** Series de datos; pie / donut toman la primera serie */
  series: { name: string; data: number[]; color?: string }[]
}
```

### Accesibilidad

- Nodo raíz con `role="img"` + `aria-label` (si falta `ariaLabel`, el tipo de gráfico + los nombres de las series sirven de respaldo)
- Tabla de datos original oculta visualmente de forma integrada (`.lh-chart__sr-table`): el lector de pantalla puede leer directamente todos los valores
- Los elementos de la leyenda son `button` nativos + `aria-pressed`, operables con el teclado
- Si el sistema tiene activado «reducir movimiento», se omite la animación de entrada (`prefers-reduced-motion`)

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->
<!-- lh-types:end -->
