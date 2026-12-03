# Carrousel

Carrousel horizontal : glissement tactile (double seuil de déplacement / vitesse), lecture automatique (mise en pause au survol et pendant le glissement), mode boucle avec retour au début ou mode avec butée aux extrémités, indicateur en points (dans le flux du document en bas ou en superposition) et flèches sur ordinateur.
Tous les calculs d'index de page reposent sur `@lh-ui/share/core/carousel`.

## Utilisation de base

<DemoBlock title="Utilisation de base (lecture automatique + boucle)">
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Encre</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Danqing</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Gongbi</div>
  </LhCarousel>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCarousel } from '@lh-ui/vue3'
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>Encre</div>
    <div>Danqing</div>
    <div>Gongbi</div>
  </LhCarousel>
</div>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>Encre</div>
    <div>Danqing</div>
    <div>Gongbi</div>
  </LhCarousel>
</div>
</template>
```

## Sans boucle + flèches sur ordinateur + contrôlé

<DemoBlock title="Sans boucle (arrêt aux extrémités) + flèches + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Page 1</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">Page 2</div>
  </LhCarousel>
</div>
<p class="demo-note">Page actuelle : {{ page }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>Page 1</div>
    <div>Page 2</div>
  </LhCarousel>
</div>
<p>Page actuelle : {{ page }}</p>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
  data() {
    return { page: 0 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>Page 1</div>
    <div>Page 2</div>
  </LhCarousel>
</div>
<p>Page actuelle : {{ page }}</p>
</template>
```

## Carousel API

### Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| v-model / modelValue | Index de page actuel (contrôlé ; évolue seul en mode non contrôlé) | `number` | — |
| autoplay | Intervalle de lecture automatique en ms (0 / non renseigné = pas de lecture automatique) | `number` | `0` |
| loop | Boucle avec retour au début | `boolean` | `true` |
| indicator | Forme de l'indicateur | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | Position de l'indicateur | `"bottom" \| "overlay"` | `'bottom'` |
| height | Hauteur en px | `number` | `200` |
| showArrow | Afficher les flèches gauche / droite (ordinateur) | `boolean` | `false` |
| disabled | Désactivé | `boolean` | `false` |
| ariaLabel | Nom accessible (par défaut, annonce du numéro de page) | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Réécriture de l'index de page contrôlé | `(value: number)` |
| change | Changement de page | `(value: number)` |

### Slots

| Slot | Description |
| --- | --- |
| default | Contenu des pages du carrousel (chaque nœud enfant direct est une page) |
| item | Slot nommé par page `{ index }` (au choix, en remplacement de default) |

### Méthodes (via ref)

| Méthode | Description |
| --- | --- |
| prev() / next() | Page précédente / page suivante |
| goTo(index) | Aller à la page indiquée |

### Accessibilité

- L'élément racine porte `role="region"` + `aria-roledescription="carousel"` ; son nom accessible provient d'`ariaLabel` ou du texte d'annonce du numéro de page ; les flèches ←/→ changent de page ; les pages inactives sont `aria-hidden`

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
