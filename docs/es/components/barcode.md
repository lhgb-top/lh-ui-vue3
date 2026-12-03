# Barcode

Componente de código de barras (forma SVG web): el texto se codifica en un
array de bits de módulos con el codificador puro JS propio de
`@lh-ui/share/core/barcode` (`encodeBarcode`), y `barcodeToSvgPath` lo
convierte en una cadena de path de barras que se renderiza dentro de un
`<svg>` (la misma forma que el componente Qrcode). **El codificador es JS
puro propio, sin dependencias de terceros**: CODE128 (selección automática de
subconjuntos A/B/C más un dígito de control mod 103) y EAN-13 (la entrada de
12 dígitos recibe su dígito de control; la de 13 se valida).

Se admiten la altura de las barras, la zona de silencio, los colores de
frente / fondo y el número legible. Un `value` vacío o una entrada no
codificable (CODE128 no ASCII, un dígito de control EAN13 que no coincide) se
degrada a un estado vacío (no se renderiza el svg, se registra
`console.warn`), de modo que los errores de codificación nunca se propagan a
la capa de renderizado.

## Uso básico

`value` es el contenido a codificar; `type` elige la simbología (por defecto
`CODE128`):

<DemoBlock title="Uso básico">
  <div class="demo-row">
    <LhBarcode value="LH-UI-2026" show-text />
    <LhBarcode value="690123456789" type="EAN13" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- Uso básico -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- Uso básico -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

EAN-13: una entrada de 12 dígitos recibe su dígito de control calculado
(p. ej. `690123456789` se convierte en `6901234567892`); una entrada de 13
dígitos con un dígito de control que no coincide lanza un error y se degrada
al estado vacío.

## Altura y zona de silencio

`height` es la altura de las barras en px (por defecto 64); `margin` es la
zona de silencio izquierda / derecha en módulos (por defecto 10, el mínimo
para un escaneo fiable); `showText` renderiza los dígitos legibles en una
fuente monoespaciada debajo de las barras:

<DemoBlock title="Altura y zona de silencio">
  <div class="demo-row">
    <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
    <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- Altura y zona de silencio -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- Altura y zona de silencio -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

## Colores personalizados

`color` sobrescribe el color de las barras (si no se pasa, el token
`--lh-text-primary`); `bgColor` dibuja un rectángulo de fondo (transparente
si se omite, usando el token de la hoja de estilos):

<DemoBlock title="Colores">
  <div class="demo-row">
    <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
    <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- Colores -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- Colores -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

## API

### Barcode Props

| Propiedad | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| value | Contenido a codificar (EAN13 admite 12 o 13 dígitos) | `string` | `''` |
| type | Simbología | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | Altura de las barras (px) | `number` | `64` |
| margin | Zona de silencio izquierda / derecha (módulos) | `number` | `10` |
| color | Color de frente (barras) | `string` | — |
| bgColor | Color de fondo (espacios) | `string` | — |
| showText | Dígitos legibles debajo de las barras | `boolean` | `false` |
| label | Nombre accesible (por defecto "código de barras") | `string` | — |
| sx | props de layout rápido sx | `LhSxProps` | — |

### Accesibilidad

- La raíz lleva `role="img"` con un nombre accesible que por defecto es "código de barras", sobrescribible con `label`
- El estado vacío (`value` vacío o fallo de codificación) no renderiza el svg ni deja nodos residuales en el DOM
- Los fallos de codificación se registran con `console.warn` y se degradan al estado vacío en lugar de lanzar un error

**El codificador es JS puro propio (datos estándar CODE128 / EAN-13), sin dependencias de terceros.**

<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 640px;
}
</style>
