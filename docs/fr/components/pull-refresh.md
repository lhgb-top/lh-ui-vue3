# Actualisation par tirage

Actualisation par tirage vers le bas : machine d'états des gestes pulling → loosing → loading → success ; la conversion de l'amortissement du déplacement (`dampenPull`) et la détection du point haut (`canPull`) reposent entièrement sur la logique pure de `@lh-ui/share/core/pull-refresh`. Les trois plateformes web implémentent les gestes touch à la main ; uniapp / wxapp s'appuient sur le mappage des événements du refresher de scroll-view ; alipay utilise l'API `onPullDownRefresh` au niveau page (usage enregistré au niveau page).

## Utilisation de base

<DemoBlock title="Actualisation par tirage (déclenchement au relâcher + confirmation de réussite)">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">Élément {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }} éléments · {{ times }} actualisation(s) effectuée(s)</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false // mis à false une fois le chargement terminé, retour automatique après la confirmation de réussite
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">Élément {{ item }}</div>
  </LhPullRefresh>
</template>
```

## En-tête personnalisé

Le slot nommé `head` remplace le texte par défaut (paramètre de scope `{ state }`) :

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">Chargement…</span>
    <span v-else>{{ state === 'loosing' ? 'Relâcher pour actualiser' : 'Tirer vers le bas pour actualiser' }}</span>
  </template>
  <div>Contenu</div>
</LhPullRefresh>
```

## Désactivation

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| modelValue | Actualisation en cours (contrôlé, v-model ; le composant parent le remet à false une fois les données chargées) | `boolean` | `false` |
| headHeight | Hauteur de l'en-tête / seuil de déclenchement en px | `number` | `50` |
| pullingText | Indication pendant le tirage (par défaut, le pack de langue pullRefresh.pulling) | `string` | — |
| loosingText | Indication au relâcher (par défaut, le pack de langue pullRefresh.loosing) | `string` | — |
| loadingText | Indication pendant l'actualisation (par défaut, le pack de langue pullRefresh.loading) | `string` | — |
| successText | Confirmation de réussite (par défaut, le pack de langue pullRefresh.success) | `string` | — |
| disabled | Désactiver le tirage vers le bas | `boolean` | `false` |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

## Events

| Événement | Description | Charge utile |
| --- | --- | --- |
| update:modelValue | Changement de l'état d'actualisation (réécriture lors du déclenchement / de la fin de l'actualisation, chemin v-model) | `value: boolean` |
| refresh | Relâcher après un dépassement du seuil en haut : le composant parent remet modelValue=false une fois les données chargées | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la page |
| head | En-tête personnalisé (paramètre de scope `{ state }`) |

## Accessibilité

L'élément racine reflète l'actualisation en cours via `aria-busy`.

## Différences entre plateformes

- Les trois plateformes web : gestes touch (détection automatique de l'ancêtre défilable le plus proche, priorité au défilement lorsque scrollTop n'est pas 0) ; aucune action du glissement à la souris sur ordinateur, pour un déclenchement impératif passez directement `modelValue=true`
- uniapp / wxapp : mappage des événements `refresher-enabled` / `refresher-triggered` du scroll-view (aucun geste écrit à la main)
- alipay : pas de refresher de scroll-view, `onPullDownRefresh` au niveau page (usage enregistré au niveau page)

<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref<number[]>([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false
  }, 800)
}
</script>

<style scoped>
.pull-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.pull-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
