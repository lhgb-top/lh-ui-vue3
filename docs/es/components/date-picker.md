# Selector de fecha

`LhDatePicker` es un componente selector de fecha y hora que admite varios modos de selección: fecha, mes, año, etc.

## Uso básico

<DemoBlock title="Uso básico">
  <LhDatePicker v-model="baseDate" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const baseDate = ref(new Date(2024, 0, 1))
</script>

<template>
  <LhDatePicker v-model="baseDate" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      baseDate: new Date(2024, 0, 1),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="baseDate" />
</template>
```

## Estado deshabilitado

<DemoBlock title="Estado deshabilitado">
  <LhDatePicker v-model="disabledDate" disabled />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const disabledDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="disabledDate" disabled />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      disabledDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="disabledDate" disabled />
</template>
```

## Formato de fecha

<DemoBlock title="Formato de fecha">
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const formatDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      formatDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="formatDate" format="MM/dd/yyyy" />
</template>
```

## Botón de borrado

<DemoBlock title="Botón de borrado">
  <LhDatePicker v-model="clearDate" clearable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const clearDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="clearDate" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      clearDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="clearDate" clearable />
</template>
```

## Tamaño

<DemoBlock title="Tamaño">
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const smallDate = ref(new Date())
const mediumDate = ref(new Date())
const largeDate = ref(new Date())
</script>

<template>
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      smallDate: new Date(),
      mediumDate: new Date(),
      largeDate: new Date(),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="smallDate" size="small" />
  <LhDatePicker v-model="mediumDate" size="medium" />
  <LhDatePicker v-model="largeDate" size="large" />
</template>
```

## Modos de selección

`mode` admite `'date'` (predeterminado) / `'month'` / `'year'`. Dentro del panel, al hacer clic en el título se desciende nivel a nivel: fecha → mes → año; en los modos mes/año, el panel se abre directamente en la cuadrícula correspondiente y al hacer clic se selecciona y se cierra (sin botones inferiores).

<DemoBlock title="Modos mes y año">
  <div class="demo-row">
    <LhDatePicker v-model="monthDate" mode="month" />
    <LhDatePicker v-model="yearDate" mode="year" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const monthDate = ref(new Date())
const yearDate = ref(new Date(2024, 0, 1))
</script>

<template>
  <LhDatePicker v-model="monthDate" mode="month" />
  <LhDatePicker v-model="yearDate" mode="year" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      monthDate: new Date(),
      yearDate: new Date(2024, 0, 1),
    }
  },
}
</script>

<template>
  <LhDatePicker v-model="monthDate" mode="month" />
  <LhDatePicker v-model="yearDate" mode="year" />
</template>
```

## Marcador de posición, solo lectura y personalización

`placeholder` personaliza el texto del marcador de posición; `readonly` lo muestra en modo solo lectura (el panel se puede ver, pero no seleccionar); `range-separator` personaliza el separador del intervalo; `cell-class-name` añade clases personalizadas a las celdas de fecha; `popper-class` personaliza el estilo del panel.

<DemoBlock title="placeholder / readonly / range-separator">
  <LhDatePicker v-model="dp1" placeholder="Selecciona la fecha de entrada" />
  <LhDatePicker :model-value="dp2" readonly />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const dp1 = ref(null)
const dp2 = ref(new Date())
</script>

<template>
  <!-- Texto del marcador de posición -->
  <LhDatePicker v-model="dp1" placeholder="Selecciona la fecha de entrada" />
  <!-- Solo lectura -->
  <LhDatePicker :model-value="dp2" readonly />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      dp1: null,
      dp2: new Date(),
    }
  },
}
</script>

<template>
  <!-- Texto del marcador de posición -->
  <LhDatePicker v-model="dp1" placeholder="Selecciona la fecha de entrada" />
  <!-- Solo lectura -->
  <LhDatePicker :model-value="dp2" readonly />
</template>
```

## DatePicker API

> **Nota**: `datetime` y la selección por intervalos actualmente **solo tienen el tipo reservado, sin la interfaz de selección correspondiente** (las columnas de hora y el panel de intervalo no están implementados; véase el registro familiar P-08). Si se pasa externalmente un valor de intervalo `[Date, Date]`, el panel puede mostrarlo, pero la confirmación dentro del panel no sobrescribirá el valor de intervalo.

| Prop            | Descripción             | Tipo                                                   | Predeterminado      |
| --------------- | ---------------- | ------------------------------------------------------ | ----------- |
| modelValue | Fecha vinculada | `Date \| [Date, Date]` | `null` |
| mode | Modo de selección | `"date" \| "month" \| "year" \| "datetime"` | `'date'` |
| size | Tamaño | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | Si se deshabilita | `boolean` | `false` |
| clearable | Si se muestra el botón de borrado | `boolean` | `true` |
| placeholder | Texto del marcador de posición (si no se pasa, se genera a partir de format; toma el paquete de idioma `datepicker.year/month`) | `string` | `''` |
| format | Formato de fecha | `string` | `'yyyy-MM-dd'` |
| readonly | Campo de entrada de solo lectura | `boolean` | `true` |
| rangeSeparator | Separador de intervalo | `string` | `'~'` |
| cellClassName | — | `(date: Date) => string` | — |
| popperClass | — | `string` | — |
| sx | Props de disposición rápida (p. ej., `{ mt: 2, w: '50%' }`); se convierten en estilos en línea aplicados al elemento raíz del disparador (el panel flotante no se ve afectado) | `LhSxProps` | — |

## DatePicker Events

| Evento             | Descripción             | Tipo                                  |
| ------------------ | ---------------- | ------------------------------------- |
| update:model-value | Se dispara cuando cambia el valor     | `(value: Date \| [Date, Date]) => void` |
| change             | Se dispara cuando se confirma el cambio de valor | `(value: Date \| [Date, Date]) => void` |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript exportadas por este componente (extraídas automáticamente de `packages/components/date-picker/src/types.ts` y de las fuentes `@lh-ui/share/core/*`; abre cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhDatePickerProps">
<summary><code>LhDatePickerProps</code></summary>

```ts
export interface LhDatePickerProps {
  modelValue?: Date | [Date, Date] | null
  mode?: LhDatePickerMode
  size?: LhComponentSize
  disabled?: boolean
  clearable?: boolean
  placeholder?: string
  format?: string
  readonly?: boolean
  rangeSeparator?: string
  cellClassName?: (date: Date) => string
  popperClass?: string
  /** Props de disposición rápida */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhDatePickerMode">
<summary><code>LhDatePickerMode</code> <sub>(de @lh-ui/share/core/date-picker)</sub></summary>

```ts
/**
 * Modos de DatePicker
 */
export type LhDatePickerMode = 'date' | 'month' | 'year' | 'datetime'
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

const baseDate = ref(new Date(2024, 0, 1))
const disabledDate = ref(new Date(2024, 0, 1))
const formatDate = ref(new Date())
const clearDate = ref(new Date())
const smallDate = ref(new Date())
const mediumDate = ref(new Date())
const largeDate = ref(new Date())
const monthDate = ref(new Date())
const yearDate = ref(new Date(2024, 0, 1))
const dp1 = ref(null)
const dp2 = ref(new Date())
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
