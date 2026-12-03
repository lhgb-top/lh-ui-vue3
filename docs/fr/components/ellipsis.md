# Ellipse

Troncature de texte : `line-clamp` CSS multiligne en priorité (le nombre de lignes est piloté par la variable CSS `--lh-ellipsis-rows`), tandis que la troncature centrale `middle` repose sur une coupure JS (`truncateMiddle`, identique sur toutes les plateformes) ; ce composant couvre les cas d'usage « dépliable / repliable, troncature centrale, action personnalisée » (pour une simple troncature, continuez à utiliser l'ellipsis du composant Text). La coupure et les calculs d'état reposent entièrement sur la logique pure de `@lh-ui/share/core/ellipsis`.

## Utilisation de base

<DemoBlock title="Troncature sur une / plusieurs lignes (line-clamp CSS)">
<div class="demo-row">
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui est une famille de bibliothèques de composants multiplateforme, structurée en deux lignées, avec huit dépôts'
</script>

<template>
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</template>
```

## Troncature centrale (middle)

`position="middle"` n'agit que sur une ligne et repose sur une coupure JS qui conserve le début et la fin :

<DemoBlock title="Troncature centrale">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## Dépliable / repliable

`expandable` affiche l'action ; lorsque `expanded` est transmis, l'état est contrôlé (v-model) ; le clic déclenche `change` / `clickAction` / `update:expanded` :

<DemoBlock title="Déplier / replier (non contrôlé + texte de l'action issu du pack de langue)">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## API

### Ellipsis Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Contenu du texte | `string` | — |
| rows | Nombre de lignes affichées à l'état replié (≥1, les valeurs invalides sont ramenées à 1) | `number` | `1` |
| expandable | Dépliable (affiche l'action) | `boolean` | `false` |
| expanded | État déployé (contrôlé ; géré en interne en mode non contrôlé lorsque non transmis) | `boolean` | — |
| actionText | Texte de l'action (par défaut, issu du pack de langue ellipsis.expand/collapse) | `string` | — |
| position | Position de la troncature (`end` / `middle` ; middle n'agit que sur une ligne) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | Nom accessible (par défaut, résumé des 40 premiers caractères du contenu) | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Ellipsis Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:expanded | Changement d'état déployé (réécriture contrôlée) | `expanded: boolean` |
| change | Changement d'état déployé (clic sur l'action) | `expanded: boolean` |
| clickAction | L'action a été cliquée (simultanément à change) | — |

### Accessibilité

L'action est un élément focusable indépendant (`role="button"` + `tabindex="0"`, déclenché par Entrée / Espace), `aria-expanded` se synchronise avec l'état déployé ; le nœud racine reçoit un `aria-label` valant `ellipsisLabel` ou le résumé du contenu.

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui est une famille de bibliothèques de composants multiplateforme, structurée en deux lignées, avec huit dépôts lancés en parallèle et dix sites de documentation.'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
