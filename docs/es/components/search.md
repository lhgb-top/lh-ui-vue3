# Búsqueda

Cuadro de búsqueda: una envoltura con semántica de búsqueda sobre el input (forma + tecla de
búsqueda + cancelar). El disparo con antirrebote (múltiples entradas dentro de la ventana se
combinan en un único `update:modelValue`), la decisión de la tecla de búsqueda (Enter /
confirm-type en los mini-programas) y el nombre de clase y la visibilidad del botón de borrado
consumen íntegramente la lógica pura de `@lh-ui/share/core/search`; el botón de borrado reutiliza el
criterio visual `__clear` del input.

## Uso básico

<DemoBlock title="Uso básico (escritura de retorno con antirrebote + envío con Enter)">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value" placeholder="Introduce una palabra clave" :aria-label="'Buscar productos'" @search="onSearch" @clear="onClear">
    </LhSearch>
  </div>
  <p class="demo-note">Valor actual: {{ value }}, enviado {{ times }} veces ({{ last || 'aún no enviado' }})</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const times = ref(0)
const last = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `Se ha enviado «${v}»`
}
function onClear() {
  last.value = 'Borrado'
}
</script>

<template>
  <LhSearch v-model="value" placeholder="Introduce una palabra clave" @search="onSearch" @clear="onClear" />
</template>
```

## Forma y botón de cancelación

`shape="square"` usa esquinas cuadradas; `cancelText` solo renderiza el botón de cancelación si se
pasa una cadena no vacía (al pulsarlo se dispara el evento `cancel`, que la lógica de negocio suele
combinar con la pérdida de foco para ocultar el teclado).

<DemoBlock title="Esquinas cuadradas + botón de cancelación">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value2" shape="square" cancel-text="Cancelar" @cancel="onCancel">
    </LhSearch>
  </div>
  <p class="demo-note">{{ cancelTip }}</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value2 = ref('Labial')
const cancelTip = ref('')
function onCancel() {
  cancelTip.value = 'Se ha pulsado cancelar'
}
</script>
```

## Deshabilitado y solo lectura

El estado deshabilitado no admite foco ni interacción; el de solo lectura admite foco, pero no
permite escribir (en ninguna de las dos formas se muestra el botón de borrado).

```vue
<LhSearch model-value="Término fijo" disabled />
<LhSearch model-value="Término de solo lectura" readonly />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| modelValue | Palabra de búsqueda (controlado, v-model) | `string` | `''` |
| placeholder | Texto del marcador de posición | `string` | `''` |
| shape | Forma | `"round" \| "square"` | `'round'` |
| clearable | Muestra el botón de borrado cuando hay un valor | `boolean` | `true` |
| disabled | Deshabilitado | `boolean` | `false` |
| readonly | Solo lectura (admite foco, pero no permite escribir) | `boolean` | `false` |
| maxLength | Longitud máxima de la entrada | `number` | — |
| cancelText | Texto del botón de cancelación (si no se pasa / cadena vacía = no se renderiza) | `string` | — |
| ariaLabel | Nombre de accesibilidad (si no se pasa, se usan como respaldo placeholder / valor) | `string` | — |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

## Events

| Evento | Descripción | Carga útil |
| --- | --- | --- |
| update:modelValue | Cambio de la palabra de búsqueda (retrollamada tras la combinación del antirrebote; ruta de escritura de retorno de v-model) | `value: string` |
| search | Envío de la búsqueda (tecla Enter / tecla de búsqueda de los mini-programas) | `value: string` |
| cancel | Pulsación del botón de cancelación | — |
| clear | Pulsación del botón de borrado (tras borrar, se escribe de vuelta la cadena vacía) | — |
| focus | Foco | — |
| blur | Pérdida de foco (antes de perderlo, se vacían los valores pendientes del antirrebote) | — |

## Slots

| Slot | Descripción |
| --- | --- |
| prefix | Área del prefijo (por defecto, el icono de búsqueda ⌕) |

## Accesibilidad

Si no se pasa `aria-label` al nodo raíz, se usa como respaldo la cascada `ariaLabel > placeholder >
valor`; el botón de borrado lleva su propio `aria-label="Borrar"`; el elemento de entrada en sí no
declara el nombre de forma duplicada.

## Diferencias entre plataformas

- Las tres plataformas web: envío con Enter + escritura de retorno con antirrebote; uniapp / wxapp
  / alipay utilizan el `confirm-type="search"` + `bindconfirm` del input nativo, que se corresponde
  con el evento `search`
- En los tres mini-programas, el botón de borrado tampoco se muestra en los estados de solo lectura
  / deshabilitado (derivación coherente mediante funciones puras)

<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const value2 = ref('Labial')
const times = ref(0)
const last = ref('')
const cancelTip = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `Se ha enviado «${v}»`
}
function onClear() {
  last.value = 'Borrado'
}
function onCancel() {
  cancelTip.value = 'Se ha pulsado cancelar'
}
</script>

