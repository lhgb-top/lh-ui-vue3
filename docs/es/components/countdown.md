# Cuenta regresiva

Cuenta regresiva en tiempo real: impulsada por la diferencia con el reloj del sistema (sin
desviaciones al cambiar de pestaña en segundo plano), admite dos modos: visualización controlada
directamente y cuenta automática no controlada, con los tokens de formato `DD / HH / mm / ss / S`.

## Uso básico

<DemoBlock title="Uso básico">
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const time = ref(2 * 3600 * 1000)
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="time" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

## Visualización controlada

Al pasar `v-model`, el componente no se autoimpulsa: el avance lo gestiona el exterior (adecuado
para combinarse con tu propia fuente de reloj).

<DemoBlock title="Visualización controlada">
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown, LhButton } from '@lh-ui/vue3'

const controlled = ref(65_000)
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

```vue options
<script>
import { LhCountdown, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhCountdown, LhButton },
  data() {
    return { controlled: 65_000 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

## Formato con días + milisegundos y retrollamada de finalización

<DemoBlock title="DD de días + tramo de milisegundos">
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCountdown } from '@lh-ui/vue3'
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

## Countdown API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| v-model / modelValue | Milisegundos restantes (visualización controlada: el componente no se autoimpulsa) | `number` | — |
| time | Duración total no controlada en ms (tras el montaje, autoStart inicia la cuenta) | `number` | — |
| format | Cadena de formato (tokens `DD/HH/mm/ss/S`; si no hay DD, HH carga el total de horas) | `string` | `'HH:mm:ss'` |
| autoStart | Comienza automáticamente tras el montaje en modo no controlado | `boolean` | `true` |
| millisecond | Refresco fotograma a fotograma (recomendado cuando se muestra el tramo de milisegundos) | `boolean` | `false` |
| disabled | Deshabilitado (se atenúa y se detiene la cuenta) | `boolean` | `false` |
| ariaLabel | Nombre de accesibilidad (si no se pasa, se toma el texto con formato) | `string` | — |
| sx | Props de disposición rápida | `LhSxProps` | — |

### Events

| Evento | Descripción | Tipo |
| --- | --- | --- |
| update:modelValue | Cambio del valor controlado | `(value: number)` |
| change | Cambio de los milisegundos restantes (retrollamada de cada paso en modo no controlado) | `(value: number)` |
| finish | La cuenta regresiva llega a cero | `()` |

### Métodos (ref)

| Método | Descripción |
| --- | --- |
| start() | Iniciar / reanudar (continúa desde el punto de pausa) |
| pause() | Pausar (recuerda el resto) |
| reset() | Vuelve a la duración total time (con autoStart, se reinicia de inmediato) |

### Accesibilidad

- El elemento raíz lleva `role="timer"`; el nombre accesible procede de `ariaLabel` o del texto con formato

<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const controlled = ref(60 * 1000)
</script>

<style scoped>
</style>
