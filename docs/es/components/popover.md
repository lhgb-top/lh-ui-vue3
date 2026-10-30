# Popover (cuadro emergente)

Capa emergente de contenido enriquecido: alberga más información que un Tooltip (título, contenido, botones de acción). El disparador se envuelve en el slot por defecto y el contenido emergente se pasa a través del slot `content`. Con disparo por clic, la capa emergente es `role="dialog"` y atrapa el foco; con disparo por suspensión, solo muestra el contenido sin interrumpir el flujo del teclado.

## Uso básico

<DemoBlock title="Disparo por clic">
  <LhPopover title="Aviso de tinta" placement="top">
    <LhButton>Pulsa para abrir</LhButton>
    <template #content>
      <p>Este es un contenido enriquecido; puedes incluir cualquier markup.</p>
    </template>
  </LhPopover>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhPopover title="Aviso de tinta" placement="top">
    <LhButton>Pulsa para abrir</LhButton>
    <template #content>
      <p>Este es un contenido enriquecido; puedes incluir cualquier markup.</p>
    </template>
  </LhPopover>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhPopover title="Aviso de tinta" placement="top">
    <LhButton>Pulsa para abrir</LhButton>
    <template #content>
      <p>Este es un contenido enriquecido; puedes incluir cualquier markup.</p>
    </template>
  </LhPopover>
</template>
```

## Forma de disparo

<DemoBlock title="hover / focus / manual">
  <div class="demo-popover-row">
    <LhPopover trigger="hover" title="Disparo por suspensión" :show-after="0">
      <LhButton>Pasa el cursor sobre mí</LhButton>
      <template #content><p>Mover el puntero hacia la capa emergente no la cierra.</p></template>
    </LhPopover>
    <LhPopover trigger="focus" title="Disparo por foco" :show-after="0">
      <LhInput placeholder="Campo de enfoque" />
      <template #content><p>Se muestra cuando el campo recibe el foco.</p></template>
    </LhPopover>
    <LhPopover v-model:visible="manualVisible" trigger="manual" title="Control manual">
      <LhButton @click="manualVisible = !manualVisible">Conmutador externo</LhButton>
      <template #content><p>La visibilidad la controla por completo el v-model externo.</p></template>
    </LhPopover>
  </div>
</DemoBlock>

```vue composition
<template>
  <!-- Disparo por suspensión -->
  <LhPopover trigger="hover" title="Disparo por suspensión" :show-after="0">
    <LhButton>Pasa el cursor sobre mí</LhButton>
    <template #content><p>Mover el puntero hacia la capa emergente no la cierra.</p></template>
  </LhPopover>
  <!-- Disparo por foco -->
  <LhPopover trigger="focus" title="Disparo por foco" :show-after="0">
    <LhInput placeholder="Campo de enfoque" />
    <template #content><p>Se muestra cuando el campo recibe el foco.</p></template>
  </LhPopover>
  <!-- Control manual -->
  <LhPopover v-model:visible="manualVisible" trigger="manual" title="Control manual">
    <LhButton @click="manualVisible = !manualVisible">Conmutador externo</LhButton>
    <template #content><p>La visibilidad la controla por completo el v-model externo.</p></template>
  </LhPopover>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const manualVisible = ref(false)
</script>
```

```vue options
<template>
  <!-- Disparo por suspensión -->
  <LhPopover trigger="hover" title="Disparo por suspensión" :show-after="0">
    <LhButton>Pasa el cursor sobre mí</LhButton>
    <template #content><p>Mover el puntero hacia la capa emergente no la cierra.</p></template>
  </LhPopover>
  <!-- Disparo por foco -->
  <LhPopover trigger="focus" title="Disparo por foco" :show-after="0">
    <LhInput placeholder="Campo de enfoque" />
    <template #content><p>Se muestra cuando el campo recibe el foco.</p></template>
  </LhPopover>
  <!-- Control manual -->
  <LhPopover v-model:visible="manualVisible" trigger="manual" title="Control manual">
    <LhButton @click="manualVisible = !manualVisible">Conmutador externo</LhButton>
    <template #content><p>La visibilidad la controla por completo el v-model externo.</p></template>
  </LhPopover>
</template>

