# Panneau flottant

Panneau flottant `fixed` en bas de l'écran : les ancrages (`anchors`) acceptent des valeurs en px et des chaînes `'pourcentage'` (converties en fonction de la hauteur de la zone d'affichage) ; le glissement suit le doigt au niveau de l'en-tête et de la zone de contenu (`contentDraggable`) (`computeDragHeight` + `--dragging` pour couper les transitions) ; au relâcher, l'aimantation se fait sur l'ancrage le plus proche (`resolveSnapIndex`). L'index du palier accepte un `modelValue` contrôlé, avec repli sur un état interne en mode non contrôlé.

## Utilisation de base

Ancrages par défaut `[60, '40%']` (40 % est converti en fonction de la hauteur de la zone d'affichage) ; la poignée de glissement s'aimante entre le palier le plus bas et le plus haut :

<DemoBlock title="Panneau flottant de base">
<LhFloatingPanel>
  <div class="panel-body">Contenu du panneau : glissez vers le haut pour le déployer jusqu'à 40 % de la hauteur de la zone d'affichage</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// Non contrôlé : les paliers sont gérés en interne par le composant, le rappel change fournit l'index du palier
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>Contenu du panneau</div>
  </LhFloatingPanel>
</template>
```

## Palier contrôlé (v-model)

Transmettre `modelValue` passe en mode contrôlé : au relâcher du glissement, seuls `update:modelValue` / `change` sont émis, et le palier est contrôlé par le composant parent ; si ce dernier ne met pas la valeur à jour, le panneau revient à son palier actuel :

<DemoBlock title="Palier contrôlé">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">Palier 2 actuel (40 % de la hauteur de la zone d'affichage)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## Ancrages personnalisés

Les valeurs numériques et les pourcentages peuvent être mélangés ; la conversion, le tri par ordre croissant et la déduplication sont automatiques :

<DemoBlock title="Ancrages personnalisés">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">Trois ancrages : 80px / 30 % / 70 % de la hauteur de la zone d'affichage</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## Slot d'en-tête et options de configuration

Le slot `header` remplace la poignée par défaut (le geste de glissement reste actif sur l'en-tête) ; avec `contentDraggable=false`, seule l'en-tête peut être glissée et la zone de contenu défile normalement ; `safeAreaInsetBottom=false` supprime l'espace de la zone de sécurité en bas ; `disabled` désactive le glissement :

<DemoBlock title="En-tête personnalisé">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">Glissez-moi pour déployer</div>
  </template>
  <div class="panel-body">En-tête glissable uniquement (content-draggable=false)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">Glissez-moi pour déployer</div>
  </template>
  <div>Contenu</div>
</LhFloatingPanel>
```

## API

### FloatingPanel Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| anchors | Tableau des hauteurs d'aimantation (valeurs en px ou chaînes 'pourcentage', avec conversion / tri croissant / déduplication automatiques) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | Index du palier d'aimantation actuel (contrôlé ; état interne si non transmis) | `number` | — |
| contentDraggable | Zone de contenu glissable (si false, seul l'en-tête est glissable) | `boolean` | `true` |
| safeAreaInsetBottom | Espace de la zone de sécurité en bas (modificateur `--safe-area`) | `boolean` | `true` |
| disabled | Désactiver le glissement | `boolean` | `false` |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### FloatingPanel Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Changement de palier d'aimantation (lié à v-model) | `(index: number)` |
| change | Changement de palier après aimantation au relâcher | `(anchorIndex: number)` |
| heightChange | Changement de hauteur du panneau (glissement suivi du doigt + aimantation, deux canaux) | `(height: number)` |

### FloatingPanel Slots

| Slot | Description | Paramètres de scope |
| --- | --- | --- |
| header | Zone de la poignée de glissement (la barre indicatrice `__handle` est rendue par défaut ; le geste de glissement est toujours lié à l'en-tête) | — |
| default | Contenu du panneau | — |

### Accessibilité

L'`aria-label` du nœud racine est généré par `getFloatingPanelAria` (priorité au personnalisé, sinon « panneau flottant, palier i / N ») ; lorsque `disabled` est activé, le modificateur `--disabled` coupe les événements de pointeur.

<script setup lang="ts">
import { LhFloatingPanel } from '@lh-ui/vue3'
</script>

<style scoped>
.panel-body {
  padding: 12px 16px;
  color: var(--lh-text-primary, #1D2129);
}
.custom-handle {
  padding: 8px 16px;
  font-size: 13px;
  color: var(--lh-text-secondary, #4E5969);
}
</style>
