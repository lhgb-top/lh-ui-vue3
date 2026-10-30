# Botón de radio

`LhRadio` admite un valor de selección individual; `LhRadioGroup` admite un grupo de selección única entre varias opciones.

## Uso independiente

<DemoBlock title="Uso independiente">
  <LhRadio v-model="gender" value="male" label="Hombre" />
  <LhRadio v-model="gender" value="female" label="Mujer" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhRadio } from '@lh-ui/vue3'

const gender = ref('male')
</script>

<template>
  <LhRadio v-model="gender" value="male" label="Hombre" />
  <LhRadio v-model="gender" value="female" label="Mujer" />
</template>
```

```vue options
<script>
import { LhRadio } from '@lh-ui/vue3'

export default {
  components: { LhRadio },
  data() {
    return {
      gender: 'male'
    }
  }
}
</script>

<template>
  <LhRadio v-model="gender" value="male" label="Hombre" />
  <LhRadio v-model="gender" value="female" label="Mujer" />
</template>
```

## Uso en grupo

<DemoBlock title="Uso en grupo">
  <LhRadioGroup v-model="selectedFramework" name="framework">
    <LhRadio value="vue" label="Vue" />
    <LhRadio value="react" label="React" />
    <LhRadio value="svelte" label="Svelte" />
  </LhRadioGroup>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

const selectedFramework = ref('vue')
</script>

<template>
  <LhRadioGroup v-model="selectedFramework" name="framework">
    <LhRadio value="vue" label="Vue" />
    <LhRadio value="react" label="React" />
    <LhRadio value="svelte" label="Svelte" />
  </LhRadioGroup>
</template>
```

```vue options
<script>
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

export default {
  components: { LhRadio, LhRadioGroup },
  data() {
    return {
      selectedFramework: 'vue'
    }
  }
}
</script>

<template>
  <LhRadioGroup v-model="selectedFramework" name="framework">
    <LhRadio value="vue" label="Vue" />
    <LhRadio value="react" label="React" />
    <LhRadio value="svelte" label="Svelte" />
  </LhRadioGroup>
</template>
```

## Tema personalizado

Aplica un color de tema personalizado a los botones de radio.

<DemoBlock title="Tema porcelana azul y blanco">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <div class="demo-row">
      <LhRadioGroup v-model="selectedTheme">
        <LhRadio value="option1" label="Opción 1" />
        <LhRadio value="option2" label="Opción 2" />
        <LhRadio value="option3" label="Opción 3" />
      </LhRadioGroup>
    </div>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhRadio, LhRadioGroup } from '@lh-ui/vue3'