<script>
export default {
  data() {
    return { manualVisible: false }
  },
}
</script>
```

## Doce posiciones

<DemoBlock title="placement">
  <div class="demo-popover-grid">
    <LhPopover
      v-for="p in placements"
      :key="p"
      :placement="p"
      :title="p"
      trigger="hover"
      :show-after="0"
    >
      <LhButton size="small">{{ p }}</LhButton>
      <template #content><p>Posición: {{ p }}</p></template>
    </LhPopover>
  </div>
</DemoBlock>

```vue composition
<template>
  <LhPopover
    v-for="p in placements"
    :key="p"
    :placement="p"
    :title="p"
    trigger="hover"
    :show-after="0"
  >
    <LhButton size="small">{{ p }}</LhButton>
    <template #content><p>Posición: {{ p }}</p></template>
  </LhPopover>
</template>

<script setup lang="ts">
const placements = [
  'top', 'top-start', 'top-end',
  'bottom', 'bottom-start', 'bottom-end',
  'left', 'left-start', 'left-end',
  'right', 'right-start', 'right-end',
] as const
</script>
```

```vue options
<template>
  <LhPopover
    v-for="p in placements"
    :key="p"
    :placement="p"
    :title="p"
    trigger="hover"
    :show-after="0"
  >
    <LhButton size="small">{{ p }}</LhButton>
    <template #content><p>Posición: {{ p }}</p></template>
  </LhPopover>
</template>

<script>
export default {
  data() {
    return {
      placements: [
        'top', 'top-start', 'top-end',
        'bottom', 'bottom-start', 'bottom-end',
        'left', 'left-start', 'left-end',
        'right', 'right-start', 'right-end',
      ],
    }
  },
}
</script>
```

> Cuando no hay espacio suficiente en la ventana, la capa emergente voltea automáticamente de dirección (flip) y se sujeta en el eje transversal (shift); la posición de la flecha cambia en consecuencia.

## Contenido interactivo anidado

<DemoBlock title="Ejemplo de formulario">
  <LhPopover placement="right" title="Nota rápida">
    <LhButton>Añadir nota</LhButton>
    <template #content>
      <div class="demo-popover-form">
        <LhInput v-model="note" placeholder="Escribe la nota" />
        <LhButton type="primary" @click="saveNote">Guardar</LhButton>
      </div>
    </template>
  </LhPopover>
  <p v-if="saved" class="demo-popover-saved">Guardado: {{ saved }}</p>
</DemoBlock>

```vue composition
<template>
  <LhPopover placement="right" title="Nota rápida">
    <LhButton>Añadir nota</LhButton>
    <template #content>
      <div class="demo-popover-form">
        <LhInput v-model="note" placeholder="Escribe la nota" />
        <LhButton type="primary" @click="saveNote">Guardar</LhButton>
      </div>
    </template>
  </LhPopover>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const note = ref('')
const saved = ref('')
function saveNote() {
  saved.value = note.value
  note.value = ''
}
</script>
```

```vue options
<template>
  <LhPopover placement="right" title="Nota rápida">
    <LhButton>Añadir nota</LhButton>
    <template #content>
      <div class="demo-popover-form">
        <LhInput v-model="note" placeholder="Escribe la nota" />
        <LhButton type="primary" @click="saveNote">Guardar</LhButton>
      </div>
    </template>
  </LhPopover>
</template>

