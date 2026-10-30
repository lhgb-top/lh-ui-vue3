# Chargement

Retour visuel de chargement. Trois formes : le masque sous forme de service (`LhLoading.show(...)`, en plein écran ou sur un conteneur donné), la directive `v-loading`, et le graphe rotatif de base `LhSpinner`.

## Masque plein écran sous forme de service

<DemoBlock title="Chargement plein écran">
  <LhButton @click="showFullscreen">Chargement plein écran pendant 2 s</LhButton>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhLoading } from '@lh-ui/vue3'

const showFullscreen = () => {
  const handle = LhLoading.show({ fullscreen: true, lock: true })
  setTimeout(() => handle.close(), 2000)
}
</script>

<template>
  <LhButton @click="showFullscreen">Chargement plein écran pendant 2 s</LhButton>
</template>
```

```vue options
<script>
import { LhLoading } from '@lh-ui/vue3'

export default {
  methods: {
    showFullscreen() {
      const handle = LhLoading.show({ fullscreen: true, lock: true })
      setTimeout(() => handle.close(), 2000)
    },
  },
}
</script>

<template>
  <LhButton @click="showFullscreen">Chargement plein écran pendant 2 s</LhButton>
</template>
```

## Masque sur un conteneur donné

Sans `target`, le masque est plein écran ; avec un sélecteur ou un élément, il recouvre le conteneur (`absolute` sur le plus proche ancêtre positionné ; un conteneur `static` se voit temporairement attribuer `relative`, valeur restaurée à la fermeture).

<DemoBlock title="Chargement local">
  <div
    class="demo-loading-box"
    ref="boxRef"
  >
    <LhButton @click="showBox">Chargement dans le conteneur</LhButton>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhLoading } from '@lh-ui/vue3'

const boxRef = ref<HTMLElement>()

const showBox = () => {
  const handle = LhLoading.show({ target: boxRef.value, text: 'Chargement en cours', lock: true })
  setTimeout(() => handle.close(), 2000)
}
</script>

<template>
  <div
    ref="boxRef"
    class="demo-loading-box"
  >
    <LhButton @click="showBox">Chargement dans le conteneur</LhButton>
  </div>
</template>
```

```vue options
<script>
import { LhLoading } from '@lh-ui/vue3'

export default {
  methods: {
    showBox() {
      const handle = LhLoading.show({ target: this.$refs.boxRef, text: 'Chargement en cours', lock: true })
      setTimeout(() => handle.close(), 2000)
    },
  },
}
</script>

<template>
  <div
    ref="boxRef"
    class="demo-loading-box"
  >
    <LhButton @click="showBox">Chargement dans le conteneur</LhButton>
  </div>
</template>
```

## Directive v-loading

