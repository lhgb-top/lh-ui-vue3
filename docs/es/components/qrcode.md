# Código QR

Componente de código QR (forma SVG en web): el texto pasa por el codificador propio en JS puro de
`@lh-ui/share/core/qrcode` para generar la matriz de módulos (`encodeQrcode`) y, a continuación,
`qrcodeToSvgPath` la convierte en una cadena de paths de los módulos oscuros que se renderizan
dentro de `<svg>`. **El codificador es propio y en JS puro, sin dependencias de terceros, y admite
por completo v1-40** (modo byte, UTF-8 con caracteres chinos, cuatro niveles de corrección de
errores y selección automática óptima de la máscara). Admite la transmisión del nivel de corrección,
de la versión y de la zona de silencio, así como la personalización de color y tamaño; un `value`
vacío o un texto que supere la capacidad se degradan a un estado vacío (no se renderiza el svg; se
registra con `console.warn`), de modo que ningún error de codificación llega a la capa de
renderizado.

Frontera con `Watermark`: `Watermark` sirve para poner una marca de agua a la página (el código QR
es una de sus capacidades); `Qrcode` es un componente puramente de visualización, sin eventos ni
slots, que solo consume props.

## Uso básico

`value` es el texto a codificar (UTF-8, admite caracteres chinos); `size` controla el tamaño de
renderizado en px (por defecto 120; el viewBox escala de forma proporcional según el número de
módulos + la zona de silencio, de modo que cualquier tamaño se mantiene nítido):

<DemoBlock title="Uso básico">
<div class="demo-row">
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
</script>

<template>
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</template>
```

## Nivel de corrección de errores

`level` tiene cuatro tramos (`L` 7% / `M` 15% / `Q` 25% / `H` 30% de tolerancia); cuanto más alto
sea el nivel, más densa será la matriz para el mismo texto; para el escaneado se recomienda `M` (por
defecto), mientras que para carteles / envases, propensos a ensuciarse, se recomienda `H`:

<DemoBlock title="Nivel de corrección de errores">
<div class="demo-row">
  <LhQrcode :value="text" level="L" />
  <LhQrcode :value="text" level="M" />
  <LhQrcode :value="text" level="Q" />
  <LhQrcode :value="text" level="H" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" level="H" />
```

`version` (1-40; por defecto 0 = selección automática de la versión más pequeña que lo albergue) y
`margin` (número de módulos de la zona de silencio; por defecto 4, el mínimo para que el escaneado
lo reconozca) se pueden transmitir directamente al codificador; para composiciones envolventes se
recomienda mantenerlo en 4 o más.

## Color y tamaño personalizados

`color` sobrescribe el color de primer plano de los módulos (si no se pasa, se usa el token
`--lh-text-primary` / por defecto, un color oscuro); `bgColor` dibuja un rectángulo de fondo (si no
se pasa, es transparente y se usa el token `--lh-bg-color` de la hoja de estilos):

<DemoBlock title="Color y tamaño">
<div class="demo-row">
  <LhQrcode :value="text" color="#2B4C7C" :size="140" />
  <LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
  <LhQrcode :value="text" :size="140" :margin="2" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" color="#2B4C7C" :size="140" />
<LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
```

## API

### Qrcode Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Texto a codificar (UTF-8 admite caracteres chinos; con valor vacío se renderiza el estado vacío) | `string` | `''` |
| level | Nivel de corrección de errores (L 7% / M 15% / Q 25% / H 30% de tolerancia) | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Versión 1-40; 0 = selección automática de la versión más pequeña que lo albergue | `number` | `0` |
| margin | Número de módulos de la zona de silencio (por defecto 4, el mínimo de la especificación) | `number` | `4` |
| color | Color de primer plano de los módulos (si no se pasa, se usa el token lh-qrcode / por defecto, un color oscuro) | `string` | — |
| bgColor | Color de fondo (si no se pasa, no se dibuja el rectángulo de fondo y se usa el token de la hoja de estilos) | `string` | — |
| size | Tamaño de renderizado en px | `number` | `120` |
| label | Nombre accesible | `string` | — |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### Accesibilidad

- El nodo raíz es `role="img"`; el nombre accesible por defecto es «Código QR» y se puede sobrescribir con `label`
- El estado vacío (`value` vacío / degradado por exceso de capacidad) no renderiza el svg; no quedan nodos residuales en el DOM
- Si la codificación falla, se registra con `console.warn` y se degrada a estado vacío, sin lanzar ningún error

**El codificador es propio y en JS puro, sin dependencias de terceros, y admite por completo v1-40.**

<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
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
