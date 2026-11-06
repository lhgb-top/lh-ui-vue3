# Campo de entrada

`LhInput` es un componente de campo de entrada basado en el elemento input nativo; admite entrada de texto, contraseña, recuento de caracteres y más.

## Uso básico

<DemoBlock title="Uso básico">
  <LhInput v-model="demoInput1" placeholder="Introduce el contenido" style="width: 100%; max-width: 300px" />
  <div style="margin-top: 8px; color: var(--vp-c-text-2); font-size: 14px;">
    Valor actual: {{ demoInput1 }}
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- Campo de entrada básico -->
  <LhInput v-model="value" placeholder="Introduce el contenido" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- Campo de entrada básico -->
  <LhInput v-model="value" placeholder="Introduce el contenido" />
</template>
```

## Diferentes tipos

<DemoBlock title="Diferentes tipos">
  <div class="demo-row">
    <LhInput v-model="demoInput2" placeholder="Entrada de texto" style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput3" type="password" placeholder="Entrada de contraseña" show-password style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput4" placeholder="Entrada borrable" clearable style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const password = ref('')
const clearable = ref('Relleno')
</script>

<template>
  <LhInput v-model="text" placeholder="Entrada de texto" />
  <LhInput v-model="password" type="password" placeholder="Entrada de contraseña" show-password />
  <LhInput v-model="clearable" placeholder="Entrada borrable" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      text: '',
      password: '',
      clearable: 'Relleno',
    }
  },
}
</script>

<template>
  <LhInput v-model="text" placeholder="Entrada de texto" />
  <LhInput v-model="password" type="password" placeholder="Entrada de contraseña" show-password />
  <LhInput v-model="clearable" placeholder="Entrada borrable" clearable />
</template>
```

## Estado deshabilitado

<DemoBlock title="Estado deshabilitado">
  <LhInput v-model="demoInput5" disabled placeholder="Campo deshabilitado" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" disabled placeholder="Campo deshabilitado" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" disabled placeholder="Campo deshabilitado" />
</template>
```

## Límite de caracteres

<DemoBlock title="Límite de caracteres">
  <LhInput v-model="demoInput6" :maxlength="10" show-word-limit placeholder="Máx. 10 caracteres" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="Máx. 10 caracteres" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="Máx. 10 caracteres" />
</template>
```

## Slots

<DemoBlock title="Slots delantero y trasero">
  <div class="demo-row">
    <LhInput v-model="demoInput7" style="flex: 1 1 180px; max-width: 260px">
      <template #prefix>🔍</template>
    </LhInput>
    <LhInput v-model="demoInput8" style="flex: 1 1 180px; max-width: 260px">
      <template #suffix>unit</template>
    </LhInput>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>unit</template>
  </LhInput>
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>unit</template>
  </LhInput>
</template>
```

## Tema personalizado

<DemoBlock title="Tema porcelana azul y blanco">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Campo de porcelana azul y blanco" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
  'bg-color': '#F0F4F8',
}
</script>

<template>
  <!-- Personaliza las variables del tema con theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Campo de porcelana azul y blanco" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

export default {
  data() {
    return {
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
        'bg-color': '#F0F4F8',
      },
    }
  },
}
</script>

<template>
  <!-- Personaliza las variables del tema con theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Campo de porcelana azul y blanco" />
  </LhConfigProvider>
</template>
```

## Maquetación rápida con sx

La prop `sx` permite ajustar rápidamente los espaciados y dimensiones sin escribir CSS adicional.

<DemoBlock title="Maquetación rápida con sx">
  <LhInput placeholder="Margen superior 2" :sx="{ mt: 2 }" />
  <LhInput placeholder="Margen horizontal 1, margen inferior 3" :sx="{ mx: 1, mb: 3 }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Margen superior 2 -->
  <LhInput placeholder="Margen superior 2" :sx="{ mt: 2 }" />
  <!-- Margen horizontal 1, margen inferior 3 -->
  <LhInput placeholder="Margen horizontal 1, margen inferior 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Margen superior 2 -->
  <LhInput placeholder="Margen superior 2" :sx="{ mt: 2 }" />
  <!-- Margen horizontal 1, margen inferior 3 -->
  <LhInput placeholder="Margen horizontal 1, margen inferior 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