Après `app.use(LhLoading)` (ou l'import complet), la directive `v-loading` est enregistrée et sa visibilité est contrôlée par une valeur booléenne.

```vue composition
<template>
  <div v-loading="busy" class="table-zone">…</div>
  <div v-loading:text="'Texte personnalisé'" :style="busy2 ? 'height:200px' : ''">…</div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const busy = ref(false)
const busy2 = ref(false)
</script>
```

```vue options
<template>
  <div v-loading="busy" class="table-zone">…</div>
  <div v-loading:text="'Texte personnalisé'" :style="busy2 ? 'height:200px' : ''">…</div>
</template>

<script>
export default {
  data() {
    return { busy: false, busy2: false }
  },
}
</script>
```

## LhSpinner

Graphe rotatif de base, utilisable indépendamment (c'est également lui qui s'affiche à l'intérieur du masque sémantique de chargement).

<DemoBlock title="LhSpinner">
  <div class="demo-loading-row">
    <LhSpinner size="small" />
    <LhSpinner size="medium" />
    <LhSpinner size="large" color="#8f9779" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div class="demo-loading-row">
    <LhSpinner size="small" />
    <LhSpinner size="medium" />
    <LhSpinner size="large" color="#8f9779" />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div class="demo-loading-row">
    <LhSpinner size="small" />
    <LhSpinner size="medium" />
    <LhSpinner size="large" color="#8f9779" />
  </div>
</template>
```

## Apparence personnalisée

`text` personnalise le message, `background` définit la couleur du masque, `z-index` contrôle l'ordre d'empilement et `spinner` désactive le graphe rotatif.

<DemoBlock title="Apparence personnalisée">
  <LhButton @click="showStyled">Chargement personnalisé pendant 2 s</LhButton>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhLoading } from '@lh-ui/vue3'

const showStyled = () => {
  const handle = LhLoading.show({
    text: 'Synchronisation des données…',
    background: 'rgba(42, 37, 32, 0.6)',
    zIndex: 4000,
    spinner: false,
  })
  setTimeout(() => handle.close(), 2000)
}
</script>

<template>
  <LhButton @click="showStyled">Chargement personnalisé pendant 2 s</LhButton>
</template>
```

```vue options
<script>
import { LhLoading } from '@lh-ui/vue3'

export default {
  methods: {
    showStyled() {
      const handle = LhLoading.show({
        text: 'Synchronisation des données…',
        background: 'rgba(42, 37, 32, 0.6)',
        zIndex: 4000,
        spinner: false,
      })
      setTimeout(() => handle.close(), 2000)
    },
  },
}
</script>

<template>
  <LhButton @click="showStyled">Chargement personnalisé pendant 2 s</LhButton>
</template>
```

## API

### LhLoadingMask Props

| Prop | Description | Type | Valeur par défaut |
|--------|------|------|--------|
| fullscreen | Plein écran (true lorsque la cible est body) | `boolean` | — |
| text | Message de chargement (par défaut, lit `loading.text` du paquet de langue) | `string` | — |
| background | Couleur de fond du masque (valeur CSS background) | `string` | — |
| zIndex | Niveau d'empilement | `number` | — |
| spinner | Afficher le graphe rotatif | `boolean` | `true` |
| sx | Props de mise en page sx | `LhSxProps` | — |

Service : `LhLoading.show({ target?, text?, background?, lock?, spinner?, sx? })` renvoie `{ close }` ; `app.use(LhLoading)` enregistre la directive `v-loading`.

## Accessibilité

- Le masque utilise `role="status"` + `aria-busy="true"` et le message est annoncé via `aria-label`
- Lorsqu'un conteneur est ciblé et qu'`inert` est disponible (amélioration progressive), le conteneur devient inaccessible au clavier et aux technologies d'assistance, empêchant toute interaction avec les données sous-jacentes
- `lock` verrouille le défilement, restauré à la fermeture ; à la fermeture du masque, le positionnement d'origine du conteneur et l'état du défilement sont rétablis
- L'animation de rotation respecte `prefers-reduced-motion`

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Définitions de types

Ce composant exporte les structures de types TypeScript suivantes (extraites automatiquement de `packages/components/loading/src/types.ts` et des sources `@lh-ui/share/core/*` ; cliquez sur chaque entrée pour déplier la définition complète ; la description des props se trouve dans le tableau Props ci-dessus) :

<details id="type-LhLoadingMaskProps">
<summary><code>LhLoadingMaskProps</code></summary>

```ts
/** Props du masque (rendu interne du service / de la directive) */
export interface LhLoadingMaskProps {
  /** Plein écran (true lorsque la cible est body) */
  fullscreen?: boolean
  /** Message de chargement (par défaut, lit loading.text du paquet de langue) */
  text?: string
  /** Couleur de fond du masque (valeur CSS background) */
  background?: string
  /** Niveau d'empilement */
  zIndex?: number
  /** Afficher le graphe rotatif (true par défaut) */
  spinner?: boolean
  sx?: LhSxProps
}
```

</details>

<details id="type-LhLoadingOptions">
<summary><code>LhLoadingOptions</code> <sub>(provenant de @lh-ui/share/core/loading)</sub></summary>

```ts
/** Options du masque de chargement (partagées par le service et la directive) */
export interface LhLoadingOptions {
  /** Cible de montage : chaîne sélecteur / élément ; plein écran si non renseigné */
  target?: string | HTMLElement
  /** Message de chargement (par défaut, lit loading.text du paquet de langue) */
  text?: string
  /** Couleur de fond du masque (valeur CSS background) */
  background?: string
  /** Verrouiller le défilement (plein écran verrouille body ; cible donnée verrouille le défilement de la cible) */
  lock?: boolean
  /** Afficher le graphe rotatif */
  spinner?: boolean
  sx?: LhSxProps
}
```

</details>

<details id="type-LhLoadingHandle">
<summary><code>LhLoadingHandle</code> <sub>(provenant de @lh-ui/share/core/loading)</sub></summary>

```ts
/** Handle du service */
export interface LhLoadingHandle {
  close: () => void
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import { LhLoading } from '@lh-ui/vue3'

const boxRef = ref<HTMLElement>()

const showFullscreen = () => {
  const handle = LhLoading.show({ lock: true })
  setTimeout(() => handle.close(), 2000)
}

const showBox = () => {
  const handle = LhLoading.show({ target: boxRef.value, text: 'Chargement en cours', lock: true })
  setTimeout(() => handle.close(), 2000)
}
const showStyled = () => {
  const handle = LhLoading.show({
    text: 'Synchronisation des données…',
    background: 'rgba(42, 37, 32, 0.6)',
    zIndex: 4000,
    spinner: false,
  })
  setTimeout(() => handle.close(), 2000)
}
</script>

<style>
.demo-loading-box {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 140px;
  padding: 16px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 8px;
}

.demo-loading-row {
  display: flex;
  align-items: center;
  gap: 16px;
}
</style>
