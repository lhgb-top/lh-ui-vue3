# Signature

Composant de canevas de signature manuscrite : forme unifiée sur toutes les plateformes via canvas 2d ; les événements pointer / touch sont normalisés en coordonnées de canevas par `toSignaturePoint` de `@lh-ui/share/core/signature`, puis tracés de manière incrémentale par `drawSmoothSegment` (interpolation au point milieu d'une courbe de Bézier quadratique à partir de trois points adjacents), sans rupture visuelle de la courbe. L'annulation s'appuie sur une pile d'instantanés des traits (`LhSignatureStroke[]`) ; après dépilage, `redrawSnapshot` redessine l'ensemble. Prend en charge la gomme, la ligne de repère, la couleur d'arrière-plan, l'état désactivé et le message d'état vide.

## Utilisation de base

<DemoBlock title="Signature de base">
<LhSignature />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSignature } from '@lh-ui/vue3'

const signatureRef = ref<InstanceType<typeof LhSignature>>()

function handleExport() {
  const dataUrl = signatureRef.value?.toDataURL('image/png')
  console.log(dataUrl)
}
</script>

<template>
  <LhSignature ref="signatureRef" @end="handleExport" />
</template>
```

## Couleur du trait / épaisseur / arrière-plan / ligne de repère

Lorsque `penColor` n'est pas transmis, le repli utilise la couleur sombre du jeton (le canevas ne sait pas résoudre les variables CSS : c'est la couleur de repli `#1D2129` du jeton `--lh-text-primary` qui est prise) ; lorsque `backgroundColor` est défini, le canevas est rempli avec cette couleur et l'image exportée comprend l'arrière-plan ; `guideline` trace un trait pointillé de référence aux 2/3 du canevas :

<DemoBlock title="Personnalisation de l'apparence">
<div class="demo-column">
  <LhSignature pen-color="#D9393B" :line-width="4" />
  <LhSignature background-color="#F5F5F5" guideline :height="160" />
</div>
</DemoBlock>

```vue
<LhSignature pen-color="#D9393B" :line-width="4" />
<LhSignature background-color="#F5F5F5" guideline :height="160" />
```

## Gomme et annulation

`eraser` active le mode gomme : **en l'absence de `backgroundColor`, l'effacement est immédiat par composition `destination-out` ; quand `backgroundColor` est défini, le tracé est recouvert en redessinant avec la couleur d'arrière-plan** (les deux implémentations sont enregistrées dans l'instantané, et le dépilage de l'annulation s'applique aux deux). `disabled` désactive le tracé (ajout du modificateur `--disabled`, la feuille de styles coupe les événements de pointeur) :

<DemoBlock title="Gomme / Annuler / Effacer">
<div class="demo-column">
  <LhSignature eraser />
</div>
</DemoBlock>

```vue
<LhSignature eraser />
```

Appels de méthodes (`defineExpose` sur la `ref`) : `toDataURL(type, quality)` exporte l'image, `clear()` efface le canevas, `undo()` annule le dernier trait, `isEmpty()` teste le vide (instantané vide ou tous les pixels à la couleur d'arrière-plan).

## API

### Signature Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| penColor | Couleur du trait (par défaut, repli sur la couleur sombre du jeton) | `string` | — |
| lineWidth | Épaisseur du trait en px | `number` | `3` |
| backgroundColor | Couleur d'arrière-plan (si définie, le canevas est rempli avec cette couleur et la gomme recouvre en redessinant avec la couleur d'arrière-plan) | `string` | — |
| disabled | Désactiver le tracé | `boolean` | `false` |
| guideline | Ligne de repère (trait pointillé de référence aux 2/3 du canevas) | `boolean` | `false` |
| height | Hauteur du canevas en px | `number` | `200` |
| eraser | Mode gomme (effacement par destination-out ; quand backgroundColor est défini, recouvrement en redessinant avec la couleur d'arrière-plan) | `boolean` | `false` |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Signature Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| start | Début d'un trait (pointerdown) | — |
| signing | Tracé en cours (pointermove), contient le point de trait normalisé | `(point: LhSignaturePoint)` |
| end | Fin d'un trait (pointerup / pointercancel) | — |

### Signature Méthodes (defineExpose)

| Méthode | Description | Paramètre |
| --- | --- | --- |
| toDataURL | Exporter l'image du canevas (encapsulation de canvas.toDataURL) | `(type?: string, quality?: number) => string` |
| clear | Effacer l'instantané et le canevas (arrière-plan / ligne de repère inclus dans le redessin) | — |
| undo | Annuler le dernier trait (dépilage de l'instantané + redessin) | — |
| isEmpty | Indique si le canevas est vide (instantané vide ou tous les pixels à la couleur d'arrière-plan) | `() => boolean` |

### Accessibilité

Le nœud racine est un `role="img"`, dont le nom accessible est fixé à « canevas de signature » ; le message d'état vide (`__placeholder`) a `pointer-events: none` et est `aria-hidden`, afin de ne pas gêner le tracé.

<script setup lang="ts">
import { LhSignature } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
}
</style>