> `sx` se escala sobre una base de `8px`: `mt: 2` → `marginTop: 16px`. Consulta [Diseño rápido con sx](/es/guide/theme-customization#diseno-rapido-con-sx) para el API completo.

## Internacionalización

<DemoBlock title="Internacionalización">
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">Cambiar idioma</LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const messages = computed(() => locale.value === 'zh-CN' ? zhCN : enUS)
</script>

<template>
  <!-- Inyecta el paquete de idioma con ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">Cambiar idioma</LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhInput, LhButton },
  data() {
    return { locale: 'zh-CN' }
  },
  computed: {
    messages() {
      return this.locale === 'zh-CN' ? zhCN : enUS
    },
  },
  methods: {
    toggleLocale() {
      this.locale = this.locale === 'zh-CN' ? 'en-US' : 'zh-CN'
    },
  },
}
</script>

<template>
  <!-- Inyecta el paquete de idioma con ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="toggleLocale">Cambiar idioma</LhButton>
  </LhConfigProvider>
</template>
```

## Tamaño y solo lectura

<DemoBlock title="Tamaño y solo lectura">
  <div class="demo-row">
    <LhInput v-model="demoInputSize1" size="small" placeholder="small" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize2" size="medium" placeholder="medium" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize3" size="large" placeholder="large" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputReadonly" readonly placeholder="Campo de solo lectura" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="Campo de solo lectura" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="Campo de solo lectura" />
</template>
```

## Iconos delanteros y traseros

Las props `prefix-icon` / `suffix-icon` definen los iconos delantero y trasero; toman un nombre de icono incorporado de `LhIcon` (como `search` o `date`).

<DemoBlock title="Iconos delanteros y traseros">
  <div class="demo-row">
    <LhInput v-model="demoInputPrefix" prefix-icon="search" placeholder="Icono delantero" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputSuffix" suffix-icon="date" placeholder="Icono trasero" style="width: 100%; max-width: 260px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="Icono delantero" />
  <LhInput v-model="value" suffix-icon="date" placeholder="Icono trasero" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="Icono delantero" />
  <LhInput v-model="value" suffix-icon="date" placeholder="Icono trasero" />
</template>
```

## Atributos nativos y altura adaptativa

Atributos nativos como `autocomplete`, `native-type`, `autofocus` y `minlength` se pasan tal cual al campo interno; `autosize` hace que el textarea adapte su altura al contenido.

<DemoBlock title="Atributos nativos y altura adaptativa">
  <div class="demo-row">
    <LhInput v-model="demoInputNative" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputFocus" autofocus placeholder="Autofoco" style="width: 100%; max-width: 260px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputAutosize" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Altura adaptativa" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="Autofoco" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Altura adaptativa" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="Autofoco" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Altura adaptativa" />
</template>
```

## Etiqueta y etiqueta flotante

Usa `label` para asignar una etiqueta al control y `labelPosition` para ubicarla; hay cinco opciones (por defecto `float`):

- `float` (por defecto): etiqueta flotante. La etiqueta se muestra dentro del campo como placeholder (excluye a `placeholder`); al enfocar o cuando hay un valor flota hacia la muesca superior izquierda del campo y se reduce. Con valor no vuelve a su lugar al perder el foco; solo regresa cuando el valor está vacío
- `top` / `bottom`: la etiqueta se coloca de forma estática encima / debajo del control (sin flotar ni reducirse)
- `left` / `right`: la etiqueta va en la misma línea que el control, a su izquierda / derecha. `labelWidth` fija el ancho de la etiqueta (solo surte efecto en estas dos posiciones; los números se interpretan en px y las cadenas se usan tal cual)

