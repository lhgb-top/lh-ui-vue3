# Navbar

Barra de navegación superior de nivel aplicación: título central con áreas
de acción izquierda / derecha (texto y / o icono). `fixed` la fija arriba y
el placeholder evita el colapso del contenido. Las decisiones de renderizado
(si cada lado se muestra, nombres de clase, etiquetas aria) provienen de las
funciones puras de `@lh-ui/share/core/navbar`; la etiqueta del botón
izquierdo para lectores de pantalla usa la palabra localizada de "volver".

Frontera con `Menu`: `Menu` es un menú de navegación dentro de la página
(multinivel / vertical); `Navbar` es la barra superior estilo app móvil
(volver + título + acción).

## Uso básico

`title` es el título central (los lados usan `flex: 1` para centrarlo; el
texto largo se elide). `leftText` / `rightText` controlan los botones
laterales y los clics emiten `left-click` / `right-click`:

<DemoBlock title="Uso básico">
  <LhNavbar title="Detalle del pedido" left-text="Volver" right-text="Más" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Uso básico -->
  <LhNavbar title="Detalle del pedido" left-text="Volver" right-text="Más" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Uso básico -->
  <LhNavbar title="Detalle del pedido" left-text="Volver" right-text="Más" />
</template>
```

## Botones con icono

`leftIcon` / `rightIcon` reciben un nombre de `lh-icon` y pueden combinarse
con texto (la separación del botón la da `--lh-spacing-xs` de la hoja de
estilos). Sin texto, la etiqueta del botón izquierdo para lectores de
pantalla vuelve a la palabra localizada de "volver":

<DemoBlock title="Botones con icono">
  <LhNavbar title="Mensajes" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Botones con icono -->
  <LhNavbar title="Mensajes" left-icon="arrow-left" right-icon="more" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Botones con icono -->
  <LhNavbar title="Mensajes" left-icon="arrow-left" right-icon="more" />
</template>
```

## Sin borde y slots

`bordered` por defecto es `true` (el separador inferior usa los tokens de
diseño); `false` lo elimina. Los slots `title` / `left` / `right` sobrescriben
las props:

<DemoBlock title="Sin borde y slots">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">Izquierda propia</span>
    </template>
    <template #title>Título propio</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Sin borde y slots -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>Izquierda propia</span>
    </template>
    <template #title>Título propio</template>
  </LhNavbar>
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Sin borde y slots -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>Izquierda propia</span>
    </template>
    <template #title>Título propio</template>
  </LhNavbar>
</template>
```

## Fija arriba

`fixed` la ancla a la parte superior del viewport (z-index 1000, por debajo
de la pila de overlays); `placeholder` sigue por defecto a `fixed` y renderiza
un espaciador de igual altura para que el contenido no colapse:

```vue
<LhNavbar title="Navbar fija" fixed />
<!-- Forma explícita equivalente: fixed + placeholder -->
<LhNavbar title="Navbar fija" fixed :placeholder="true" />
```

## API

### Navbar Props

| Propiedad | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| title | Título central | `string` | — |
| leftText | Texto del botón izquierdo (puede combinarse con leftIcon) | `string` | — |
| leftIcon | Nombre del icono izquierdo | `string` | — |
| rightText | Texto del botón derecho (puede combinarse con rightIcon) | `string` | — |
| rightIcon | Nombre del icono derecho | `string` | — |
| bordered | Separador inferior | `boolean` | `true` |
| fixed | Fija arriba | `boolean` | `false` |
| placeholder | Espaciador cuando está fija (por defecto sigue a fixed) | `boolean` | — |
| label | Nombre accesible (por defecto "lh-navbar") | `string` | — |
| sx | props de layout rápido sx | `LhSxProps` | — |

### Navbar Events

| Evento | Descripción | Callback |
| --- | --- | --- |
| left-click | Clic en el botón izquierdo (semántica de volver) | `(event: MouseEvent)` |
| right-click | Clic en el botón derecho (semántica de acción) | `(event: MouseEvent)` |

### Navbar Slots

| Slot | Descripción |
| --- | --- |
| title | Título central (sobrescribe la prop title) |
| left | Contenido del botón izquierdo (si existe renderiza el área izquierda; sobrescribe leftText/leftIcon) |
| right | Contenido del botón derecho (si existe renderiza el área derecha; sobrescribe rightText/rightIcon) |

### Accesibilidad

- La raíz es un `<nav>` semántico; `aria-label` usa una etiqueta fija por defecto, sobrescribible con `label`
- Los botones laterales son `<button>` reales; el izquierdo lee `leftText` o la palabra localizada de "volver"
- La altura sigue el token nativo de navbar (44px) con contorno `focus-visible`

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
