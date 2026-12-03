# Liste

Liste à défilement avec chargement en bas : la détection de fin de défilement et la machine d'états (idle → loading → finished / error) reposent entièrement sur `@lh-ui/share/core/list` ; le conteneur de défilement est détecté automatiquement (l'ancêtre défilable le plus proche, sinon window), avec une vérification image par image au rythme du rAF. L'indicateur de chargement réutilise le composant spinner.

## Utilisation de base

<DemoBlock title="Utilisation de base (chargement en bas + il n'y en a plus)">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">Commande {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">{{ items.length }} éléments chargés, le défilement en bas déclenche load (8 par page, 20 au total)</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) {
      items.value.push(items.value.length + 1)
    }
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">Commande {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { items: [], loading: false, finished: false, error: false }
  },
  methods: {
    onLoad() {
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">Commande {{ item }}</div>
  </LhList>
</div>
</template>
```

## Erreur et état vide

<DemoBlock title="Échec du chargement (cliquer pour réessayer) et texte d'état vide">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="Aucune commande pour le moment" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">Commande {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">Le premier passage en bas simule un échec (cliquez sur « Cliquer pour réessayer » pour reprendre) ; lorsque les données sont vides, emptyText s'affiche</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)
const attempts = ref(0)

function onFailLoad() {
  attempts.value += 1
  if (attempts.value === 1) {
    failError.value = true
    return
  }
  failFinished.value = true
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="Aucune commande pour le moment" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">Commande {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { failItems: [], failError: false, failFinished: false, attempts: 0 }
  },
  methods: {
    onFailLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.failError = true
        return
      }
      this.failFinished = true
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="Aucune commande pour le moment" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">Commande {{ item }}</div>
  </LhList>
</div>
</template>
```

## List API

### Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| loading | Chargement en cours (passer à true avant de charger les données, à false une fois terminé) | `boolean` | `false` |
| finished | Il n'y en a plus (le texte du pack de langue ou le slot finished est rendu en bas) | `boolean` | `false` |
| error | Échec du chargement (une entrée de réessai est rendue en bas) | `boolean` | `false` |
| offset | Avance du déclencheur de fin de défilement en px | `number` | `100` |
| immediateCheck | Vérifier une fois la fin de défilement juste après le montage | `boolean` | `true` |
| emptyText | Texte de l'état vide (rendu lorsque finished est activé et qu'il n'y a aucun contenu) | `string` | — |
| ariaLabel | Nom accessible | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| load | Fin de défilement atteinte (le composant parent modifie loading / finished après avoir chargé les données) | `[]` |
| update:error | Réécriture lors du clic de réessai (error contrôlé remis à zéro) | `(value: boolean)` |

### Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la liste |
| loading | Indicateur de chargement (spinner par défaut) |
| finished | Texte « il n'y en a plus » (par défaut, le pack de langue `list.finished`) |
| error | Zone d'erreur (par défaut, l'entrée de réessai « échec du chargement, cliquez pour réessayer ») |
| empty | État vide (vide par défaut, emptyText est rendu) |

### Accessibilité

- L'élément racine reflète l'état de chargement via `aria-busy` ; le nom accessible provient d'`ariaLabel`

<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) items.value.push(items.value.length + 1)
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)

function onFailLoad() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    if (!failError.value && !failFinished.value) {
      // Premier passage : échec simulé ; après réessai, des données vides terminent la liste
      failError.value = true
    } else if (!failFinished.value) {
      failError.value = false
      failFinished.value = true
    }
  }, 500)
}
</script>

<style scoped>
.list-demo-scroll {
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.list-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
