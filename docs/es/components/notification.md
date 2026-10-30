# Notificación

Tarjeta de notificación en la esquina superior derecha (configurable en las cuatro esquinas) que alberga mensajes de feedback que requieren cierta permanencia: título / contenido / icono semántico / cerrable / desaparición automática / apilado. API del servicio imperativo (`LhNotification.success(...)`).

## Uso básico

<DemoBlock title="Uso básico">
  <LhButton @click="showBasic">Abrir notificación</LhButton>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNotification } from '@lh-ui/vue3'

const showBasic = () => {
  LhNotification.info({ title: 'Sincronización completada', content: '3 cambios sincronizados en la nube' })
}
</script>

<template>
  <LhButton @click="showBasic">Abrir notificación</LhButton>
</template>
```

```vue options
<script>
import { LhNotification } from '@lh-ui/vue3'

export default {
  methods: {
    showBasic() {
      LhNotification.info({ title: 'Sincronización completada', content: '3 cambios sincronizados en la nube' })
    },
  },
}
</script>

<template>
  <LhButton @click="showBasic">Abrir notificación</LhButton>
</template>
```

## Tipos semánticos

<DemoBlock title="Cuatro tipos semánticos">
  <div class="demo-notification-row">
    <LhButton @click="showInfo">Información</LhButton>
    <LhButton @click="showSuccess">Éxito</LhButton>
    <LhButton @click="showWarning">Advertencia</LhButton>
    <LhButton @click="showDanger">Peligro</LhButton>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNotification } from '@lh-ui/vue3'

const showInfo = () => LhNotification.info({ title: 'Aviso', content: 'Contenido' })
const showSuccess = () => LhNotification.success({ title: 'Éxito', content: 'La copia de seguridad se ha completado' })
const showWarning = () => LhNotification.warning({ title: 'Advertencia', content: 'Espacio de almacenamiento insuficiente' })
const showDanger = () => LhNotification.danger({ title: 'Fallo', content: 'Conexión de red interrumpida' })
</script>

<template>
  <div class="demo-notification-row">
    <LhButton @click="showInfo">Información</LhButton>
    <LhButton @click="showSuccess">Éxito</LhButton>
    <LhButton @click="showWarning">Advertencia</LhButton>
    <LhButton @click="showDanger">Peligro</LhButton>
  </div>
</template>
```

```vue options
<script>
import { LhNotification } from '@lh-ui/vue3'

export default {
  methods: {
    showInfo() {
      LhNotification.info({ title: 'Aviso', content: 'Contenido' })
    },
    showSuccess() {
      LhNotification.success({ title: 'Éxito', content: 'La copia de seguridad se ha completado' })
    },
    showWarning() {
      LhNotification.warning({ title: 'Advertencia', content: 'Espacio de almacenamiento insuficiente' })
    },
    showDanger() {
      LhNotification.danger({ title: 'Fallo', content: 'Conexión de red interrumpida' })
    },
  },
}
</script>

<template>
  <div class="demo-notification-row">
    <LhButton @click="showInfo">Información</LhButton>
    <LhButton @click="showSuccess">Éxito</LhButton>
    <LhButton @click="showWarning">Advertencia</LhButton>
    <LhButton @click="showDanger">Peligro</LhButton>
  </div>
</template>
```

## Posición de aparición

`position` admite las cuatro esquinas.

<DemoBlock title="Posición">
  <div class="demo-notification-row">
    <LhButton @click="showAt('top-right')">Superior derecha</LhButton>
    <LhButton @click="showAt('top-left')">Superior izquierda</LhButton>
    <LhButton @click="showAt('bottom-right')">Inferior derecha</LhButton>
    <LhButton @click="showAt('bottom-left')">Inferior izquierda</LhButton>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNotification } from '@lh-ui/vue3'

const showAt = (position) => {
  LhNotification.info({ title: 'Ejemplo de posición', content: position, duration: 3000, position })
}
</script>

<template>
  <div class="demo-notification-row">
    <LhButton @click="showAt('top-right')">Superior derecha</LhButton>
    <LhButton @click="showAt('top-left')">Superior izquierda</LhButton>
    <LhButton @click="showAt('bottom-right')">Inferior derecha</LhButton>
    <LhButton @click="showAt('bottom-left')">Inferior izquierda</LhButton>
  </div>