<DemoBlock title="Posición de la etiqueta">
  <div class="demo-row">
    <LhInput v-model="demoInputLabelFloat" label="Nombre" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelTop" label="Nombre" label-position="top" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelBottom" label="Nombre" label-position="bottom" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputLabelLeft" label="Nombre" label-position="left" label-width="64px" style="width: 100%; max-width: 280px" />
    <LhInput v-model="demoInputLabelRight" label="Nombre" label-position="right" style="width: 100%; max-width: 280px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- Etiqueta flotante (float por defecto): flota a la muesca superior izquierda al enfocar o con valor -->
  <LhInput v-model="value" label="Nombre" />
  <!-- Etiqueta encima / debajo del control -->
  <LhInput v-model="value" label="Nombre" label-position="top" />
  <LhInput v-model="value" label="Nombre" label-position="bottom" />
  <!-- Etiqueta a la izquierda / derecha del control; label-width fija el ancho, solo en left / right -->
  <LhInput v-model="value" label="Nombre" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="Nombre" label-position="right" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- Etiqueta flotante (float por defecto): flota a la muesca superior izquierda al enfocar o con valor -->
  <LhInput v-model="value" label="Nombre" />
  <!-- Etiqueta encima / debajo del control -->
  <LhInput v-model="value" label="Nombre" label-position="top" />
  <LhInput v-model="value" label="Nombre" label-position="bottom" />
  <!-- Etiqueta a la izquierda / derecha del control; label-width fija el ancho, solo en left / right -->
  <LhInput v-model="value" label="Nombre" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="Nombre" label-position="right" />
</template>
```

## Input API

### Props

| Prop | Descripción | Tipo | Predeterminado |
|--------|------|------|--------|
| modelValue | Valor enlazado | `string` | — |
| type | Tipo de campo | `"number" \| "text" \| "textarea" \| "password" \| "email" \| "url" \| "tel" \| "date" \| "time"` | `'text'` |
| size | — | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | Estado deshabilitado | `boolean` | `false` |
| readonly | Estado de solo lectura | `boolean` | `false` |
| placeholder | Texto marcador de posición | `string` | — |
| maxlength | Longitud máxima | `number` | — |
| minlength | — | `number` | — |
| showWordLimit | Mostrar el recuento de caracteres | `boolean` | `false` |
| clearable | Mostrar el botón de borrado | `boolean` | `false` |
| prefixIcon | Nombre del icono delantero (un nombre incorporado de LhIcon) | `LhIconName` | — |
| suffixIcon | Nombre del icono trasero (un nombre incorporado de LhIcon) | `LhIconName` | — |
| autofocus | — | `boolean` | `false` |
| autocomplete | — | `string` | — |
| nativeType | — | `string` | — |
| autosize | — | `boolean \| { minRows?: number; maxRows?: number; }` | `false` |
| resize | — | `"none" \| "both" \| "horizontal" \| "vertical"` | `'vertical'` |
| name | — | `string` | — |
| rows | — | `number` | — |
| tabindex | — | `string \| number` | — |
| form | — | `string` | — |
| inputStyle | — | `{ [x: string]: string; }` | — |
| label | Texto de la etiqueta (etiqueta flotante, excluye a placeholder) | `string` | — |
| labelPosition | Posición de la etiqueta: float (por defecto, etiqueta flotante——al enfocar o con valor flota a la muesca superior izquierda y se reduce; con valor no vuelve al perder el foco) / top / bottom (estática arriba / abajo) / left / right (en línea en la misma fila) | `"float" \| "top" \| "left" \| "right" \| "bottom"` | `'float'` |
| labelWidth | Ancho fijo de la etiqueta, solo efectivo en las posiciones left / right (los números se interpretan en px, las cadenas se usan tal cual) | `string \| number` | — |
| themeVars | Variables de tema a nivel de componente, prevalecen sobre la configuración de ConfigProvider | `{ [x: string]: string; }` | — |
| bgPattern | Patrón de fondo a nivel de componente, prevalece sobre la configuración de ConfigProvider | `string` | — |
| sx | Props de maquetación rápida sx | `LhSxProps` | — |

### Eventos

| Evento | Descripción | Parámetro |
|--------|------|----------|
| update:modelValue | Evento de actualización del valor | `(value: string)` |
| input | Evento de entrada | `(value: string)` |
| change | Evento de cambio de valor | `(value: string)` |
| focus | Evento de obtención de foco | `(event: FocusEvent)` |
| blur | Evento de pérdida de foco | `(event: FocusEvent)` |
| clear | Evento de borrado | — |
| keydown | Evento keydown nativo | `(event: KeyboardEvent)` |

### Slots

| Slot | Descripción |
|--------|------|
| prefix | Contenido delantero del campo |
| suffix | Contenido trasero del campo |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript que exporta este componente son las siguientes (extraídas automáticamente de `packages/components/input/src/types.ts` y del código fuente de `@lh-ui/share/core/*`; despliega cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhInputType">
<summary><code>LhInputType</code></summary>

```ts
export type LhInputType = typeof LH_INPUT_TYPE_CONST[keyof typeof LH_INPUT_TYPE_CONST]
```

</details>

<details id="type-LhInputSize">
<summary><code>LhInputSize</code></summary>

```ts
/**
 * Tamaño de Input
 */
