# Resaltado

Resaltado de palabras clave: divide el contenido en texto normal y segmentos coincidentes según las
palabras clave (`splitByKeywords`); los segmentos coincidentes se renderizan como
`<mark class="lh-highlight__mark">`. La coincidencia normalizada por mayúsculas/minúsculas (por
defecto), el emparejamiento más largo para palabras superpuestas y el escape de metacaracteres de
expresiones regulares (las palabras clave se tratan como literales) se resuelven íntegramente en la
lógica pura de `@lh-ui/share/core/highlight`, sin ninguna bifurcación visual. Cuando no hay ninguna
coincidencia en todo el contenido, el nodo raíz recibe el modificador `lh-highlight--plain`.

## Uso básico

<DemoBlock title="Resaltado con una / varias palabras clave">
<div class="demo-row">
  <LhHighlight :content="content" keywords="multiplataforma" />
  <LhHighlight :content="content" :keywords="['dos linajes', 'ocho repositorios']" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui es una familia de bibliotecas de componentes multiplataforma, con arquitectura de dos linajes y ocho repositorios'
</script>

<template>
  <LhHighlight :content="content" keywords="multiplataforma" />
  <LhHighlight :content="content" :keywords="['dos linajes', 'ocho repositorios']" />
</template>
```

## Distinción de mayúsculas

Por defecto, la coincidencia normaliza mayúsculas y minúsculas (el texto coincidente se muestra tal
cual); al activar `caseSensitive`, solo se aceptan coincidencias exactas:

<DemoBlock title="Distinción de mayúsculas">
<div class="demo-row">
  <LhHighlight content="Biblioteca de componentes multiplataforma LH-UI lh-ui" keywords="lh-ui" />
  <LhHighlight content="Biblioteca de componentes multiplataforma LH-UI lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## Truncamiento de contenido

Con `maxLength > 0`, primero se trunca el contenido (añadiendo `…`) y luego se divide, de modo que la
posición de los puntos suspensivos es estable y no varía con la distribución de las palabras clave:

<DemoBlock title="Truncamiento maxLength">
<div class="demo-row">
  <LhHighlight :content="content" keywords="multiplataforma" :max-length="10" />
</div>
</DemoBlock>

## Estilo personalizado de los segmentos coincidentes

`highlightClass` / `highlightStyle` se transmiten a cada `mark`:

<DemoBlock title="Clase y estilo en línea">
<div class="demo-row">
  <LhHighlight
    :content="content"
    keywords="multiplataforma"
    highlight-class="custom-mark"
    highlight-style="text-decoration: underline;"
  />
</div>
</DemoBlock>

## Slot de alcance

El slot `highlight` recibe `{ keyword, index, segment }` y permite personalizar el renderizado del
segmento coincidente (sustituye al texto mark por defecto):

<DemoBlock title="Slot de alcance highlight">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['dos linajes', 'ocho repositorios']">
    <template #highlight="{ keyword, index }">
      <b class="custom-hit">[{{ index }}]{{ keyword }}</b>
    </template>
  </LhHighlight>
</div>
</DemoBlock>

```vue
<LhHighlight :content="content" keywords="multiplataforma">
  <template #highlight="{ keyword, index, segment }">
    <b>{{ index }}: {{ keyword }} ({{ segment.text }})</b>
  </template>
</LhHighlight>
```

## API

### Highlight Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido del texto (obligatorio) | `string` | — |
| keywords | Palabras clave a resaltar (una o varias; en coincidencias superpuestas en la misma posición, se toma la más larga) | `string \| string[]` | — |
| caseSensitive | Distingue mayúsculas y minúsculas (por defecto, la coincidencia las normaliza) | `boolean` | `false` |
| highlightClass | Clase añadida al mark | `string` | — |
| highlightStyle | Cadena de estilo en línea del mark | `string` | — |
| maxLength | Longitud máxima del contenido (>0: se trunca añadiendo `…` y luego se divide) | `number` | — |
| highlightLabel | Nombre de accesibilidad (si no se pasa, se toma el resumen de los primeros 40 caracteres del contenido) | `string` | — |
| sx | Props de disposición rápida sx | `LhSxProps` | — |

### Highlight Slots

| Slot | Descripción | Parámetros de alcance |
| --- | --- | --- |
| highlight | Renderizado personalizado del segmento coincidente (sustituye al texto mark por defecto) | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### Accesibilidad

El `aria-label` del nodo raíz procede de `highlightLabel` o del resumen de los primeros 40 caracteres
del contenido; los segmentos coincidentes son elementos semánticos `<mark>`.

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui es una familia de bibliotecas de componentes multiplataforma, con arquitectura de dos linajes, ocho repositorios y diez sites de documentación'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 480px;
}

.demo-row :deep(.custom-mark) {
  text-decoration: underline;
}

.demo-row :deep(.custom-hit) {
  color: var(--lh-danger-color, #D9393B);
}
</style>