</template>
```

```vue options
<script>
import { LhNotification } from '@lh-ui/vue3'

export default {
  methods: {
    showAt(position) {
      LhNotification.info({ title: 'Ejemplo de posición', content: position, duration: 3000, position })
    },
  },
}
</script>

<template>
  <div class="demo-notification-row">
    <LhButton @click="showAt('top-right')">Superior derecha</LhButton>
    <LhButton @click="showAt('top-left')">Superior izquierda</LhButton>
    <LhButton @click="showAt('bottom-right')">Inferior derecha</LhButton>
    <LhButton @click="showAt('bottom-left')">Inferior izquierda</LhButton>
  </div>
</template>
```

## Notificación cliqueable

Al pasar `onClick`, la tarjeta adquiere semántica de botón: puede recibir el foco con Tab y se activa con Enter / Space.

<DemoBlock title="Cliqueable">
  <LhButton @click="showClickable">Notificación con acción</LhButton>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNotification } from '@lh-ui/vue3'

const showClickable = () => {
  LhNotification.info({
    title: 'Nueva versión disponible',
    content: 'Pulsa para ver el registro de cambios',
    duration: 0,
    onClick: () => window.open('#', '_blank'),
  })
}
</script>

<template>
  <LhButton @click="showClickable">Notificación con acción</LhButton>
</template>
```

```vue options
<script>
import { LhNotification } from '@lh-ui/vue3'

export default {
  methods: {
    showClickable() {
      LhNotification.info({
        title: 'Nueva versión disponible',
        content: 'Pulsa para ver el registro de cambios',
        duration: 0,
        onClick: () => window.open('#', '_blank'),
      })
    },
  },
}
</script>

<template>
  <LhButton @click="showClickable">Notificación con acción</LhButton>
</template>
```

## Botón de cierre

`show-close` controla la visibilidad del botón de cierre (visible por defecto); `close-label` personaliza su nombre accesible.

<DemoBlock title="Botón de cierre">
  <LhButton @click="notifyClosable">Mostrar botón de cierre</LhButton>
  <LhButton @click="notifyNoClose">Sin botón de cierre</LhButton>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNotification } from '@lh-ui/vue3'

const notifyClosable = () => LhNotification.info({ title: 'Aviso', content: 'Se puede cerrar manualmente', showClose: true, closeLabel: 'Entendido, cerrar' })
const notifyNoClose = () => LhNotification.info({ title: 'Aviso', content: 'Solo queda esperar el cierre automático', showClose: false })
</script>

<template>
  <LhButton @click="notifyClosable">Mostrar botón de cierre</LhButton>
  <LhButton @click="notifyNoClose">Sin botón de cierre</LhButton>
</template>
```

```vue options
<script>
import { LhNotification } from '@lh-ui/vue3'

export default {
  methods: {
    notifyClosable() {
      LhNotification.info({ title: 'Aviso', content: 'Se puede cerrar manualmente', showClose: true, closeLabel: 'Entendido, cerrar' })
    },
    notifyNoClose() {
      LhNotification.info({ title: 'Aviso', content: 'Solo queda esperar el cierre automático', showClose: false })
    },
  },
}
</script>

<template>
  <LhButton @click="notifyClosable">Mostrar botón de cierre</LhButton>
  <LhButton @click="notifyNoClose">Sin botón de cierre</LhButton>