<script>
export default {
  data() {
    return { note: '', saved: '' }
  },
  methods: {
    saveNote() {
      this.saved = this.note
      this.note = ''
    },
  },
}
</script>
```

## Más propiedades

<DemoBlock title="disabled / arrow / width / hideAfter / popperClass / teleportTarget">
  <div class="demo-popover-row">
    <LhPopover disabled title="Deshabilitado">
      <LhButton disabled>Disparador deshabilitado</LhButton>
      <template #content><p>Con disabled, ni el disparador ni la capa emergente responden.</p></template>
    </LhPopover>
    <LhPopover title="Sin flecha" :arrow="false" :show-after="0">
      <LhButton>Sin flecha</LhButton>
      <template #content><p>Con arrow a false no se renderiza la flecha indicadora.</p></template>
    </LhPopover>
    <LhPopover title="Ancho fijo" width="240" :show-after="0">
      <LhButton>Ancho fijo</LhButton>
      <template #content><p>Aquí se ha especificado el ancho de la capa emergente con width: 240px.</p></template>
    </LhPopover>
    <LhPopover title="Ocultar con retardo" :hide-after="800" :show-after="0">
      <LhButton>Ocultar con retardo</LhButton>
      <template #content><p>Tras salir del disparador, tarda 800 ms en cerrarse.</p></template>
    </LhPopover>
    <LhPopover title="Clase personalizada" popper-class="demo-popper-accent" :show-after="0">
      <LhButton>Clase personalizada</LhButton>
      <template #content><p>popperClass se añade al elemento raíz de la capa emergente y sirve para personalizar el estilo.</p></template>
    </LhPopover>
    <LhPopover title="Objetivo de teletransporte" teleport-target="#demo-popover-host" :show-after="0">
      <LhButton>Contenedor Teleport</LhButton>
      <template #content><p>La capa emergente se teletransporta al contenedor de abajo en lugar de a body.</p></template>
    </LhPopover>
  </div>
  <div id="demo-popover-host" class="demo-popover-host">Contenedor Teleport (#demo-popover-host)</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Deshabilitado -->
  <LhPopover disabled title="Deshabilitado">
    <LhButton disabled>Disparador deshabilitado</LhButton>
    <template #content><p>Con disabled, ni el disparador ni la capa emergente responden.</p></template>
  </LhPopover>
  <!-- Sin flecha -->
  <LhPopover title="Sin flecha" :arrow="false" :show-after="0">
    <LhButton>Sin flecha</LhButton>
    <template #content><p>Con arrow a false no se renderiza la flecha indicadora.</p></template>
  </LhPopover>
  <!-- Ancho fijo -->
  <LhPopover title="Ancho fijo" width="240" :show-after="0">
    <LhButton>Ancho fijo</LhButton>
    <template #content><p>Aquí se ha especificado el ancho de la capa emergente con width: 240px.</p></template>
  </LhPopover>
  <!-- Ocultar con retardo -->
  <LhPopover title="Ocultar con retardo" :hide-after="800" :show-after="0">
    <LhButton>Ocultar con retardo</LhButton>
    <template #content><p>Tras salir del disparador, tarda 800 ms en cerrarse.</p></template>
  </LhPopover>
  <!-- Clase personalizada -->
  <LhPopover title="Clase personalizada" popper-class="demo-popper-accent" :show-after="0">
    <LhButton>Clase personalizada</LhButton>
    <template #content><p>popperClass se añade al elemento raíz de la capa emergente y sirve para personalizar el estilo.</p></template>
  </LhPopover>
  <!-- Objetivo de teletransporte -->
  <LhPopover title="Objetivo de teletransporte" teleport-target="#demo-popover-host" :show-after="0">
    <LhButton>Contenedor Teleport</LhButton>
    <template #content><p>La capa emergente se teletransporta al contenedor de abajo en lugar de a body.</p></template>
  </LhPopover>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Deshabilitado -->
  <LhPopover disabled title="Deshabilitado">
    <LhButton disabled>Disparador deshabilitado</LhButton>
    <template #content><p>Con disabled, ni el disparador ni la capa emergente responden.</p></template>
  </LhPopover>
  <!-- Sin flecha -->
  <LhPopover title="Sin flecha" :arrow="false" :show-after="0">
    <LhButton>Sin flecha</LhButton>
    <template #content><p>Con arrow a false no se renderiza la flecha indicadora.</p></template>
  </LhPopover>
  <!-- Ancho fijo -->
  <LhPopover title="Ancho fijo" width="240" :show-after="0">
    <LhButton>Ancho fijo</LhButton>
    <template #content><p>Aquí se ha especificado el ancho de la capa emergente con width: 240px.</p></template>
  </LhPopover>
  <!-- Ocultar con retardo -->
  <LhPopover title="Ocultar con retardo" :hide-after="800" :show-after="0">
    <LhButton>Ocultar con retardo</LhButton>
    <template #content><p>Tras salir del disparador, tarda 800 ms en cerrarse.</p></template>
  </LhPopover>
  <!-- Clase personalizada -->
  <LhPopover title="Clase personalizada" popper-class="demo-popper-accent" :show-after="0">
    <LhButton>Clase personalizada</LhButton>
    <template #content><p>popperClass se añade al elemento raíz de la capa emergente y sirve para personalizar el estilo.</p></template>
  </LhPopover>
  <!-- Objetivo de teletransporte -->
  <LhPopover title="Objetivo de teletransporte" teleport-target="#demo-popover-host" :show-after="0">
    <LhButton>Contenedor Teleport</LhButton>
    <template #content><p>La capa emergente se teletransporta al contenedor de abajo en lugar de a body.</p></template>
  </LhPopover>
</template>
```

