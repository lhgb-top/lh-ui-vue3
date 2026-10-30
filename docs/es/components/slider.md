# Deslizador

`LhSlider` es un componente deslizador que crea un control de entrada de intervalo: el usuario arrastra para elegir un valor entre min y max.

## Uso básico

<DemoBlock title="Uso básico">
  <LhSlider v-model="baseValue" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const baseValue = ref(0)
</script>

<template>
  <LhSlider v-model="baseValue" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { baseValue: 0 }
  },
}
</script>

<template>
  <LhSlider v-model="baseValue" />
</template>
```

## Intervalo personalizado

<DemoBlock title="Intervalo personalizado">
  <LhSlider v-model="rangeValue" :min="10" :max="200" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const rangeValue = ref(50)
</script>

<template>
  <LhSlider v-model="rangeValue" :min="10" :max="200" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { rangeValue: 50 }
  },
}
</script>

<template>
  <LhSlider v-model="rangeValue" :min="10" :max="200" />
</template>
```

## Selección de intervalo

<DemoBlock title="Selección de intervalo">
  <LhSlider v-model="rangeMode" range />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const rangeMode = ref([20, 50])
</script>

<template>
  <LhSlider v-model="rangeMode" range />
</template>
```

```vue options
<script>
export default {
  data() {
    return { rangeMode: [20, 50] }
  },
}
</script>

<template>
  <LhSlider v-model="rangeMode" range />
</template>
```

## Paso

<DemoBlock title="Paso">
  <LhSlider v-model="stepValue" :step="10" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const stepValue = ref(0)
</script>

<template>
  <LhSlider v-model="stepValue" :step="10" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { stepValue: 0 }
  },
}
</script>

<template>
  <LhSlider v-model="stepValue" :step="10" />
</template>
```

## Marcas

<DemoBlock title="Marcas">
  <LhSlider v-model="marksValue" :marks="customMarks" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const marksValue = ref(0)
const customMarks = {
  0: '0°C',
  25: '25°C',
  50: '50°C',
  75: '75°C',
  100: '100°C',
}
</script>

<template>
  <LhSlider v-model="marksValue" :marks="customMarks" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      marksValue: 0,
      customMarks: {
        0: '0°C',
        25: '25°C',
        50: '50°C',
        75: '75°C',
        100: '100°C',
      },
    }
  },
}
</script>

<template>
  <LhSlider v-model="marksValue" :marks="customMarks" />
</template>
```

## Mostrar campo de entrada

<DemoBlock title="Mostrar campo de entrada">
  <LhSlider v-model="inputValue" show-input />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const inputValue = ref(50)
</script>

<template>
  <LhSlider v-model="inputValue" show-input />
</template>
```

```vue options
<script>
export default {
  data() {
    return { inputValue: 50 }
  },
}
</script>

<template>
  <LhSlider v-model="inputValue" show-input />
</template>
```

## Deshabilitado

<DemoBlock title="Deshabilitado">
  <LhSlider v-model="disabledValue" :value="50" disabled />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const disabledValue = ref(50)
</script>

<template>
  <LhSlider v-model="disabledValue" :value="50" disabled />
</template>
```

```vue options
<script>
export default {
  data() {
    return { disabledValue: 50 }
  },
}
</script>

<template>
  <LhSlider v-model="disabledValue" :value="50" disabled />
</template>
```

## Tamaño

<DemoBlock title="Tamaño">
  <LhSlider v-model="smallValue" size="small" />
  <LhSlider v-model="mediumValue" size="medium" />
  <LhSlider v-model="largeValue" size="large" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const smallValue = ref(50)
const mediumValue = ref(50)
const largeValue = ref(50)
</script>

<template>
  <LhSlider v-model="smallValue" size="small" />
  <LhSlider v-model="mediumValue" size="medium" />
  <LhSlider v-model="largeValue" size="large" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      smallValue: 50,
      mediumValue: 50,
      largeValue: 50,
    }
  },
}
</script>

<template>
  <LhSlider v-model="smallValue" size="small" />
  <LhSlider v-model="mediumValue" size="medium" />
  <LhSlider v-model="largeValue" size="large" />
</template>
```

## Tema personalizado

El deslizador puede aplicar un color de tema personalizado.

<DemoBlock title="Tema porcelana azul y blanco">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSlider v-model="themeValue" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'

const value = ref(50)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'

export default {
  data() {
    return {
      value: 50,
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
      },
    }
  },
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

## Internacionalización

<DemoBlock title="Internacionalización">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const value = ref(50)
</script>

<template>
  <!-- Configuración del paquete de idioma -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhSlider } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  data() {
    return {
      locale: 'zh-CN',
      value: 50,
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- Configuración del paquete de idioma -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhSlider v-model="value" />
  </LhConfigProvider>
</template>
```

## Slider API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| ----------- | --------------------- | ------------------------------------------------ | ---------- |
| modelValue | Valor del deslizador | `number \| [number, number]` | `null` |
| min | Valor mínimo | `number` | `0` |
| max | Valor máximo | `number` | `100` |
| step | Valor del paso | `number` | `1` |
| disabled | Si se deshabilita | `boolean` | `false` |
| range | Si se activa la selección de intervalo | `boolean` | `false` |
| showInput | Si se muestra el campo de entrada | `boolean` | `false` |
| size | Tamaño | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| marks | Puntos de marca | `{ [x: number]: string; }` | — |
| sx | Props de maquetación rápida (p. ej. `{ mt: 2, w: '50%' }`), se convierten a estilos en línea aplicados al elemento raíz | `LhSxProps` | — |

### Eventos

| Evento | Descripción | Tipo |
| ----------------- | ----------------- | ------------------------------------------ |
| update:model-value | Se dispara al cambiar el valor | `(value: number \| [number, number]) => void` |
| change            | Se dispara cuando se confirma el cambio de valor | `(value: number \| [number, number]) => void` |


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript que exporta este componente son las siguientes (extraídas automáticamente de `packages/components/slider/src/types.ts` y del código fuente de `@lh-ui/share/core/*`; despliega cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhSliderProps">
<summary><code>LhSliderProps</code></summary>

```ts
export interface LhSliderProps {
  modelValue?: number | [number, number] | null
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  range?: boolean
  showInput?: boolean
  size?: LhComponentSize
  marks?: Record<number, string>
  /** Props de maquetación rápida sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhSliderSize">
<summary><code>LhSliderSize</code></summary>

```ts
export type LhSliderSize = LhComponentSize
```

</details>

<details id="type-LhComponentSize">
<summary><code>LhComponentSize</code> <sub>(de @lh-ui/share/core/shared)</sub></summary>

```ts
export type LhComponentSize = (typeof LH_SIZE_CONST)[keyof typeof LH_SIZE_CONST]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const baseValue = ref(0)
const rangeValue = ref(50)
const rangeMode = ref([20, 50])
const stepValue = ref(0)
const marksValue = ref(0)
const inputValue = ref(50)
const disabledValue = ref(50)
const smallValue = ref(50)
const mediumValue = ref(50)
const largeValue = ref(50)
const themeValue = ref(50)
const locale = ref('zh-CN')
const value = ref(50)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
const customMarks = {
  0: '0°C',
  25: '25°C',
  50: '50°C',
  75: '75°C',
  100: '100°C',
}
</script>
