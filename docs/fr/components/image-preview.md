# Aperçu d’image

Composant d'aperçu d'image en plein écran (forme dessinée à la main côté web) : le nœud racine est un overlay d'ombre téléporté (`Teleport`) sur `body`, l'index est contrôlé via `v-model` (`-1` / non transmis = fermé) ; la navigation en boucle, l'indicateur d'index, le zoom à la molette, le déplacement par glissement en mode zoomé, le parcours horizontal en mode taille d'origine et les opérations au clavier sont pris en charge. Les calculs d'index, le bornage du zoom, les limites du déplacement, les textes et les labels d'accessibilité sont tous effectués par la logique pure de `@lh-ui/share/core/image-preview` (`resolveImagePreviewIndex` / `clampScale` / `clampPan` / `getImagePreviewIndexText`) ; ce composant ne contient que la colle réactive et la liaison des gestes.

Frontière avec la visionneuse intégrée au composant `Image` : `preview` + `preview-src-list` de `Image` est une forme intégrée légère de type « clic sur l'image pour l'afficher » (zoom / rotation via les boutons de la barre d'outils, sans index `v-model`) ; `ImagePreview` est une couche d'aperçu contrôlée indépendante, qui détient sa propre liste d'images et son index courant, adaptée aux listes / mises en page en cascade où « l'image n'est pas rendue dans la page ». Les deux sont indépendants l'un de l'autre : choisissez selon le cas d'usage, ou remplacez l'entrée d'aperçu de `Image` par `ImagePreview` (en gérant vous-même `@click` et `images`).

## Utilisation de base

Deux modes de pilotage : liaison de l'index via `v-model` (l'ouverture / fermeture est contrôlée par l'état externe), ou récupération d'une `ref` pour appeler `open()` / `close()` (avec repli sur l'état interne du composant, utilisable même sans liaison).

<DemoBlock title="Index contrôlé">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">Ouvrir la première</LhButton>
  <LhButton size="small" @click="index = 2">Ouvrir la troisième</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / non transmis = fermé ; >= 0 est l'index courant
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">Ouvrir la première</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="Appel de méthodes">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">Méthode open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">Méthode open(2)</LhButton>
</div>
<LhImagePreview ref="preview" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="preview?.open(0)">Méthode open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## Gestes et clavier

- **Zoom à la molette** : faites tourner la molette au-dessus de l'image pour zoomer (pas besoin de la combinaison Ctrl), dans la plage `minZoom`–`maxZoom` (1–3 par défaut), borné par `clampScale`
- **Déplacement par glissement** : lorsque `scale > 1`, maintenez et faites glisser pour déplacer l'image, avec repli sur `clampPan` pour les limites (aucun bord noir n'apparaît) ; au relâcher, un retour élastique s'effectue selon `swipeDuration`
- **Parcours horizontal** : lorsque `scale == 1`, un glissement latéral de plus de 50px passe à l'image précédente / suivante ; en mode étroit (≤768px), les flèches de navigation disparaissent automatiquement et laissent la place aux gestes
- **Clavier** : pendant l'ouverture, `←` / `→` naviguent, `Escape` ferme (écoute au niveau de la fenêtre, utilisable même si le focus n'est pas dans le composant)
- La fermeture par clic sur l'overlay peut être désactivée via `closeOnPressOverlay`

<DemoBlock title="En boucle et sans boucle">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">Ouvrir (en boucle)</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">Ouvrir (sans boucle)</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## API

### ImagePreview Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| images | Liste des adresses des images (les valeurs vides sont automatiquement filtrées) | `string[]` | — |
| modelValue | Index actuel (contrôlé ; -1 ou non transmis = fermé) | `number` | — |
| loop | Navigation en boucle (true par défaut) | `boolean` | `true` |
| showIndex | Afficher l'indicateur d'index (true par défaut) | `boolean` | `true` |
| swipeDuration | Durée de l'animation de glissement en ms (300 par défaut) | `number` | `300` |
| closeOnPressOverlay | Fermer au clic sur l'overlay (true par défaut) | `boolean` | `true` |
| showClose | Afficher le bouton de fermeture sur ordinateur (true par défaut) | `boolean` | `true` |
| minZoom | Zoom minimal (1 par défaut) | `number` | `1` |
| maxZoom | Zoom maximal (3 par défaut) | `number` | `3` |
| label | Nom accessible (« aperçu d'image, i / N » par défaut) | `string` | — |

### ImagePreview Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Réécriture de l'index actuel (état fermé `-1` inclus) | `(index: number)` |
| change | Émis lors d'un changement d'index par interaction utilisateur (ouverture / précédent / suivant / glissement / clavier) | `(index: number)` |
| close | Émis à la fermeture | — |

### ImagePreview Méthodes

Les méthodes exposées par le composant peuvent être appelées via `ref` :

| Méthode | Description | Paramètre |
| --- | --- | --- |
| open | Ouvrir l'aperçu (index normalisé par le core : modulo en boucle, borné aux extrémités sans boucle ; 0 par défaut) | `(index?: number)` |
| close | Fermer l'aperçu (l'index passe à `-1` et `close` est émis) | — |

### Accessibilité

- Le nœud racine est un `role="dialog"` + `aria-modal="true"`, dont le nom accessible par défaut est « aperçu d'image, i / N », remplaçable via `label`
- Les boutons de fermeture et de navigation possèdent tous un `aria-label` (fermer / précédent / suivant)
- Accessible au clavier : `←` / `→` pour naviguer, `Escape` pour fermer, sans avoir à cibler l'intérieur du composant
- À l'état fermé, aucune image n'est rendue (`v-if`), aucun nœud média ne subsiste dans le DOM

<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const index = ref(-1)
const loopIndex = ref(-1)
const noloopIndex = ref(-1)
const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}
</style>
