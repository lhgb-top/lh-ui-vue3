# Progression circulaire

Progression circulaire : le `viewBox` suit `size` avec une mise à l'échelle proportionnelle (fini le canevas fixe de 100×100 de la forme circle du composant progress) ; le rayon, la circonférence et `stroke-dasharray` sont tous calculés par la logique pure de `@lh-ui/share/core/circle-progress` (`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`), sans aucune dérive visuelle. Prend en charge les dégradés (`color` sous forme de tableau), l'angle de départ personnalisé (`startAngle`), le sens antihoraire (`clockwise`), les extrémités du trait (`linecap`) et le formatage du texte (`format`).

## Utilisation de base

<DemoBlock title="Pourcentage contrôlé">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// Composant purement contrôlé : il n'émet aucun événement, le pourcentage est piloté par l'état externe
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## Dégradé

Lorsque `color` est un tableau (au moins 2 éléments), le composant rend un unique `linearGradient` dans les `defs` (id fondé sur l'uid de l'instance, sans collision entre plusieurs instances), dont les extrémités correspondent à celles du tableau :

<DemoBlock title="Anneau de progression en dégradé">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## Sens antihoraire et angle de départ

Avec `clockwise=false`, le svg reçoit en miroir un `scaleX(-1)` ; `startAngle` prend la direction 12 heures comme 0 degré, avec des angles positifs dans le sens horaire (0 = haut, 90 = 3 heures, 180 = bas, 270 = 9 heures) :

<DemoBlock title="Direction et point de départ">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## Texte et couleur de track personnalisés

`format` met en forme le texte par défaut ; le slot par défaut remplace l'ensemble du texte ; `trackColor` transmet la couleur du trait de track (par défaut, le jeton `--lh-bg-color-disabled` est utilisé) :

<DemoBlock title="Texte et track">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `${v}% effectué`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">Progression {{ percentage }} points</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| modelValue | Pourcentage de progression 0-100 (contrôlé, 0 par défaut, automatiquement borné en cas de dépassement) | `number` | `0` |
| size | Dimensions de l'anneau en px (diamètre) | `number` | `120` |
| strokeWidth | Épaisseur du trait en px | `number` | `6` |
| color | Couleur de progression : chaîne unie ou tableau de dégradés (les extrémités du tableau servent de bornes du dégradé dès qu'il compte au moins 2 éléments) | `string \| string[]` | — |
| trackColor | Couleur du track (par défaut, le jeton lh-circle-progress-track est utilisé) | `string` | — |
| clockwise | Sens horaire (true par défaut) | `boolean` | `true` |
| startAngle | Angle de départ (en degrés, 0 = direction 12 heures, positif dans le sens horaire) | `number` | `0` |
| showText | Afficher le texte de pourcentage par défaut | `boolean` | `true` |
| format | Formatage du texte (par défaut, pourcentage entier suivi du signe %) | `LhCircleProgressFormatter` | — |
| linecap | Forme des extrémités du trait (round par défaut) | `LhCircleProgressLinecap` | `'round'` |
| label | Nom accessible | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### CircleProgress Slots

| Slot | Description | Paramètres de scope |
| --- | --- | --- |
| default | Remplace le texte de pourcentage par défaut | `{ percentage: number }` |

### Accessibilité

Le nœud racine est un `role="progressbar"`, avec `aria-valuemin=0` / `aria-valuemax=100` / `aria-valuenow=pourcentage borné` ; `label` sert de nom accessible (sa transmission est recommandée, voire indispensable, en l'absence de texte visible). Le conteneur du texte a `pointer-events: none` afin de ne pas interférer avec les interactions.

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
