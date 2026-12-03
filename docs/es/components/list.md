# Lista

Lista con carga al llegar al fondo: la detección de toque de fondo y la máquina de estados
(idle → loading → finished / error) consumen íntegramente `@lh-ui/share/core/list`; el contenedor de
desplazamiento se detecta de forma automática (el ancestro desplazable más cercano; si no lo hay, la
window), con verificación fotograma a fotograma mediante limitación por rAF. El indicador de carga
reutiliza el componente spinner.

## Uso básico

<DemoBlock title="Uso básico (carga al llegar al fondo + no hay más)">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">Pedido {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">Cargados {{ items.length }} elementos; al llegar al fondo se dispara load (8 elementos por página, 20 en total)</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) {
      items.value.push(items.value.length + 1)
    }
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">Pedido {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { items: [], loading: false, finished: false, error: false }
  },
  methods: {
    onLoad() {
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">Pedido {{ item }}</div>
  </LhList>
</div>
</template>
```

## Error y estado vacío

<DemoBlock title="Error de carga (pulsar para reintentar) y texto de estado vacío">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="No hay pedidos" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">Pedido {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">La primera vez que se llega al fondo se simula un error (pulsa «Pulsar para reintentar» para recuperarlo); cuando los datos están vacíos se muestra emptyText</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)
const attempts = ref(0)

function onFailLoad() {
  attempts.value += 1
  if (attempts.value === 1) {
    failError.value = true
    return
  }
  failFinished.value = true
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="No hay pedidos" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">Pedido {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { failItems: [], failError: false, failFinished: false, attempts: 0 }
  },
  methods: {
    onFailLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.failError = true
        return
      }
      this.failFinished = true
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="No hay pedidos" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">Pedido {{ item }}</div>
  </LhList>
</div>
</template>
```

## List API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| loading | Cargando (se pone a true antes de tirar de los datos y a false al terminar) | `boolean` | `false` |
| finished | No hay más (en el fondo se renderiza el texto del paquete de idioma o el slot finished) | `boolean` | `false` |
| error | Error de carga (en el fondo se renderiza la entrada de reintentar) | `boolean` | `false` |
| offset | Anticipación del toque de fondo en px | `number` | `100` |
| immediateCheck | Tras el montaje, ejecuta una vez la comprobación de toque de fondo | `boolean` | `true` |
| emptyText | Texto del estado vacío (se renderiza cuando está finished y no hay contenido) | `string` | — |
| ariaLabel | Nombre de accesibilidad | `string` | — |
| sx | Props de disposición rápida | `LhSxProps` | — |

### Events

| Evento | Descripción | Tipo |
| --- | --- | --- |
| load | Toque de fondo (quien lo utiliza cambia loading / finished después de tirar de los datos) | `[]` |
| update:error | Escritura de retorno de la pulsación de reintentar (error controlado se pone a false) | `(value: boolean)` |

### Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la lista |
| loading | Indicador de carga (por defecto, spinner) |
| finished | Texto de «no hay más» (por defecto, del paquete de idioma `list.finished`) |
| error | Área de error (por defecto, entrada de reintentar «error de carga, pulsa para reintentar») |
| empty | Estado vacío (por defecto, renderiza emptyText) |

### Accesibilidad

- El elemento raíz refleja la carga con `aria-busy`; el nombre accesible procede de `ariaLabel`

<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) items.value.push(items.value.length + 1)
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)

function onFailLoad() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    if (!failError.value && !failFinished.value) {
      // La primera vez se simula un error; tras reintentar se tiran datos vacíos para terminar
      failError.value = true
    } else if (!failFinished.value) {
      failError.value = false
      failFinished.value = true
    }
  }, 500)
}
</script>

<style scoped>
.list-demo-scroll {
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.list-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