export type LhInputSize = typeof LH_SIZE_CONST[keyof typeof LH_SIZE_CONST]
```

</details>

<details id="type-LhInputState">
<summary><code>LhInputState</code></summary>

```ts
export type LhInputState = typeof LH_INPUT_STATE_CONST[keyof typeof LH_INPUT_STATE_CONST]
```

</details>

<details id="type-LhInputProps">
<summary><code>LhInputProps</code></summary>

```ts
/**
 * Interfaz de Props de Input
 */
export interface LhInputProps {
  modelValue?: string
  type?: LhInputType
  size?: LhInputSize
  disabled?: boolean
  readonly?: boolean
  placeholder?: string
  maxlength?: number
  minlength?: number
  showWordLimit?: boolean
  clearable?: boolean
  /** Nombre del icono delantero (icono incorporado de LhIcon, p. ej. `search`) */
  prefixIcon?: LhIconName
  /** Nombre del icono trasero (icono incorporado de LhIcon, p. ej. `date`) */
  suffixIcon?: LhIconName
  autofocus?: boolean
  autocomplete?: string
  nativeType?: string
  autosize?: boolean | { minRows?: number; maxRows?: number }
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  name?: string
  rows?: number
  tabindex?: number | string
  form?: string
  inputStyle?: Record<string, string>
  label?: string
  /** Variables de tema a nivel de componente, prevalecen sobre la configuración de ConfigProvider */
  themeVars?: Record<string, string>
  /** Patrón de fondo a nivel de componente, prevalece sobre la configuración de ConfigProvider */
  bgPattern?: string
  /** Props de maquetación rápida sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(de @lh-ui/share/core/icon (svgs.ts))</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'
const demoInput1 = ref('')
const demoInput2 = ref('')
const demoInput3 = ref('')
const demoInput4 = ref('')
const demoInput5 = ref('Deshabilitado')
const demoInput6 = ref('')
const demoInput7 = ref('')
const demoInput8 = ref('')
const demoInputSize1 = ref('')
const demoInputSize2 = ref('')
const demoInputSize3 = ref('')
const demoInputReadonly = ref('')
const demoInputPrefix = ref('')
const demoInputSuffix = ref('')
const demoInputNative = ref('')
const demoInputFocus = ref('')
const demoInputAutosize = ref('')
const demoInputLabelFloat = ref('')
const demoInputLabelTop = ref('')
const demoInputLabelBottom = ref('')
const demoInputLabelLeft = ref('')
const demoInputLabelRight = ref('')
</script>

<style scoped>
.demo-row {
  /* El contenedor .demo-block__content es un flex horizontal cuyos hijos toman
     por defecto un ancho según max-content; cuando .demo-row no tiene un ancho
     definido, los campos de ancho fijo de su interior estiran la fila hasta 300px
     y desbordan el área de contenido en pantallas estrechas de unos 305px.
     Al cambiar a ocupar todo el ancho de la fila y permitir el ajuste,
     los campos se contraen con el contenedor y saltan de línea cuando no caben */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-bottom: 8px;
}
</style>
