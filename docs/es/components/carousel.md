# Carrusel

Carrusel horizontal: arrastre táctil (doble umbral de desplazamiento / velocidad), reproducción
automática (en pausa durante el hover y el arrastre), dos modos de bucle con retorno y de
limitación en los bordes, indicador de puntos (bottom en flujo del documento / overlay superpuesto)
y flechas de escritorio. Toda la matemática de paginación consume `@lh-ui/share/core/carousel`.

## Uso básico

<DemoBlock title="Uso básico (reproducción automática + loop)">
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Tinta</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Pintura</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Pincel fino</div>
  </LhCarousel>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCarousel } from '@lh-ui/vue3'
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>Tinta</div>
    <div>Pintura</div>
    <div>Pincel fino</div>
  </LhCarousel>
</div>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>Tinta</div>
    <div>Pintura</div>
    <div>Pincel fino</div>
  </LhCarousel>
</div>
</template>
```

## No cíclico + flechas de escritorio + controlado

<DemoBlock title="No cíclico (se detiene en los bordes) + flechas + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Página uno</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Página dos</div>
  </LhCarousel>
</div>
<p class="demo-note">Página actual: {{ page }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>Página uno</div>
    <div>Página dos</div>
  </LhCarousel>
</div>
<p>Página actual: {{ page }}</p>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
  data() {
    return { page: 0 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>Página uno</div>
    <div>Página dos</div>
  </LhCarousel>
</div>
<p>Página actual: {{ page }}</p>
</template>
```

## Carousel API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| v-model / modelValue | Número de página actual (controlado; si no se pasa, funciona de forma no controlada) | `number` | — |
| autoplay | Intervalo de reproducción automática en ms (0 / no pasarlo = sin reproducción automática) | `number` | `0` |
| loop | Bucle con retorno | `boolean` | `true` |
| indicator | Forma del indicador | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | Posición del indicador | `"bottom" \| "overlay"` | `'bottom'` |
| height | Altura en px | `number` | `200` |
| showArrow | Mostrar flechas izquierda/derecha (escritorio) | `boolean` | `false` |
| disabled | Deshabilitado | `boolean` | `false` |
| ariaLabel | Nombre de accesibilidad (si no se pasa, se anuncia el número de página) | `string` | — |
| sx | Props de disposición rápida | `LhSxProps` | — |

### Events

| Evento | Descripción | Tipo |
| --- | --- | --- |
| update:modelValue | Escritura de retorno del número de página controlado | `(value: number)` |
| change | Cambio de página | `(value: number)` |

### Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de las páginas del carrusel (cada nodo hijo directo es una página) |
| item | Slot con nombre paginado `{ index }` (alternativo a default) |

### Métodos (ref)

| Método | Descripción |
| --- | --- |
| prev() / next() | Página anterior / siguiente |
| goTo(index) | Salta a la página indicada |

### Accesibilidad

- El elemento raíz lleva `role="region"` + `aria-roledescription="carousel"`; el nombre accesible
  procede de `ariaLabel` o del texto de anuncio del número de página; las teclas de dirección ←/→
  pasan de página; las páginas no activas llevan `aria-hidden`

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
