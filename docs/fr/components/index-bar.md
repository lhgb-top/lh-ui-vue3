# Barre d’index

Barre d'index façon carnet de contacts : index alphabétique sur la droite + ancrage sur les groupes. Les calculs d'activation du scroll-spy (`resolveActiveIndex`) et de la correspondance tactile (`hitIndexBar`) reposent entièrement sur la logique pure de `@lh-ui/share/core/index-bar` ; cette plateforme ne fournit que la colle mesure DOM + scrollTo.

## Utilisation de base

<DemoBlock title="Barre d'index (cliquer / toucher pour ancrer le groupe)">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
      <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
        <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
      </LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
<p class="demo-note">Index actuel : {{ current }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Alice', 'Antoine'],
  B: ['Bernard', 'Brigitte'],
  C: ['Camille', 'Chloé'],
}

function onSelect(index: string) {
  current.value = index
}
</script>

<template>
  <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
    <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
      <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
    </LhIndexBarGroup>
  </LhIndexBar>
</template>
```

## En-tête collée et surbrillance personnalisée

`sticky` active l'en-tête de groupe collée (activé par défaut), `sticky-offset-top` définit le décalage de l'espace réservé à la barre de navigation, et `highlight-color` personnalise la couleur de surbrillance de l'index actif.

<DemoBlock title="En-tête collée + couleur de surbrillance personnalisée">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['X', 'Y', 'Z']" :sticky-offset-top="0" highlight-color="#c0392b">
      <LhIndexBarGroup index="X"><LhIndexBarItem>Xavier</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="Y"><LhIndexBarItem>Yvette</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="Z"><LhIndexBarItem>Zoé</LhIndexBarItem></LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
</DemoBlock>

## API

### IndexBar Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index-list | Tableau des entrées d'index (A-Z, 26 entrées, par défaut si non transmis ; un tableau vide n'affiche pas de barre latérale) | `string[]` | A-Z |
| sticky | En-tête de groupe ancrée en haut | `boolean` | `true` |
| sticky-offset-top | Décalage de l'ancrage en px (pour l'espace réservé à la barre de navigation) | `number` | `0` |
| highlight-color | Couleur de surbrillance de l'index actif (par défaut, le jeton indexBar.highlightColor) | `string` | — |

### IndexBar Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| select | Clic / toucher d'une entrée d'index de la barre latérale | `index: string` |

### IndexBar Slots

| Slot | Description | Charge utile |
| --- | --- | --- |
| default | Contenu des groupes (couples LhIndexBarGroup / LhIndexBarItem) | — |
| item | Rendu personnalisé des entrées d'index | `{ index }` |

### IndexBarGroup Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index | Clé d'index du groupe (alignée avec une entrée de indexList) | `string` | — |

### IndexBarItem Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| disabled | Désactivé (contraste réduit) | `boolean` | `false` |

### IndexBarItem Slots

| Slot | Description |
| --- | --- |
| default | Contenu de l'entrée |

<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['Alice', 'Antoine'],
  B: ['Bernard', 'Brigitte'],
  C: ['Camille', 'Chloé'],
}

function onSelect(index: string) {
  current.value = index
}
</script>

<style scoped>
.index-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
}
</style>
