# Surlignage

Surlignage de mots-clés : le contenu est découpé en texte ordinaire et segments correspondants selon les mots-clés (`splitByKeywords`), chaque segment correspondant étant rendu sous la forme `<mark class="lh-highlight__mark">` ; la normalisation de la casse pour la correspondance (par défaut), la correspondance la plus longue en cas de chevauchement et l'échappement des métacaractères regex (les mots-clés sont traités comme des chaînes littérales) sont toutes prises en charge par la logique pure de `@lh-ui/share/core/highlight`, sans aucune dérive visuelle. Lorsque rien ne correspond, le nœud racine reçoit le modificateur `lh-highlight--plain`.

## Utilisation de base

<DemoBlock title="Surlignage à un / plusieurs mots-clés">
<div class="demo-row">
  <LhHighlight :content="content" keywords="multiplateforme" />
  <LhHighlight :content="content" :keywords="['deux lignées', 'huit dépôts']" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui est une famille de bibliothèques de composants multiplateforme, structurée en deux lignées, avec huit dépôts lancés en parallèle'
</script>

<template>
  <LhHighlight :content="content" keywords="multiplateforme" />
  <LhHighlight :content="content" :keywords="['deux lignées', 'huit dépôts']" />
</template>
```

## Sensibilité à la casse

Par défaut, la correspondance normalise la casse (le texte correspondant est restitué tel quel) ; avec `caseSensitive` activé, seules les correspondances exactes sont prises en compte :

<DemoBlock title="Sensibilité à la casse">
<div class="demo-row">
  <LhHighlight content="LH-UI bibliothèque multiplateforme lh-ui" keywords="lh-ui" />
  <LhHighlight content="LH-UI bibliothèque multiplateforme lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## Troncature du contenu

Lorsque `maxLength > 0`, le contenu est d'abord tronqué (un `…` est ajouté) puis découpé, afin que la position des points de suspension reste stable et ne dérive pas en fonction de la répartition des mots-clés :

<DemoBlock title="Troncature maxLength">
<div class="demo-row">
  <LhHighlight :content="content" keywords="multiplateforme" :max-length="10" />
</div>
</DemoBlock>

## Style personnalisé des segments correspondants

`highlightClass` / `highlightStyle` sont transmis à chaque `mark` :

<DemoBlock title="Classe et style en ligne">
<div class="demo-row">
  <LhHighlight
    :content="content"
    keywords="multiplateforme"
    highlight-class="custom-mark"
    highlight-style="text-decoration: underline;"
  />
</div>
</DemoBlock>

## Slot de scope

Le slot `highlight` reçoit `{ keyword, index, segment }` afin de personnaliser le rendu des segments correspondants (en remplacement du texte mark par défaut) :

<DemoBlock title="Slot de scope highlight">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['deux lignées', 'huit dépôts']">
    <template #highlight="{ keyword, index }">
      <b class="custom-hit">[{{ index }}]{{ keyword }}</b>
    </template>
  </LhHighlight>
</div>
</DemoBlock>

```vue
<LhHighlight :content="content" keywords="multiplateforme">
  <template #highlight="{ keyword, index, segment }">
    <b>{{ index }} : {{ keyword }} ({{ segment.text }})</b>
  </template>
</LhHighlight>
```

## API

### Highlight Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu du texte (obligatoire) | `string` | — |
| keywords | Mots-clés à surligner (un ou plusieurs ; en cas de chevauchement à une même position, c'est la plus longue correspondance qui l'emporte) | `string \| string[]` | — |
| caseSensitive | Sensible à la casse (par défaut, la correspondance normalise la casse) | `boolean` | `false` |
| highlightClass | Classe ajoutée au mark | `string` | — |
| highlightStyle | Chaîne de style en ligne du mark | `string` | — |
| maxLength | Longueur maximale du contenu (>0 : troncature avec ajout de `…`, puis découpage) | `number` | — |
| highlightLabel | Nom accessible (par défaut, résumé des 40 premiers caractères du contenu) | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Highlight Slots

| Slot | Description | Paramètres de scope |
| --- | --- | --- |
| highlight | Rendu personnalisé des segments correspondants (remplace le texte mark par défaut) | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### Accessibilité

L'`aria-label` du nœud racine vaut `highlightLabel` ou le résumé des 40 premiers caractères du contenu ; les segments correspondants sont des éléments `<mark>` sémantiques.

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui est une famille de bibliothèques de composants multiplateforme, structurée en deux lignées, avec huit dépôts lancés en parallèle et dix sites de documentation'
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
