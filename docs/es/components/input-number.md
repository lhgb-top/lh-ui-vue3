# InputNumber (contador)

`LhInputNumber` sirve para introducir números y admite límites de rango, paso y control de precisión.

## Uso básico

<DemoBlock title="Uso básico">
  <LhInputNumber v-model="count" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhInputNumber } from '@lh-ui/vue3'

const count = ref(0)
</script>

<template>
  <LhInputNumber v-model="count" />
</template>
```

```vue options
<script>
import { LhInputNumber } from '@lh-ui/vue3'

export default {
  components: { LhInputNumber },
  data() {
    return {
      count: 0
    }
  }
}
</script>

<template>
  <LhInputNumber v-model="count" />
</template>
```

## Límites de rango

<DemoBlock title="Límites de rango">
  <LhInputNumber v-model="level" :min="1" :max="10" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhInputNumber } from '@lh-ui/vue3'

const level = ref(5)
</script>

<template>
  <LhInputNumber v-model="level" :min="1" :max="10" />
</template>
```

```vue options
<script>
import { LhInputNumber } from '@lh-ui/vue3'

export default {
  components: { LhInputNumber },
  data() {
    return {
      level: 5
    }
  }
}
</script>

<template>
  <LhInputNumber v-model="level" :min="1" :max="10" />
</template>
```

## Tema personalizado

Aplica la paleta del tema porcelana azul y blanco.

<DemoBlock title="Tema porcelana azul y blanco">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="themeCount" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'

const count = ref(0)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="count" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'

export default {
  data() {
    return {
      count: 0,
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
    <LhInputNumber v-model="count" />
  </LhConfigProvider>
</template>
```

## Internacionalización

<DemoBlock title="Internacionalización">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '请输入数字' : 'Enter number'" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const count = ref(0)
</script>

<template>
  <!-- Configuración del paquete de idioma -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <!-- El texto marcador cambia según el idioma -->
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '请输入数字' : 'Enter number'" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  data() {
    return {
      locale: 'zh-CN',
      count: 0,
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- Configuración del paquete de idioma -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <!-- El texto marcador cambia según el idioma -->
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '请输入数字' : 'Enter number'" />
  </LhConfigProvider>
</template>
```

## Paso y precisión

<DemoBlock title="Paso y precisión">
  <LhInputNumber v-model="demoStep" :step="2" />
  <LhInputNumber v-model="demoPrecision" :precision="2" placeholder="2 decimales" />
  <LhInputNumber v-model="demoStrict" :step="10" step-strictly placeholder="Solo múltiplos de 10" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" :step="2" />
  <LhInputNumber v-model="value" :precision="2" placeholder="2 decimales" />
  <LhInputNumber v-model="value" :step="10" step-strictly placeholder="Solo múltiplos de 10" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" :step="2" />
  <LhInputNumber v-model="value" :precision="2" placeholder="2 decimales" />
  <LhInputNumber v-model="value" :step="10" step-strictly placeholder="Solo múltiplos de 10" />
</template>
```

## Tamaño y botones de control

<DemoBlock title="Tamaño y botones de control">
  <LhInputNumber v-model="demoSmall" size="small" />
  <LhInputNumber v-model="demoMedium" size="medium" />
  <LhInputNumber v-model="demoLarge" size="large" />
  <LhInputNumber v-model="demoNoControls" :controls="false" placeholder="Sin botones de control" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" size="small" />
  <LhInputNumber v-model="value" size="medium" />
  <LhInputNumber v-model="value" size="large" />
  <LhInputNumber v-model="value" :controls="false" placeholder="Sin botones de control" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" size="small" />
  <LhInputNumber v-model="value" size="medium" />
  <LhInputNumber v-model="value" size="large" />
  <LhInputNumber v-model="value" :controls="false" placeholder="Sin botones de control" />
</template>
```

## Deshabilitado y nombre de formulario

<DemoBlock title="Deshabilitado y nombre de formulario">
  <LhInputNumber v-model="demoDisabled" disabled />
  <LhInputNumber v-model="demoNamed" name="quantity" placeholder="name=quantity" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" disabled />
  <LhInputNumber v-model="value" name="quantity" placeholder="name=quantity" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" disabled />
  <LhInputNumber v-model="value" name="quantity" placeholder="name=quantity" />
</template>
```

## InputNumber API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| --------------- | -------------------- | ---------------------- | ----------- |
| modelValue | Valor actual | `number` | `null` |
| min | Valor mínimo | `number` | `-Infinity` |
| max | Valor máximo | `number` | `Infinity` |
| step | Paso | `number` | `1` |
| stepStrictly | El valor introducido debe ser múltiplo de step | `boolean` | `false` |
| precision | Precisión numérica | `number` | — |
| disabled | Si se deshabilita | `boolean` | `false` |
| size | Tamaño | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| controls | Si se muestran los botones de control | `boolean` | `true` |
| placeholder | Texto marcador de posición | `string` | `''` |
| name | Nombre del formulario nativo | `string` | `''` |
| sx | Props de maquetación rápida (p. ej. `{ mt: 2, w: '50%' }`), se convierten en estilos en línea sobre el elemento raíz | `LhSxProps` | — |

### Eventos

| Evento | Descripción | Parámetro |
| ----------------- | ------------ | ---------------- |
| update:modelValue | El valor cambia   | `value: number`  |
| change            | Se confirma el cambio de valor   | `value: number`  |

Las flechas arriba/abajo del teclado aumentan o disminuyen el valor.


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript que exporta este componente son las siguientes (extraídas automáticamente de `packages/components/input-number/src/types.ts` y del código fuente de `@lh-ui/share/core/*`; despliega cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhInputNumberProps">
<summary><code>LhInputNumberProps</code></summary>

```ts
export interface LhInputNumberProps {
  modelValue?: number | null
  min?: number
  max?: number
  step?: number
  stepStrictly?: boolean
  precision?: number
  disabled?: boolean
  size?: LhComponentSize
  controls?: boolean
  placeholder?: string
  name?: string
  /** Props de maquetación rápida sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhInputNumberSize">
<summary><code>LhInputNumberSize</code></summary>

```ts
export type LhInputNumberSize = LhComponentSize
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

const count = ref(0)
const level = ref(5)
const score = ref(0.5)
const num = ref(0)
const disabledNum = ref(5)
const themeCount = ref(0)
const locale = ref('zh-CN')
const demoStep = ref(2)
const demoPrecision = ref(1)
const demoStrict = ref(10)
const demoSmall = ref(1)
const demoMedium = ref(1)
const demoLarge = ref(1)
const demoNoControls = ref(1)
const demoDisabled = ref(5)
const demoNamed = ref(1)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>