const selectedTheme = ref('option1')
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <!-- Color del tema porcelana azul y blanco -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhRadioGroup v-model="selectedTheme">
      <LhRadio value="option1" label="Opción 1" />
      <LhRadio value="option2" label="Opción 2" />
      <LhRadio value="option3" label="Opción 3" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhRadio, LhRadioGroup } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhRadio, LhRadioGroup },
  data() {
    return {
      selectedTheme: 'option1',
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
  <!-- Color del tema porcelana azul y blanco -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhRadioGroup v-model="selectedTheme">
      <LhRadio value="option1" label="Opción 1" />
      <LhRadio value="option2" label="Opción 2" />
      <LhRadio value="option3" label="Opción 3" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

Para más temas, consulta [Personalización de temas](/es/guide/theme-customization).

## Internacionalización

El texto de los botones de radio se puede internacionalizar combinando `LhConfigProvider` con un paquete de idioma.

<DemoBlock title="Internacionalización">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhRadioGroup v-model="selected">
      <LhRadio value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhRadio value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhRadioGroup>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhRadio, LhRadioGroup, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const selected = ref('vue')
</script>

<template>
  <!-- Inyecta el paquete de idioma según el idioma actual -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhRadioGroup v-model="selected">
      <!-- El texto cambia según el idioma -->
      <LhRadio value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhRadio value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhRadio, LhRadioGroup, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhRadio, LhRadioGroup },
  data() {
    return {
      locale: 'zh-CN',
      selected: 'vue',
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- Inyecta el paquete de idioma según el idioma actual -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhRadioGroup v-model="selected">
      <!-- El texto cambia según el idioma -->
      <LhRadio value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhRadio value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

## Deshabilitación y tamaño

Los botones de radio se deshabilitan con `disabled` y ajustan su tamaño con `size`; en un grupo, `disabled` deshabilita todo el grupo y `size` unifica el tamaño dentro del grupo.

<DemoBlock title="Deshabilitación y tamaño">
  <div class="demo-row">
    <LhRadio v-model="demoRadioDisabled" value="1" disabled label="Opción deshabilitada" />
    <LhRadio v-model="demoRadioDisabled2" value="1" disabled label="Deshabilitada y seleccionada" />
  </div>
  <div class="demo-row">
    <LhRadio v-model="demoRadioSmall" value="1" size="small" label="small" />
    <LhRadio v-model="demoRadioLarge" value="1" size="large" label="large" />
  </div>
  <div class="demo-row">
    <LhRadioGroup v-model="demoRadioGroupDisabled" disabled>
      <LhRadio value="a" label="Opción A" />
      <LhRadio value="b" label="Opción B" />
    </LhRadioGroup>
    <LhRadioGroup v-model="demoRadioGroupSize" size="large">
      <LhRadio value="a" label="Opción A" />
      <LhRadio value="b" label="Opción B" />
    </LhRadioGroup>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

const demoRadioDisabled = ref('')
const demoRadioDisabled2 = ref('1')
const demoRadioSmall = ref('1')
const demoRadioLarge = ref('1')
const demoRadioGroupDisabled = ref('a')
const demoRadioGroupSize = ref('a')
</script>

<template>
  <!-- Deshabilitada -->
  <LhRadio v-model="demoRadioDisabled" value="1" disabled label="Opción deshabilitada" />
  <!-- Deshabilitada y seleccionada -->
  <LhRadio v-model="demoRadioDisabled2" value="1" disabled label="Deshabilitada y seleccionada" />
  <!-- Tamaño small -->
  <LhRadio v-model="demoRadioSmall" value="1" size="small" label="small" />
  <!-- Tamaño large -->
  <LhRadio v-model="demoRadioLarge" value="1" size="large" label="large" />
  <!-- Grupo entero deshabilitado -->
  <LhRadioGroup v-model="demoRadioGroupDisabled" disabled>
    <LhRadio value="a" label="Opción A" />
    <LhRadio value="b" label="Opción B" />
  </LhRadioGroup>
  <!-- Tamaño large unificado en el grupo -->
  <LhRadioGroup v-model="demoRadioGroupSize" size="large">
    <LhRadio value="a" label="Opción A" />
    <LhRadio value="b" label="Opción B" />
  </LhRadioGroup>
</template>
```

```vue options
<script>
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

export default {
  components: { LhRadio, LhRadioGroup },
  data() {
    return {
      demoRadioDisabled: '',
      demoRadioDisabled2: '1',
      demoRadioSmall: '1',
      demoRadioLarge: '1',
      demoRadioGroupDisabled: 'a',
      demoRadioGroupSize: 'a',
    }
  },
}
</script>

<template>
  <!-- Deshabilitada -->
  <LhRadio v-model="demoRadioDisabled" value="1" disabled label="Opción deshabilitada" />
  <!-- Deshabilitada y seleccionada -->
  <LhRadio v-model="demoRadioDisabled2" value="1" disabled label="Deshabilitada y seleccionada" />
  <!-- Tamaño small -->
  <LhRadio v-model="demoRadioSmall" value="1" size="small" label="small" />
  <!-- Tamaño large -->
  <LhRadio v-model="demoRadioLarge" value="1" size="large" label="large" />
  <!-- Grupo entero deshabilitado -->
  <LhRadioGroup v-model="demoRadioGroupDisabled" disabled>
    <LhRadio value="a" label="Opción A" />
    <LhRadio value="b" label="Opción B" />
  </LhRadioGroup>
  <!-- Tamaño large unificado en el grupo -->
  <LhRadioGroup v-model="demoRadioGroupSize" size="large">
    <LhRadio value="a" label="Opción A" />
    <LhRadio value="b" label="Opción B" />
  </LhRadioGroup>
</template>
```

## Radio API

### LhRadio Props

| Prop | Descripción | Tipo | Predeterminado |
| ----------- | ---------------- | -------------------------------- | ----------- |
| modelValue | Valor seleccionado en modo independiente | `unknown` | — |
| value | Valor que se envía | `unknown` | — |
| label | Texto de la etiqueta | `string` | — |
| disabled | Si se deshabilita | `boolean` | `false` |
| name | Nombre del formulario nativo | `string` | — |
| size | Tamaño | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| sx | Props de maquetación rápida sx | `LhSxProps` | — |

### LhRadioGroup Props

| Prop | Descripción | Tipo | Predeterminado |
| ----------- | ---------------- | -------------------------------- | ----------- |
| model-value | Valor seleccionado en modo independiente | `unknown` | — |
| disabled    | Si se deshabilita todo el grupo | `boolean`                        | `false`     |
| name        | Nombre del formulario nativo     | `string`                         | —           |
| size        | Tamaño de los botones del grupo | `'small' \| 'medium' \| 'large'` | `'medium'`  |

### Eventos

| Evento | Descripción | Parámetro |
| ----------------- | ------------ | ---------------- |
| update:modelValue | El valor cambia   | `value: unknown` |
| change            | Cambia la selección | `value: unknown` |

### Slots

| Slot  | Descripción     |
| ------- | -------- |
| default | Contenido personalizado |


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript que exporta este componente son las siguientes (extraídas automáticamente de `packages/components/radio/src/types.ts` y del código fuente de `@lh-ui/share/core/*`; despliega cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhRadioSize">
<summary><code>LhRadioSize</code></summary>

```ts
export type LhRadioSize = typeof LH_SIZE_CONST[keyof typeof LH_SIZE_CONST]
```

</details>

<details id="type-LhRadioProps">
<summary><code>LhRadioProps</code></summary>

```ts
export interface LhRadioProps {
  modelValue?: unknown
  value?: unknown
  label?: string
  disabled?: boolean
  name?: string
  size?: LhRadioSize
  /** Props de maquetación rápida sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhRadioGroupProps">
<summary><code>LhRadioGroupProps</code></summary>

```ts
export interface LhRadioGroupProps {
  modelValue?: unknown
  disabled?: boolean
  name?: string
  size?: LhRadioSize
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider } from '~/components'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'
import '@lh-ui/share/styles/config-provider'

const gender = ref('male')
const selectedFramework = ref('vue')
const selectedTheme = ref('option1')
const demoRadioDisabled = ref('')
const demoRadioDisabled2 = ref('1')
const demoRadioSmall = ref('1')
const demoRadioLarge = ref('1')
const demoRadioGroupDisabled = ref('a')
const demoRadioGroupSize = ref('a')
const locale = ref('zh-CN')
const selected = ref('vue')
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
