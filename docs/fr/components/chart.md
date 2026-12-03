# Graphique

`LhChart` est un composant de graphique développé en interne, sans aucune dépendance tierce : cinq types — courbe, barres, aire, camembert et anneau — reposant sur un moteur de rendu SVG pur, indépendant de tout framework (`@lh-ui/share/core/chart`). Les couleurs des séries passent par les variables CSS `--lh-chart-*`, naturellement unifiées avec les thèmes clair / sombre et les surcharges au niveau composant de `ConfigProvider`. Sa taille représente environ 6 % d'une installation ECharts à la demande.

## Utilisation de base (courbe)

<DemoBlock title="Courbe type=「line」 : étiquettes de catégorie + plusieurs séries">
  <LhChart
    type="line"
    :data="{
      labels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin'],
      series: [
        { name: 'Revenus', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Coûts', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin'],
      series: [
        { name: 'Revenus', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Coûts', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin'],
      series: [
        { name: 'Revenus', data: [30, 60, 45, 80, 65, 95] },
        { name: 'Coûts', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

## Barres et empilement

<DemoBlock title="Barres type=「bar」 : stack active l'empilement, round active les barres arrondies">
  <LhChart
    type="bar"
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Est de la Chine', data: [120, 150, 140, 180] },
        { name: 'Nord de la Chine', data: [80, 95, 110, 130] },
      ],
    }"
  />
  <LhChart
    type="bar"
    stack
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Est de la Chine', data: [120, 150, 140, 180] },
        { name: 'Nord de la Chine', data: [80, 95, 110, 130] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Est de la Chine', data: [120, 150, 140, 180] },
        { name: 'Nord de la Chine', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: 'Est de la Chine', data: [120, 150, 140, 180] },
        { name: 'Nord de la Chine', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

## Aire et courbes lissées

<DemoBlock title="Aire type=「area」+ smooth : Bézier cubique monotone, sans dépassement">
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
      series: [{ name: 'Utilisateurs actifs', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
      series: [{ name: 'Utilisateurs actifs', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
      series: [{ name: 'Utilisateurs actifs', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

## Camembert et anneau

<DemoBlock title="Camembert / anneau type=「pie」「donut」 : utilise la première série ; cliquer sur une entrée de légande masque sa part">
  <LhChart
    type="donut"
    :data="{
      labels: ['Accès direct', 'Moteurs de recherche', 'Liens externes', 'Autres'],
      series: [{ name: 'Source de trafic', data: [335, 310, 234, 135] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['Accès direct', 'Moteurs de recherche', 'Liens externes', 'Autres'],
      series: [{ name: 'Source de trafic', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['Accès direct', 'Moteurs de recherche', 'Liens externes', 'Autres'],
      series: [{ name: 'Source de trafic', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

## États vide et de chargement

<DemoBlock title="loading masque de chargement ; des données vides affichent un état vide de substitution">
  <LhChart
    :loading="true"
    :data="{
      labels: ['Janvier', 'Février'],
      series: [{ name: 'Revenus', data: [30, 60] }],
    }"
  />
  <LhChart :data="{ labels: [], series: [] }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhChart } from '@lh-ui/vue3'

const loading = ref(true)
const data = ref({ labels: [], series: [] })
</script>

<template>
  <LhChart loading :data="data" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { loading: true, data: { labels: [], series: [] } }
  },
}
</script>

<template>
  <LhChart :loading="loading" :data="data" />
</template>
```

## API

### Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type de graphique | `'line' \| 'bar' \| 'area' \| 'pie' \| 'donut'` | `'line'` |
| data | Données du graphique (étiquettes de catégorie + séries ; pie / donut utilisent la première série) | `LhChartData` | — |
| height | Hauteur du canevas en px | `number` | `320` |
| smooth | Lissage des courbes / aires (Bézier monotone, sans dépassement) | `boolean` | `false` |
| stack | Empilement (bar / area uniquement ; les valeurs négatives comptent comme 0) | `boolean` | `false` |
| round | Barres arrondies (bar uniquement) | `boolean` | `false` |
| legend | Légende (cliquer pour afficher / masquer une série) | `boolean` | `true` |
| tooltip | Infobulle au survol (s'aimante à la catégorie) | `boolean` | `true` |
| grid | Quadrillage et étiquettes d'axe | `boolean` | `true` |
| animated | Animation d'entrée (premier rendu uniquement) | `boolean` | `true` |
| precision | Nombre maximal de décimales des valeurs | `number` | `2` |
| innerRadius | Ratio du rayon intérieur du camembert (donut : 0.6 par défaut) | `number` | `0` |
| loading | Masque de chargement | `boolean` | `false` |
| ariaLabel | Nom accessible (par défaut, complété à partir des données) | `string` | — |
| themeVars | Variables de thème au niveau du composant (clés préfixées automatiquement en `--lh-`) | `Record<string, string>` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| legend-change | Émis lors d'un clic sur une entrée de légende basculant la visibilité d'une série | `(legend: { name: string; hidden: boolean }[])` |

### Structure de data

```ts
interface LhChartData {
  /** Étiquettes de catégorie ; par défaut, l'index est utilisé en l'absence d'étiquette */
  labels?: string[]
  /** Séries de données ; pie / donut utilisent la première série */
  series: { name: string; data: number[]; color?: string }[]
}
```

### Accessibilité

- Le nœud racine porte `role="img"` + `aria-label` (en l'absence d'`ariaLabel`, complété par le type de graphique + les noms de série)
- Un tableau de données brutes visuellement masqué (`.lh-chart__sr-table`) est intégré, afin que les lecteurs d'écran puissent lire toutes les valeurs directement
- Les entrées de légende sont des `button` natifs avec `aria-pressed`, utilisables au clavier
- L'animation d'entrée est automatiquement ignorée lorsque le système demande une réduction des animations (`prefers-reduced-motion`)

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->
<!-- lh-types:end -->
