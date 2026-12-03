# QR code

Composant de QR code (forme SVG côté web) : le texte passe par l'encodeur pur JS développé en interne dans `@lh-ui/share/core/qrcode` pour générer la matrice de modules (`encodeQrcode`), ensuite convertie en chaînes de paths de modules sombres par `qrcodeToSvgPath` puis rendue dans un `<svg>`. **L'encodeur est du pur JS développé en interne, sans aucune dépendance tierce, avec une prise en charge complète des versions v1-40** (mode octets, UTF-8 y compris le chinois, quatre niveaux de correction d'erreurs, choix automatique du meilleur masque). Prend en charge la transmission du niveau de correction d'erreurs, de la version et de la zone de repos, ainsi que la personnalisation des couleurs / dimensions ; une `value` vide ou un texte dépassant la capacité est dégradé en état vide (aucun rendu svg, tracé via `console.warn`), afin qu'aucune erreur d'encodage ne remonte jamais jusqu'à la couche de rendu.

Frontière avec `Watermark` : `Watermark` sert à apposer un filigrane sur la page (le filigrane qr est l'une de ses sous-capacités) ; `Qrcode` est un composant d'affichage pur indépendant, sans événement ni slot, qui ne consomme que des props.

## Utilisation de base

`value` est le texte à encoder (UTF-8, chinois pris en charge) ; `size` contrôle la dimension de rendu en pixels (120 par défaut ; le viewBox suit le nombre de modules + la zone de repos avec une mise à l'échelle proportionnelle, sans déformation à aucune taille) :

<DemoBlock title="Utilisation de base">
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

## Niveau de correction d'erreurs

`level` propose quatre paliers (`L` 7 % / `M` 15 % / `Q` 25 % / `H` 30 % de tolérance) ; plus le niveau est élevé, plus la matrice est dense pour un même texte ; `M` est recommandé pour les usages de scan (par défaut), `H` pour les affiches / emballages facilement salis :

<DemoBlock title="Niveau de correction d'erreurs">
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

`version` (1-40, 0 par défaut = choix automatique de la plus petite version capable de tout contenir) et `margin` (nombre de modules de la zone de repos, 4 par défaut, soit le minimum pour la reconnaissance au scan) peuvent être transmis directement à l'encodeur ; dans une mise en page enveloppante, il est recommandé de garder une valeur d'au moins 4.

## Couleurs et dimensions personnalisées

`color` remplace la couleur de premier plan des modules (par défaut, le jeton `--lh-text-primary` / couleur sombre par défaut), `bgColor` dessine un rectangle d'arrière-plan (transparent si non transmis, avec repli sur le jeton `--lh-bg-color` de la feuille de styles) :

<DemoBlock title="Couleurs et dimensions">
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

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Texte à encoder (UTF-8, chinois pris en charge ; une valeur vide affiche l'état vide) | `string` | `''` |
| level | Niveau de correction d'erreurs (L 7 % / M 15 % / Q 25 % / H 30 % de tolérance) | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | Version 1-40 ; 0 = choix automatique de la plus petite version capable de tout contenir | `number` | `0` |
| margin | Nombre de modules de la zone de repos (4 par défaut, minimum de la spec) | `number` | `4` |
| color | Couleur de premier plan des modules (par défaut, le jeton lh-qrcode / couleur sombre par défaut) | `string` | — |
| bgColor | Couleur d'arrière-plan (si non transmis, aucun rectangle d'arrière-plan n'est dessiné, repli sur le jeton de la feuille de styles) | `string` | — |
| size | Dimension de rendu en pixels | `number` | `120` |
| label | Nom accessible | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Accessibilité

- Le nœud racine est un `role="img"`, dont le nom accessible par défaut est « QR code », remplaçable via `label`
- L'état vide (`value` vide / dépassement de capacité dégradé) ne rend pas de svg, aucun nœud ne subsiste dans le DOM
- En cas d'échec de l'encodage, une trace `console.warn` est enregistrée et l'état vide prend le relais, sans lever d'erreur

**L'encodeur est du pur JS développé en interne, sans aucune dépendance tierce, avec une prise en charge complète des versions v1-40.**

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