</template>
```

## API

### LhNotification Props

| Prop | Descripción | Tipo | Predeterminado |
|--------|------|------|--------|
| type | Tipo semántico | `"success" \| "warning" \| "error" \| "info" \| "danger"` | `'info'` |
| title | Título | `string` | — |
| content | Contenido | `string` | — |
| showClose | Si se muestra el botón de cierre | `boolean` | `true` |
| closeLabel | Nombre accesible del botón de cierre (si no se pasa, se toma del paquete de idioma `notification.close`) | `string` | — |
| onClick | Retrollamada al pulsar la tarjeta (al pasarla, la tarjeta se presenta con semántica de button) | `() => void` | — |
| sx | Props de maquetación rápida sx | `LhSxProps` | — |

Métodos del servicio: `LhNotification(options)` / `LhNotification.success/info/warning/danger(options)`, que devuelven un manejador `{ close }`; además `LhNotification.close(id)`, `LhNotification.closeAll()` y `LhNotification.config({ duration, offset, appendTo })`.

### Eventos

| Evento | Descripción | Parámetro |
|--------|------|----------|
| close | Se dispara al pulsar el botón de cierre del mensaje | — |

En el uso imperativo, el cierre (tanto automático como manual) se percibe mediante la retrollamada `onClose` de Options.

### Options

| Prop | Descripción | Tipo | Predeterminado |
|--------|------|------|--------|
| title | Título | `string` | — |
| content | Contenido | `string` | — |
| type | Tipo semántico | `'success' \| 'warning' \| 'error' \| 'info' \| 'danger'` | `'info'` |
| duration | Milisegundos hasta el cierre automático; `0` significa sin cierre automático | `number` | `4500` |
| position | Posición de aparición | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` |
| showClose | Si se muestra el botón de cierre | `boolean` | `true` |
| sx | Props de maquetación rápida sx | `LhSxProps` | — |
| onClick | Retrollamada al pulsar la tarjeta | `() => void` | — |
| onClose | Retrollamada tras el cierre | `() => void` | — |

## Accesibilidad

