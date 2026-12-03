# NoticeBar

Barra de avisos tipo marquesina. Toda la geometría del scroll (división de
líneas, detección de desbordamiento, duración a partir de la velocidad,
duplicación para el bucle continuo) proviene de las funciones puras de
`@lh-ui/share/core/notice-bar`; la capa de renderizado web prefiere una
animación CSS (`@keyframes` que traslada -50% para un bucle continuo) y
recurre automáticamente a un bucle por rAF cuando la animación CSS no está
disponible.

## Uso básico

`text` es el anuncio (la barra solo se desplaza cuando el contenido
desborda; de lo contrario permanece estática a la izquierda).
`mode="none"` la fuerza a estar quieta:

<DemoBlock title="Uso básico">
  <LhNoticeBar text="Durante las vacaciones del Año Nuevo Lunar (28 de enero - 4 de febrero), el servicio al cliente atiende de 9:00 a 18:00 y los envíos se reanudan el primer día laborable posterior." />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Uso básico -->
  <LhNoticeBar text="Durante las vacaciones, el servicio al cliente atiende de 9:00 a 18:00 y los envíos se reanudan después." />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- Uso básico -->
  <LhNoticeBar text="Durante las vacaciones, el servicio al cliente atiende de 9:00 a 18:00 y los envíos se reanudan después." />
</template>
```

## Varias líneas y velocidad

Cuando el texto usa `\n` como separador, las líneas se reproducen una a una:
cada bucle completado emite `replay` y pasa a la línea siguiente (las líneas
vacías se filtran). `speed` es la velocidad de scroll en px/s (por defecto
60) y `delay` el retardo de la primera reproducción en ms (por defecto
1000):

<DemoBlock title="Varias líneas y velocidad">
  <LhNoticeBar
    text="Primero: 20% de descuento en todo el Día del Socio\nSegundo: 30 de descuento en tu primer pedido\nTercero: puntos extra al pedir en la app"
    :speed="80"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Varias líneas y velocidad -->
  <LhNoticeBar
    text="Primero: 20% de descuento en todo el Día del Socio\nSegundo: 30 de descuento en tu primer pedido\nTercero: puntos extra al pedir en la app"
    :speed="80"
  />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- Varias líneas y velocidad -->
  <LhNoticeBar
    text="Primero: 20% de descuento en todo el Día del Socio\nSegundo: 30 de descuento en tu primer pedido\nTercero: puntos extra al pedir en la app"
    :speed="80"
  />
</template>
```

## Icono y cierre

`leftIcon` recibe un nombre de `lh-icon` (el icono de aviso); `closeable`
renderiza un botón de cierre a la derecha que emite `close` y desmonta la
barra (vuelve a mostrarse cuando cambia el texto):

<DemoBlock title="Icono y cierre">
  <LhNoticeBar text="Este sitio ha completado su registro ICP; consulta el pie de página." left-icon="notification" closeable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Icono y cierre -->
  <LhNoticeBar text="Este sitio ha completado su registro ICP; consulta el pie de página." left-icon="notification" closeable />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- Icono y cierre -->
  <LhNoticeBar text="Este sitio ha completado su registro ICP; consulta el pie de página." left-icon="notification" closeable />
</template>
```

## API

### NoticeBar Props

| Propiedad | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| text | Texto del anuncio (`\n` separa varias líneas que se reproducen una a una) | `string` | — |
| mode | Modo de reproducción (`roll` marquesina / `none` estática) | `'roll' \| 'none'` | `'roll'` |
| speed | Velocidad de scroll (px/s) | `number` | `60` |
| delay | Retardo de la primera reproducción (ms) | `number` | `1000` |
| closeable | Botón de cierre a la derecha | `boolean` | `false` |
| leftIcon | Nombre del icono de aviso izquierdo | `string` | — |
| label | Nombre accesible (por defecto "lh-notice-bar") | `string` | — |
| sx | props de layout rápido sx | `LhSxProps` | — |

### NoticeBar Events

| Evento | Descripción | Callback |
| --- | --- | --- |
| close | Clic en el botón de cierre (la barra se oculta) | — |
| replay | Se emite tras cada bucle completado; con varias líneas se pasa a la siguiente | — |

### Accesibilidad

- El `aria-label` de la raíz usa una etiqueta fija por defecto, sobrescribible con `label`; el propio texto del anuncio es lo que leen los lectores de pantalla
- El botón de cierre es un `<button>` real cuya `aria-label` es la palabra del idioma para "cerrar"
- Cuando el contenido no desborda no hay scroll, evitando animaciones sin sentido

<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>
