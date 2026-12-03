# Tabbar

Navegación inferior de nivel aplicación: índice del ítem activo (controlado
con `modelValue` con respaldo del estado interno), icono / icono activo y
placas (desbordamiento numérico `99+` o punto). El enrutamiento no se integra
adrede (se emiten `select` + `update:modelValue` y la app cablea la
navegación).

El cálculo del estado activo (clamp fuera de rango), el formateo de placas,
los nombres de clase y las etiquetas aria provienen de las funciones puras de
`@lh-ui/share/core/tabbar`.

## Uso básico

`items` contiene las entradas (`text` es obligatorio; `icon` / `activeIcon`
son opcionales). La demo usa `:fixed="false"` para mostrarse en línea; en una
app real `fixed` la ancla al fondo del viewport:

<DemoBlock title="Uso básico">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'Inicio', icon: 'home' },
  { text: 'Explorar', icon: 'search' },
  { text: 'Mío', icon: 'user' },
]
</script>

<template>
  <!-- Uso básico -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'Inicio', icon: 'home' },
        { text: 'Explorar', icon: 'search' },
        { text: 'Mío', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- Uso básico -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

Al cambiar, el componente emite `update:modelValue` (el nuevo índice) y
`select` (el índice del ítem activo, coherente con el contrato de las
cinco plataformas); vincular `v-model` lo hace
controlado, de lo contrario se usa el estado interno:

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## Placas e ítems deshabilitados

`badge` es un número (`>99` muestra `99+`) o `true` (punto); `dot` es un
punto de aviso que pierde frente a `badge` cuando ambos están presentes;
`disabled` pone el ítem en gris y bloquea el clic:

<DemoBlock title="Placas e ítems deshabilitados">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'Mensajes', icon: 'message', badge: 5 },
  { text: 'Tareas', icon: 'task', badge: 120 },
  { text: 'Novedades', icon: 'star', dot: true },
  { text: 'Mío', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- Placas e ítems deshabilitados -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'Mensajes', icon: 'message', badge: 5 },
        { text: 'Tareas', icon: 'task', badge: 120 },
        { text: 'Novedades', icon: 'star', dot: true },
        { text: 'Mío', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- Placas e ítems deshabilitados -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## Fija abajo y área segura

`fixed` (por defecto `true`) la ancla al fondo del viewport (z-index 1050,
por encima de navbar y por debajo de la pila de overlays); `placeholder`
(por defecto `true`) renderiza un espaciador de igual altura para que el
contenido no colapse; `safeAreaInsetBottom` (por defecto `true`) añade el
área segura en pantallas con notch:

```vue
<LhTabbar :items="items" v-model="active" />
<!-- Equivalente a los valores por defecto: fixed + placeholder + safe-area-inset-bottom activos -->
```

## API

### Tabbar Props

| Propiedad | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| modelValue | Índice del ítem activo (controlado; respaldo interno si se omite) | `number` | — |
| items | Entradas de las pestañas | `LhTabbarItem[]` | `() => []` |
| fixed | Fija abajo | `boolean` | `true` |
| placeholder | Espaciador cuando está fija | `boolean` | `true` |
| safeAreaInsetBottom | Área segura inferior | `boolean` | `true` |
| label | Nombre accesible (por defecto "lh-tabbar") | `string` | — |
| sx | props de layout rápido sx | `LhSxProps` | — |

### Tabbar Items

| Propiedad | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| text | Etiqueta de la pestaña | `string` | — |
| icon | Nombre del icono | `string` | — |
| activeIcon | Icono del estado activo (si se omite usa icon) | `string` | — |
| dot | Punto de aviso (excluyente con badge: badge gana) | `boolean` | `false` |
| badge | Placa numérica (>99 muestra 99+; true dibuja un punto) | `number \| true` | — |
| disabled | Deshabilita el ítem | `boolean` | `false` |

### Tabbar Events

| Evento | Descripción | Callback |
| --- | --- | --- |
| update:modelValue | Cambio del índice activo | `(index: number)` |
| select | Se emite al clic en un ítem no deshabilitado | `(index: number)` |

### Accesibilidad

- Cada ítem es un `<button>` real; `aria-label` por defecto es "{text}, ítem {n}", con "actual" delante del activo
- El ítem activo lleva `aria-current="true"`; los deshabilitados llevan el atributo `disabled`
- Un `modelValue` fuera de rango se ajusta a un índice válido (clampTabbarIndex de core)

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: 'Inicio', icon: 'home' },
  { text: 'Explorar', icon: 'search' },
  { text: 'Mío', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: 'Mensajes', icon: 'message', badge: 5 },
  { text: 'Tareas', icon: 'task', badge: 120 },
  { text: 'Novedades', icon: 'star', dot: true },
  { text: 'Mío', icon: 'user', disabled: true },
]
</script>
