# Panel flotante

Panel flotante inferior fixed: las anclas (`anchors`) admiten valores numéricos en px y cadenas en
'porcentaje' (convertidas según la altura de la ventana gráfica); el encabezado y el área de
contenido (`contentDraggable`) siguen el arrastre con precisión (`computeDragHeight` + `--dragging`
desactiva las transiciones) y, al soltar, se ajusta al ancla más cercana (`resolveSnapIndex`). El
índice del tramo admite `modelValue` controlado; en modo no controlado, el estado interno sirve de
respaldo.

## Uso básico

Anclas por defecto `[60, '40%']` (el 40% se convierte según la altura de la ventana gráfica); el
asa de arrastre se ajusta entre el tramo más bajo y el más alto:

<DemoBlock title="Panel flotante básico">
<LhFloatingPanel>
  <div class="panel-body">Contenido del panel: arrastra hacia arriba para expandirlo hasta el 40% de la altura de la ventana gráfica</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// No controlado: el tramo se mantiene dentro del componente; la retrollamada change recibe el índice del tramo
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>Contenido del panel</div>
  </LhFloatingPanel>
</template>
```

## Tramo controlado (v-model)

Si se pasa `modelValue`, pasa a ser controlado: al soltar el arrastre solo se emiten
`update:modelValue` / `change`, y el tramo lo controla quien lo utiliza; si este no lo actualiza, el
panel regresa al tramo actual:

<DemoBlock title="Tramo controlado">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">Actualmente en el tramo 2 (40% de la altura de la ventana gráfica)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## Anclas personalizadas

Los valores numéricos y los porcentajes se pueden mezclar; se convierten, ordenan de forma
ascendente y se desduplican de forma automática:

<DemoBlock title="Anclas personalizadas">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">Tres anclas: 80px / 30% / 70% de la altura de la ventana gráfica</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## Slot de encabezado y opciones de configuración

El slot `header` reemplaza el asa por defecto (el gesto de arrastre sigue activo en el encabezado);
con `contentDraggable=false` solo el encabezado se puede arrastrar, mientras que el área de contenido
se desplaza con normalidad; `safeAreaInsetBottom=false` elimina el relleno del área segura inferior;
`disabled` deshabilita el arrastre:

<DemoBlock title="Encabezado personalizado">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">Arrástrame para expandir</div>
  </template>
  <div class="panel-body">Solo el encabezado se puede arrastrar (content-draggable=false)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">Arrástrame para expandir</div>
  </template>
  <div>Contenido</div>
</LhFloatingPanel>
```

## API

### FloatingPanel Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| anchors | Array de alturas de ajuste (número en px o cadena en 'porcentaje'; conversión / orden ascendente / deduplicación automáticas) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | Índice del tramo de ajuste actual (controlado; si no se pasa, se usa el estado interno) | `number` | — |
| contentDraggable | El área de contenido se puede arrastrar (con false, solo el encabezado) | `boolean` | `true` |
| safeAreaInsetBottom | Relleno del área segura inferior (añade el modificador `--safe-area`) | `boolean` | `true` |
| disabled | Deshabilita el arrastre | `boolean` | `false` |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### FloatingPanel Events

| Evento | Descripción | Parámetros de la retrollamada |
| --- | --- | --- |
| update:modelValue | Cambio del tramo de ajuste (enganche con v-model) | `(index: number)` |
| change | Cambio de tramo tras el ajuste al soltar | `(anchorIndex: number)` |
| heightChange | Cambio de la altura del panel (tanto del arrastre con seguimiento como del ajuste) | `(height: number)` |

### FloatingPanel Slots

| Slot | Descripción | Parámetros de alcance |
| --- | --- | --- |
| header | Área del asa de arrastre (por defecto renderiza la barra indicadora `__handle`; el gesto de arrastre siempre se vincula al encabezado) | — |
| default | Contenido del panel | — |

### Accesibilidad

El `aria-label` del nodo raíz lo genera `getFloatingPanelAria` (primero el personalizado; en caso
contrario, «Panel flotante, tramo i / N»); con `disabled` se añade el modificador `--disabled` para
cortar los eventos de puntero.

<script setup lang="ts">
import { LhFloatingPanel } from '@lh-ui/vue3'
</script>

<style scoped>
.panel-body {
  padding: 12px 16px;
  color: var(--lh-text-primary, #1D2129);
}
.custom-handle {
  padding: 8px 16px;
  font-size: 13px;
  color: var(--lh-text-secondary, #4E5969);
}
</style>
