# Filigrane

Filigrane : un motif unitaire (tile) est généré hors écran par canvas sous forme de dataURL, puis répété en image d'arrière-plan par dessus le contenu protégé (`pointer-events:none` + sélection empêchée). Deux modes : texte et image ; côté H5, un MutationObserver assure l'auto-réparation anti-altération. Les calculs de pavage du tile (`computeWatermarkTile`) et les décisions de rendu reposent entièrement sur la logique pure de `@lh-ui/share/core/watermark`.

## Utilisation de base

<DemoBlock title="Filigrane de texte (lignes multiples séparées par \\n)">
<div class="demo-row">
  <LhWatermark content="Famille lh-ui\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>Contenu protégé : déposez ici images, texte ou n'importe quel bloc métier.</p>
      <p class="demo-note">Le filigrane se superpose à cette zone sans bloquer les interactions.</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="Famille lh-ui" :font-size="16" :gap-x="120">
    <div>Contenu protégé</div>
  </LhWatermark>
</template>
```

## Filigrane d'image et plein écran

`image` prend le pas sur `content` ; `fullscreen` couvre la zone d'affichage (positionnement fixed) :

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## API

### Watermark Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| content | Texte du filigrane (lignes multiples séparées par `\n`) ; actif lorsque image n'est pas transmis | `string` | — |
| image | Adresse de l'image du filigrane ; lorsqu'il est transmis, il prime sur content | `string` | — |
| opacity | Opacité d'ensemble (0-1) | `number` | `0.15` |
| rotate | Angle de rotation du motif unitaire (tile) | `number` | `-22` |
| gapX | Espacement horizontal en px | `number` | `100` |
| gapY | Espacement vertical en px (par défaut, reprend gapX) | `number` | — |
| fontSize | Taille de la police du texte en px (par défaut, le jeton watermark.fontSize) | `number` | `14` |
| fontColor | Couleur du texte (par défaut, le jeton color.text.primary) | `string` | — |
| zIndex | Niveau du calque de filigrane (par défaut, zIndex.normal) | `number` | `100` |
| fullscreen | true pour une couverture plein écran ; false pour un positionnement absolu dans le premier parent positionné | `boolean` | `false` |
| disabled | Désactiver le filigrane (aucun rendu du calque) | `boolean` | `false` |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Watermark Slots

| Slot | Description |
| --- | --- |
| default | Contenu protégé (le filigrane se superpose par-dessus) |

### Accessibilité

Le calque de filigrane a `aria-hidden="true"` ; le nœud racine porte `aria-label="Filigrane"`.

<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<style scoped>
.watermark-demo-content {
  min-height: 140px;
  padding: 16px;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  background: #fff;
}
</style>
