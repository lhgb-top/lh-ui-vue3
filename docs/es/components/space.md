# Espaciado

Contenedor de maquetación que aporta un espaciado uniforme a los componentes hijos, implementado sobre el `gap` nativo de CSS. Es un contenedor de maquetación puro (`role="presentation"`) y no participa en el árbol de accesibilidad.

## Uso básico

<DemoBlock title="Espaciado horizontal">
  <LhSpace>
    <LhButton>Botón 1</LhButton>
    <LhButton>Botón 2</LhButton>
    <LhButton>Botón 3</LhButton>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSpace>
    <LhButton>Botón 1</LhButton>
    <LhButton>Botón 2</LhButton>
    <LhButton>Botón 3</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSpace>
    <LhButton>Botón 1</LhButton>
    <LhButton>Botón 2</LhButton>
    <LhButton>Botón 3</LhButton>
  </LhSpace>
</template>
```

## Espaciado vertical

<DemoBlock title="Espaciado vertical">
  <LhSpace direction="vertical">
    <LhButton>Botón 1</LhButton>
    <LhButton>Botón 2</LhButton>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhSpace direction="vertical">
    <LhButton>Botón 1</LhButton>
    <LhButton>Botón 2</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhSpace direction="vertical">
    <LhButton>Botón 1</LhButton>
    <LhButton>Botón 2</LhButton>
  </LhSpace>
</template>
```

## Tamaño del espaciado

Las tres preset mapean a los tokens de tema `--lh-spacing-*`; también se admite un número de píxeles o un array `[horizontal, vertical]`.

<DemoBlock title="Tamaño del espaciado">
  <div class="demo-space-sizes">
    <LhSpace size="small"><LhButton>small</LhButton><LhButton>small</LhButton></LhSpace>
    <LhSpace size="medium"><LhButton>medium</LhButton><LhButton>medium</LhButton></LhSpace>
    <LhSpace size="large"><LhButton>large</LhButton><LhButton>large</LhButton></LhSpace>
    <LhSpace :size="8"><LhButton>8px</LhButton><LhButton>8px</LhButton></LhSpace>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- preset small -->
  <LhSpace size="small">
    <LhButton>small</LhButton>
    <LhButton>small</LhButton>
  </LhSpace>
  <!-- preset medium -->
  <LhSpace size="medium">
    <LhButton>medium</LhButton>
    <LhButton>medium</LhButton>
  </LhSpace>
  <!-- preset large -->
  <LhSpace size="large">
    <LhButton>large</LhButton>
    <LhButton>large</LhButton>
  </LhSpace>
  <!-- Píxeles personalizados: 8 -->
  <LhSpace :size="8">
    <LhButton>8px</LhButton>
    <LhButton>8px</LhButton>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- preset small -->
  <LhSpace size="small">
    <LhButton>small</LhButton>
    <LhButton>small</LhButton>
  </LhSpace>
  <!-- preset medium -->
  <LhSpace size="medium">
    <LhButton>medium</LhButton>
    <LhButton>medium</LhButton>
  </LhSpace>
  <!-- preset large -->
  <LhSpace size="large">
    <LhButton>large</LhButton>
    <LhButton>large</LhButton>
  </LhSpace>
  <!-- Píxeles personalizados: 8 -->
  <LhSpace :size="8">
    <LhButton>8px</LhButton>
    <LhButton>8px</LhButton>
  </LhSpace>
