# Actualizar al deslizar

Actualización al deslizar hacia abajo: máquina de estados de los gestos pulling → loosing →
loading → success; la conversión del desplazamiento con amortiguación (`dampenPull`) y la decisión
de si se puede tirar (`canPull`) consumen íntegramente la lógica pura de
`@lh-ui/share/core/pull-refresh`. Las tres plataformas web implementan los gestos touch a mano;
uniapp/wxapp utilizan la correspondencia de eventos del refresher del scroll-view; alipay utiliza
el `onPullDownRefresh` a nivel de página (uso registrado a nivel de página).

## Uso básico

<DemoBlock title="Actualizar al deslizar (se dispara al soltar + aviso de éxito)">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">Elemento {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }} elementos · actualizado {{ times }} veces</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false // tras tirar de los datos se pone a false; tras el aviso de éxito, vuelve a su posición
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">Elemento {{ item }}</div>
  </LhPullRefresh>
</template>
```

## Encabezado personalizado

El slot con nombre `head` reemplaza el aviso de texto por defecto (parámetro de alcance `{ state }`):

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">Cargando…</span>
    <span v-else>{{ state === 'loosing' ? 'Suelta para actualizar' : 'Desliza hacia abajo para actualizar' }}</span>
  </template>
  <div>Contenido</div>
</LhPullRefresh>
```

## Deshabilitado

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| modelValue | Actualizando (controlado, v-model; quien lo utiliza lo pone a false tras tirar de los datos) | `boolean` | `false` |
| headHeight | Altura del encabezado / umbral de disparo en px | `number` | `50` |
| pullingText | Aviso durante el deslizamiento (si no se pasa, se usa el paquete de idioma pullRefresh.pulling) | `string` | — |
| loosingText | Aviso al soltar (si no se pasa, se usa el paquete de idioma pullRefresh.loosing) | `string` | — |
| loadingText | Aviso durante la actualización (si no se pasa, se usa el paquete de idioma pullRefresh.loading) | `string` | — |
| successText | Aviso de éxito (si no se pasa, se usa el paquete de idioma pullRefresh.success) | `string` | — |
| disabled | Deshabilita el deslizamiento | `boolean` | `false` |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

## Events

| Evento | Descripción | Carga útil |
| --- | --- | --- |
| update:modelValue | Cambio del estado de actualización (escritura de retorno al iniciar/terminar la actualización, ruta v-model) | `value: boolean` |
| refresh | Soltar tras superar el umbral de deslizamiento en la parte superior: quien lo utiliza pone modelValue=false después de tirar de los datos | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la página |
| head | Encabezado personalizado (parámetro de alcance `{ state }`) |

## Accesibilidad

El elemento raíz refleja la actualización con `aria-busy`.

## Diferencias entre plataformas

- Las tres plataformas web: gestos touch (el ancestro desplazable más cercano se detecta de forma
  automática; cuando scrollTop no es 0, se cede el paso al desplazamiento); en escritorio no se
  implementa el arrastre con el ratón; para un disparo imperativo, pon directamente `modelValue=true`
- uniapp / wxapp: correspondencia con los eventos `refresher-enabled` / `refresher-triggered` del
  scroll-view (sin gestos escritos a mano)
- alipay: no tiene el refresher del scroll-view; se usa `onPullDownRefresh` a nivel de página (uso
  registrado a nivel de página)

<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref<number[]>([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false
  }, 800)
}
</script>

<style scoped>
.pull-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.pull-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
