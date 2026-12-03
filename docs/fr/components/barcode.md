# Barcode

Composant de code-barres (forme SVG web) : le texte est encodé en un tableau
de bits de modules par l'encodeur pur JS maison de
`@lh-ui/share/core/barcode` (`encodeBarcode`), et `barcodeToSvgPath` le
convertit en une chaîne de path de barres rendue dans un `<svg>` (même forme
que le composant Qrcode). **L'encodeur est du pur JS maison, sans aucune
dépendance tierce** : CODE128 (sélection automatique des sous-ensembles A/B/C
plus une clé de contrôle mod 103) et EAN-13 (calcul de la clé de contrôle
pour une entrée à 12 chiffres, validation pour 13 chiffres).

La hauteur des barres, la zone de silence, les couleurs d'avant-plan /
d'arrière-plan et le chiffre lisible sont pris en charge. Une `value` vide
ou une entrée non encodable (CODE128 non ASCII, clé de contrôle EAN13
incorrecte) dégrade vers un état vide (pas de svg rendu, `console.warn`
journalisé) afin que les erreurs d'encodage ne remontent jamais à la couche
de rendu.

## Utilisation de base

`value` est le contenu à encoder ; `type` choisit la symbologie (par défaut
`CODE128`) :

<DemoBlock title="Utilisation de base">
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
  <!-- Utilisation de base -->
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
  <!-- Utilisation de base -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

EAN-13 : une entrée à 12 chiffres reçoit sa clé de contrôle calculée
(par ex. `690123456789` devient `6901234567892`) ; une entrée à 13 chiffres
dont la clé ne correspond pas lève une erreur et dégrade vers l'état vide.

## Hauteur et zone de silence

`height` est la hauteur des barres en px (64 par défaut) ; `margin` est la
zone de silence gauche / droite en modules (10 par défaut, le plancher pour
un scan fiable) ; `showText` affiche les chiffres lisibles dans une police à
chasse fixe sous les barres :

<DemoBlock title="Hauteur et zone de silence">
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
  <!-- Hauteur et zone de silence -->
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
  <!-- Hauteur et zone de silence -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

## Couleurs personnalisées

`color` surcharge la couleur d'avant-plan des barres (par défaut le token
`--lh-text-primary`) ; `bgColor` dessine un rectangle de fond (transparent
si omis, via le token de la feuille de styles) :

<DemoBlock title="Couleurs">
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
  <!-- Couleurs -->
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
  <!-- Couleurs -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

## API

### Barcode Props

| Propriété | Description | Type | Par défaut |
| --- | --- | --- | --- |
| value | Contenu à encoder (EAN13 accepte 12 ou 13 chiffres) | `string` | `''` |
| type | Symbologie | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | Hauteur des barres (px) | `number` | `64` |
| margin | Zone de silence gauche / droite (modules) | `number` | `10` |
| color | Couleur d'avant-plan (barres) | `string` | — |
| bgColor | Couleur de fond (espaces) | `string` | — |
| showText | Chiffres lisibles sous les barres | `boolean` | `false` |
| label | Nom accessible (par défaut « code-barres ») | `string` | — |
| sx | propriétés de mise en page rapide sx | `LhSxProps` | — |

### Accessibilité

- La racine porte `role="img"` avec un nom accessible par défaut « code-barres », surchargeable via `label`
- L'état vide (`value` vide ou échec d'encodage) ne rend pas de svg et ne laisse aucun nœud résiduel dans le DOM
- Les échecs d'encodage sont journalisés via `console.warn` et dégradent vers l'état vide au lieu de lever une erreur

**L'encodeur est du pur JS maison (données standard CODE128 / EAN-13), sans aucune dépendance tierce.**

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