</template>
```

## Ajuste de línea y alineación

<DemoBlock title="Ajuste de línea">
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">Etiqueta {{ n }}</LhTag>
  </LhSpace>
</DemoBlock>

`alignment` controla la alineación de los elementos hijos: por defecto al centro, y se puede cambiar a alineación al inicio o al final.

<DemoBlock title="Alineación">
  <LhSpace alignment="start">
    <LhButton>alineación start</LhButton>
    <span style="height: 48px; line-height: 48px">Contenido más alto</span>
  </LhSpace>
  <LhSpace alignment="end">
    <LhButton>alineación end</LhButton>
    <span style="height: 48px; line-height: 48px">Contenido más alto</span>
  </LhSpace>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Permitir ajuste de línea -->
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">Etiqueta {{ n }}</LhTag>
  </LhSpace>
  <!-- Alineación start -->
  <LhSpace alignment="start">
    <LhButton>alineación start</LhButton>
    <span style="height: 48px; line-height: 48px">Contenido más alto</span>
  </LhSpace>
  <!-- Alineación end -->
  <LhSpace alignment="end">
    <LhButton>alineación end</LhButton>
    <span style="height: 48px; line-height: 48px">Contenido más alto</span>
  </LhSpace>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Permitir ajuste de línea -->
  <LhSpace wrap>
    <LhTag v-for="n in 12" :key="n">Etiqueta {{ n }}</LhTag>
  </LhSpace>
  <!-- Alineación start -->
  <LhSpace alignment="start">
    <LhButton>alineación start</LhButton>
    <span style="height: 48px; line-height: 48px">Contenido más alto</span>
  </LhSpace>
  <!-- Alineación end -->
  <LhSpace alignment="end">
    <LhButton>alineación end</LhButton>
    <span style="height: 48px; line-height: 48px">Contenido más alto</span>
  </LhSpace>
</template>
```

## Space API

### Props

| Prop | Descripción | Tipo | Predeterminado |
| ---- | ---- | ---- | ------ |
| direction | Dirección de disposición | `"horizontal" \| "vertical"` | `'horizontal'` |
| size | Espaciado: preset / número de píxeles / `[horizontal, vertical]` | `number \| "small" \| "medium" \| "large" \| [number, number]` | `'medium'` |
| wrap | Si se permite el ajuste de línea (solo en dirección horizontal) | `boolean` | `true` |
| alignment | Alineación | `"start" \| "center" \| "end" \| "baseline"` | `'start'` |
| sx | Props de maquetación rápida (p. ej. `{ mt: 2 }`), se fusionan con los estilos en línea y su prioridad es mayor que la de `alignment` | `LhSxProps` | — |

### Accesibilidad

- El contenedor es un elemento de maquetación puro con `role="presentation"` y no intercepta el foco
- El espaciado se basa en el `gap` nativo de CSS, sin envoltorios DOM sobre los elementos hijos

<style scoped>
.demo-space-sizes {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Definiciones de tipos

Las estructuras de tipos TypeScript que exporta este componente son las siguientes (extraídas automáticamente de `packages/components/space/src/types.ts` y del código fuente de `@lh-ui/share/core/*`; despliega cada entrada para ver la definición completa; la descripción de los atributos está en la tabla de Props de arriba):

<details id="type-LhSpaceProps">
<summary><code>LhSpaceProps</code></summary>

```ts
export interface LhSpaceProps {
  /** Dirección de disposición */
  direction?: 'horizontal' | 'vertical'
  /** Espaciado: preset / número de píxeles / [horizontal, vertical] */
  size?: LhSpaceSizeInput
  /** Si se permite el ajuste de línea (solo en dirección horizontal) */
  wrap?: boolean
  /** Alineación */
  alignment?: LhSpaceAlignment
  /** Props de maquetación rápida sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhSpaceSizeInput">
<summary><code>LhSpaceSizeInput</code> <sub>(de @lh-ui/share/core/space)</sub></summary>

```ts
/**
 * Espaciado normalizado: el preset mapea al token de spacing, un número se interpreta como px
 */
export type LhSpaceSizeInput = 'small' | 'medium' | 'large' | number | [number, number]
```

</details>

<details id="type-LhSpaceAlignment">
<summary><code>LhSpaceAlignment</code> <sub>(de @lh-ui/share/core/space)</sub></summary>

```ts
/** Alineación del espaciado */
export type LhSpaceAlignment = 'start' | 'center' | 'end' | 'baseline'
```

</details>

<!-- lh-types:end -->