<style>
.demo-popper-accent {
  border: 1px solid var(--lh-primary-color);
}
</style>

## Visibilidad controlada

`v-model:visible` controla manualmente la visibilidad de la capa emergente.

<DemoBlock title="Visibilidad controlada">
  <LhPopover v-model:visible="popVisible" title="Capa controlada" trigger="manual">
    <LhButton>{{ popVisible ? 'Cerrar' : 'Abrir' }}</LhButton>
    <template #content><p>Controlada por el botón y por v-model:visible de forma coordinada.</p></template>
  </LhPopover>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const popVisible = ref(false)
</script>

<template>
  <LhPopover v-model:visible="popVisible" title="Capa controlada" trigger="manual">
    <LhButton>{{ popVisible ? 'Cerrar' : 'Abrir' }}</LhButton>
  </LhPopover>
</template>
```

```vue options
<script>
export default {
  data() {
    return { popVisible: false }
  },
}
</script>

<template>
  <LhPopover v-model:visible="popVisible" title="Capa controlada" trigger="manual">
    <LhButton>{{ popVisible ? 'Cerrar' : 'Abrir' }}</LhButton>
  </LhPopover>
</template>
```

## Popover API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| ---- | ---- | ---- | ------ |
| placement | Posición de visualización | `"top" \| "top-start" \| "top-end" \| "bottom" \| "bottom-start" \| "bottom-end" \| "left" \| "left-start" \| "left-end" \| "right" \| "right-start" \| "right-end"` | `'top'` |
| trigger | Forma de disparo | `"click" \| "hover" \| "focus" \| "manual"` | `'click'` |
| title | Título (también se puede usar el slot title) | `string` | — |
| visible | Estado de visualización controlado manualmente (v-model:visible) | `boolean` | — |
| disabled | Si se deshabilita | `boolean` | — |
| arrow | Si se muestra la flecha | `boolean` | `true` |
| width | Ancho de la capa emergente | `string \| number` | — |
| popperClass | Clase personalizada de la capa emergente | `string` | — |
| teleportTarget | Objetivo del Teleport (selector o elemento) | `string \| HTMLElement` | `'body'` |
| showAfter | Retraso antes de mostrar (ms) | `number` | — |
| hideAfter | Retraso antes de ocultar (ms) | `number` | — |
| themeVars | Variables de tema a nivel de componente, prevalecen sobre la configuración de ConfigProvider | `{ [x: string]: string; }` | — |
| bgPattern | Patrón de fondo a nivel de componente, prevalece sobre la configuración de ConfigProvider | `string` | — |
| sx | Props de maquetación rápida sx (se aplican al elemento raíz del disparador) | `LhSxProps` | — |

### Eventos

| Evento | Descripción | Parámetro |
| ---- | ---- | ---- |
| update:visible | Cambio de visibilidad | `(value: boolean)` |
| show | Se dispara tras mostrar | — |
| hide | Se dispara tras ocultar | — |

### Slots

| Slot | Descripción |
| ---- | ---- |
| default | Contenido del disparador |
| title | Título personalizado |
| content | Contenido emergente |

### Métodos

| Método | Descripción |
| ---- | ---- |
| show | Mostrar por programación |
| hide | Ocultar por programación |
| toggle | Alternar por programación |

### Accesibilidad

- Con disparo por clic, la capa emergente es `role="dialog"` + `aria-modal="true"`; el disparador lleva `aria-haspopup` / `aria-expanded`
- Con disparo por clic, el foco se mueve al primer elemento enfocable de la capa emergente; Tab circula dentro de ella y, al cerrar, el foco vuelve al disparador
- Con disparo por suspensión o por foco no se mueve el foco, para no interrumpir la operación con teclado
- Escape cierra y la pulsación fuera de la capa emergente también; si hay título, se relaciona mediante `aria-labelledby`
- El motor de posicionamiento es una función pura propia (flip/shift anti-desbordamiento), sin dependencias de terceros en tiempo de ejecución

> **El disparador que sale de la ventana cierra la capa**: la capa emergente tiene posición `fixed`; cuando el disparador sale de la ventana, la capa deja de seguirlo
> y queda flotando sobre el contenido de la página con un z-index alto. Por eso, sea cual sea la forma de disparo (incluido el modo controlado `manual`),
> al salir el disparador por completo de la ventana el panel se cierra y emite `update:visible` para sincronizar el estado externo.

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript que exporta este componente son las siguientes (extraídas automáticamente de `packages/components/popover/src/types.ts` y del código fuente de `@lh-ui/share/core/*`; despliega cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhPopoverProps">
<summary><code>LhPopoverProps</code></summary>

```ts
/**
 * Props del componente Popover
 */