- El contenedor de cada posición es `role="region"` + `aria-live="polite"`: las notificaciones nuevas se anuncian de forma discreta, sin robar el foco
- Las tarjetas con `onClick` son `role="button"`, pueden recibir el foco con Tab y se activan con Enter / Space
- El botón de cierre lleva `aria-label` (paquete de idioma `notification.close`, se puede sobrescribir con `closeLabel`)
- El desplazamiento del apilado es una transición CSS; la animación respeta `prefers-reduced-motion`

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript que exporta este componente son las siguientes (extraídas automáticamente de `packages/components/notification/src/types.ts` y del código fuente de `@lh-ui/share/core/*`; despliega cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhNotificationOptions">
<summary><code>LhNotificationOptions</code></summary>

```ts
/** Opciones del servicio */
export interface LhNotificationOptions {
  /** Título */
  title: string
  /** Contenido */
  content?: string
  /** Tipo semántico, info por defecto */
  type?: LhNotificationType
  /** Milisegundos hasta el cierre automático; 0 significa sin cierre automático (4500 por defecto) */
  duration?: number
  /** Posición de aparición (top-right por defecto) */
  position?: LhNotificationPosition
  /** Si se muestra el botón de cierre (true por defecto) */
  showClose?: boolean
  /** Props de maquetación rápida sx */
  sx?: LhSxProps
  /** Retrollamada al pulsar la tarjeta (al pasarla, la tarjeta puede recibir el foco y se presenta con semántica de button) */
  onClick?: () => void
  /** Retrollamada tras el cierre (tanto automático como manual) */
  onClose?: () => void
}
```

</details>

<details id="type-LhNotificationHandle">
<summary><code>LhNotificationHandle</code></summary>

```ts
/** Manejador del servicio */
export interface LhNotificationHandle {
  close: () => void
}
```

</details>

<details id="type-LhNotificationConfig">
<summary><code>LhNotificationConfig</code></summary>

```ts
/** Opciones de configuración global por defecto (LhNotification.config) */
export interface LhNotificationConfig {
  duration?: number
  offset?: number
  /** Contenedor de montaje (body por defecto) */
  appendTo?: string | HTMLElement
}
```

</details>

<details id="type-LhNotificationProps">
<summary><code>LhNotificationProps</code></summary>

```ts
/** Props del componente de notificación (renderizado internamente por el servicio; también utilizable de forma declarativa) */
export interface LhNotificationProps {
  type?: LhNotificationType
  title: string
  content?: string
  showClose?: boolean
  /** Nombre accesible del botón de cierre (si no se pasa, se toma del paquete de idioma notification.close) */
  closeLabel?: string
  /** Al pasarla, la tarjeta se puede pulsar */
  onClick?: () => void
  sx?: LhSxProps
}
```

</details>

<details id="type-LhNotificationType">
<summary><code>LhNotificationType</code> <sub>(de @lh-ui/share/core/notification)</sub></summary>

```ts
/** Tipo semántico de la notificación (cuatro tipos, sin loading) */
export type LhNotificationType =
  (typeof LH_TYPES_CONST)[keyof typeof LH_TYPES_CONST]
```

</details>

<details id="type-LhNotificationRecord">
<summary><code>LhNotificationRecord</code> <sub>(de @lh-ui/share/core/notification)</sub></summary>

```ts
/** Registro de una notificación en la cola del servicio */
export interface LhNotificationRecord {
  id: number
  type: LhNotificationType
  title: string
  content: string
  /** Milisegundos hasta el cierre automático; 0 significa sin cierre automático */
  duration: number
  position: LhNotificationPosition
  showClose: boolean
  sx?: LhSxProps
  onClick?: () => void
  onClose?: () => void
}
```

</details>

<details id="type-LhNotificationPosition">
<summary><code>LhNotificationPosition</code> <sub>(de @lh-ui/share/core/notification)</sub></summary>

```ts
/** Posición de aparición de la notificación (cuatro esquinas) */
export type LhNotificationPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
```

</details>

### Constantes

Las constantes públicas que usa este componente son las siguientes (en las columnas «Tipo / Predeterminado» de la tabla de Props puedes pulsar una entrada con el mismo nombre para saltar aquí):

<details id="const-LH_NOTIFICATION_POSITION_CONST">
<summary><code>LH_NOTIFICATION_POSITION_CONST</code> <sub>(de @lh-ui/share/core/notification)</sub></summary>

```ts
/** Constante de posiciones */
export const LH_NOTIFICATION_POSITION_CONST = {
  'top-right': 'top-right',
  'top-left': 'top-left',
  'bottom-right': 'bottom-right',
  'bottom-left': 'bottom-left',
} as const
```

</details>

<details id="const-LH_NOTIFICATION_DURATION_DEFAULT">
<summary><code>LH_NOTIFICATION_DURATION_DEFAULT</code> <sub>(de @lh-ui/share/core/notification)</sub></summary>

```ts
/** Duración por defecto del cierre automático (las notificaciones permanecen más tiempo que los mensajes) */
export const LH_NOTIFICATION_DURATION_DEFAULT = 4500
```

</details>

<details id="const-LH_NOTIFICATION_GAP_DEFAULT">
<summary><code>LH_NOTIFICATION_GAP_DEFAULT</code> <sub>(de @lh-ui/share/core/notification)</sub></summary>

```ts
/** Espaciado del apilado, en px */
export const LH_NOTIFICATION_GAP_DEFAULT = 16
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { LhNotification } from '@lh-ui/vue3'

const showBasic = () => LhNotification.info({ title: 'Sincronización completada', content: '3 cambios sincronizados en la nube' })
const showInfo = () => LhNotification.info({ title: 'Aviso', content: 'Contenido' })
const showSuccess = () => LhNotification.success({ title: 'Éxito', content: 'La copia de seguridad se ha completado' })
const showWarning = () => LhNotification.warning({ title: 'Advertencia', content: 'Espacio de almacenamiento insuficiente' })
const showDanger = () => LhNotification.danger({ title: 'Fallo', content: 'Conexión de red interrumpida' })
const showAt = (position) => {
  LhNotification.info({ title: 'Ejemplo de posición', content: position, duration: 3000, position })
}
const showClickable = () => {
  LhNotification.info({ title: 'Nueva versión disponible', content: 'Pulsa para ver el registro de cambios', duration: 0, onClick: () => {} })
}
const notifyClosable = () => LhNotification.info({ title: 'Aviso', content: 'Se puede cerrar manualmente', showClose: true, closeLabel: 'Entendido, cerrar' })
const notifyNoClose = () => LhNotification.info({ title: 'Aviso', content: 'Solo queda esperar el cierre automático', showClose: false })
</script>

<style>
.demo-notification-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
</style>
