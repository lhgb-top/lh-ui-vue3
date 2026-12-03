# ActionSheet

Menú de acciones inferior móvil: una lista de `items` (las entradas
adyacentes que comparten `group` se agrupan, las deshabilitadas se muestran en
gris, `color: 'danger'` marca una acción destructiva), un título de cabecera
opcional y un botón de cancelar. La visibilidad es un `modelValue` controlado
(el mismo contrato que Dialog); la máscara y la pila de overlays reutilizan el
sistema de overlays del repositorio (Escape cierra solo la capa superior,
bloqueo de scroll, trampa de foco).

El agrupado, la semántica de deshabilitado, las decisiones de cierre por
máscara y los nombres de clase provienen de las funciones puras de
`@lh-ui/share/core/action-sheet`; cuando no se pasa `cancelText` la etiqueta
del botón de cancelar se toma del paquete de idiomas.

## Uso básico

`items` contiene las acciones (`name` es obligatorio, `subname` es una línea
secundaria). Al clic en una acción habilitada se emite `select` (la referencia
del ítem más el índice global) y se cierra:

<DemoBlock title="Uso básico">
  <LhButton @click="visible1 = true">Abrir ActionSheet</LhButton>
  <LhActionSheet v-model="visible1" title="Elegir una acción" :items="baseItems" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible = ref(false)
const items = [
  { name: 'Tomar una foto', subname: 'Desde la cámara' },
  { name: 'Elegir del álbum' },
]
</script>

<template>
  <!-- Uso básico -->
  <LhButton @click="visible = true">Abrir ActionSheet</LhButton>
  <LhActionSheet v-model="visible" title="Elegir una acción" :items="items" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'Tomar una foto', subname: 'Desde la cámara' },
        { name: 'Elegir del álbum' },
      ],
    }
  },
}
</script>

<template>
  <!-- Uso básico -->
  <LhButton @click="visible = true">Abrir ActionSheet</LhButton>
  <LhActionSheet v-model="visible" title="Elegir una acción" :items="items" />
</template>
```

## Grupos, deshabilitado y peligro

Las entradas adyacentes que comparten `group` se separan con un divisor
gris; `disabled` pone el ítem en gris y bloquea el clic; `color: 'danger'`
usa el token de peligro mientras que cualquier otro color se aplica en línea:

<DemoBlock title="Grupos y acción peligrosa">
  <LhButton @click="visible2 = true">Borrar foto</LhButton>
  <LhActionSheet
    v-model="visible2"
    :items="groupItems"
    cancel-text="Cancelar"
    @select="onSelect"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'
import type { LhActionSheetItem } from '@lh-ui/vue3'

const visible = ref(false)
const items: LhActionSheetItem[] = [
  { name: 'Usar como fondo' },
  { name: 'Editar marcas', group: 'edit' },
  { name: 'Rotar y recortar', group: 'edit' },
  { name: 'Borrar', color: 'danger' },
]

function onSelect(item: LhActionSheetItem, index: number) {
  console.log(item.name, index)
}
</script>

<template>
  <!-- Grupos y acción peligrosa -->
  <LhButton @click="visible = true">Borrar foto</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="Cancelar" @select="onSelect" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'Usar como fondo' },
        { name: 'Editar marcas', group: 'edit' },
        { name: 'Rotar y recortar', group: 'edit' },
        { name: 'Borrar', color: 'danger' },
      ],
    }
  },
  methods: {
    onSelect(item, index) {
      console.log(item.name, index)
    },
  },
}
</script>

<template>
  <!-- Grupos y acción peligrosa -->
  <LhButton @click="visible = true">Borrar foto</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="Cancelar" @select="onSelect" />
</template>
```

## Comportamiento de cierre

El clic en la máscara (`closeOnClickMask`, por defecto `true`) y la tecla
Escape (cuando esta hoja es la capa superior) cierran la hoja y emiten
`update:modelValue`; el botón de cancelar emite `cancel` (pasa una cadena
vacía para ocultarlo):

```vue
<!-- No cerrar al clicar la máscara (ítems / cancelar / Escape siguen funcionando) -->
<LhActionSheet v-model="visible" :items="items" :close-on-click-mask="false" />

<!-- Ocultar el botón de cancelar -->
<LhActionSheet v-model="visible" :items="items" cancel-text="" />
```

## API

### ActionSheet Props

| Propiedad | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| modelValue | Visibilidad (controlado) | `boolean` | `false` |
| items | Entradas de acción | `LhActionSheetItem[]` | `() => []` |
| title | Título de cabecera | `string` | — |
| cancelText | Etiqueta del botón de cancelar (cadena vacía lo oculta; por defecto la palabra del idioma para "cancelar") | `string` | — |
| closeOnClickMask | Cerrar al clic en la máscara | `boolean` | `true` |
| safeAreaInsetBottom | Área segura inferior | `boolean` | `true` |
| sx | props de layout rápido sx (aplicadas al panel) | `LhSxProps` | — |

### ActionSheet Items

| Propiedad | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| name | Nombre de la acción | `string` | — |
| subname | Descripción secundaria (línea gris) | `string` | — |
| disabled | Deshabilita la entrada (en gris, no clicable) | `boolean` | `false` |
| color | Color del texto (`'danger'` usa el token de peligro; otros valores se aplican en línea) | `string` | — |
| group | Clave de grupo (las entradas adyacentes con la misma clave se agrupan; sin clave van al grupo por defecto) | `string` | — |

### ActionSheet Events

| Evento | Descripción | Callback |
| --- | --- | --- |
| update:modelValue | Cambio de visibilidad | `(value: boolean)` |
| select | Se emite al clic en un ítem habilitado (la hoja se cierra después) | `(item: LhActionSheetItem, index: number)` |
| cancel | Se emite al clic en el botón de cancelar (la hoja se cierra después) | — |

### Accesibilidad

- La raíz del panel lleva `role="dialog"` y `aria-modal="true"`; `aria-label` proviene de `title` o de una etiqueta fija
- Al abrir, el foco queda atrapado dentro del panel y se restaura al cerrar (la misma implementación que Dialog / Drawer)
- Cada ítem es un `<button>` real; las entradas deshabilitadas llevan el atributo `disabled`

<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible1 = ref(false)
const baseItems = [
  { name: 'Tomar una foto', subname: 'Desde la cámara' },
  { name: 'Elegir del álbum' },
]
const visible2 = ref(false)
const groupItems = [
  { name: 'Usar como fondo' },
  { name: 'Editar marcas', group: 'edit' },
  { name: 'Rotar y recortar', group: 'edit' },
  { name: 'Borrar', color: 'danger' },
]

function onSelect(item: { name: string }, index: number) {
  console.log(item.name, index)
}
</script>