export interface LhPopoverProps {
  /** Posición de visualización */
  placement?: LhPlacement
  /** Forma de disparo */
  trigger?: LhPopoverTrigger
  /** Título */
  title?: string
  /** Estado de visualización controlado manualmente (v-model:visible) */
  visible?: boolean
  /** Si se deshabilita */
  disabled?: boolean
  /** Si se muestra la flecha */
  arrow?: boolean
  /** Ancho de la capa emergente */
  width?: string | number
  /** Clase personalizada de la capa emergente */
  popperClass?: string
  /** Objetivo del Teleport (selector o elemento, body por defecto) */
  teleportTarget?: string | HTMLElement
  /** Retraso antes de mostrar (ms) */
  showAfter?: number
  /** Retraso antes de ocultar (ms) */
  hideAfter?: number
  /** Variables de tema a nivel de componente, prevalecen sobre la configuración de ConfigProvider */
  themeVars?: Record<string, string>
  /** Patrón de fondo a nivel de componente, prevalece sobre la configuración de ConfigProvider */
  bgPattern?: string
  /** Props de maquetación rápida sx (se aplican al elemento raíz del disparador) */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhPopoverPlacement">
<summary><code>LhPopoverPlacement</code> <sub>(de @lh-ui/share/core/shared/popper)</sub></summary>

```ts
/**
 * Motor de posicionamiento Popper (función pura, sin dependencias de framework)
 *
 * Cálculos geométricos compartidos por las capas emergentes
 * (Tooltip / Popover / Popconfirm / Dropdown, etc.):
 * colocación de 12 posiciones, volteo al desbordar en el eje principal (flip)
 * y sujeción en el eje transversal (shift).
 * Todos los parámetros de entrada son literales rect, sin tocar el DOM;
 * se puede probar directamente con pruebas unitarias.
 */

/** Posición de la capa emergente (dirección + alineación) */
export type LhPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end'
```

</details>

<details id="type-LhPopoverTrigger">
<summary><code>LhPopoverTrigger</code> <sub>(de @lh-ui/share/core/popover (logic.ts))</sub></summary>

```ts
/** Forma de disparo */
export type LhPopoverTrigger = 'click' | 'hover' | 'focus' | 'manual'
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'

const manualVisible = ref(false)
const placements = [
  'top', 'top-start', 'top-end',
  'bottom', 'bottom-start', 'bottom-end',
  'left', 'left-start', 'left-end',
  'right', 'right-start', 'right-end',
] as const
const note = ref('')
const saved = ref('')
function saveNote() {
  if (!note.value) return
  saved.value = note.value
  note.value = ''
}
const popVisible = ref(false)
</script>

<style scoped>
.demo-popover-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
}
.demo-popover-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  width: 100%;
}
.demo-popover-form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 220px;
}
.demo-popover-saved {
  margin-top: 12px;
  color: var(--lh-text-secondary);
}
.demo-popover-host {
  margin-top: 16px;
  width: 100%;
  min-height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px dashed var(--lh-border-color, #d4cfc6);
  border-radius: 6px;
  color: var(--lh-text-secondary);
}
</style>
