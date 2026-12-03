# ActionSheet

Menu d'actions inférieur mobile : liste d'`items` (les entrées adjacentes
partageant un `group` sont regroupées, les entrées désactivées sont grisées,
`color: 'danger'` marque une action destructrice), un titre d'en-tête
facultatif et un bouton d'annulation. La visibilité est un `modelValue`
contrôlé (le même contrat que Dialog) ; le masque et la pile d'overlays
réutilisent le système d'overlay du dépôt (Escape ne ferme que la couche
supérieure, verrouillage du défilement, piège de focus).

Le regroupement, la sémantique de désactivation, les décisions de fermeture
par masque et les noms de classe proviennent des fonctions pures de
`@lh-ui/share/core/action-sheet` ; lorsque `cancelText` n'est pas passé,
l'étiquette du bouton d'annulation est tirée du pack de langue.

## Utilisation de base

`items` contient les actions (`name` est obligatoire, `subname` est une
ligne secondaire). Le clic sur une action activée émet `select` (la
référence de l'entrée avec l'index global) puis ferme la fenêtre :

<DemoBlock title="Utilisation de base">
  <LhButton @click="visible1 = true">Ouvrir ActionSheet</LhButton>
  <LhActionSheet v-model="visible1" title="Choisir une action" :items="baseItems" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible = ref(false)
const items = [
  { name: 'Prendre une photo', subname: 'Depuis la caméra' },
  { name: 'Choisir dans l\'album' },
]
</script>

<template>
  <!-- Utilisation de base -->
  <LhButton @click="visible = true">Ouvrir ActionSheet</LhButton>
  <LhActionSheet v-model="visible" title="Choisir une action" :items="items" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'Prendre une photo', subname: 'Depuis la caméra' },
        { name: 'Choisir dans l\'album' },
      ],
    }
  },
}
</script>

<template>
  <!-- Utilisation de base -->
  <LhButton @click="visible = true">Ouvrir ActionSheet</LhButton>
  <LhActionSheet v-model="visible" title="Choisir une action" :items="items" />
</template>
```

## Groupes, désactivation et danger

Les entrées adjacentes partageant un `group` forment une section
(séparateur gris entre sections) ; `disabled` grise l'entrée et inactive le
clic ; `color: 'danger'` utilise le token de danger tandis que toute autre
couleur est appliquée en ligne :

<DemoBlock title="Groupes et action dangereuse">
  <LhButton @click="visible2 = true">Supprimer la photo</LhButton>
  <LhActionSheet
    v-model="visible2"
    :items="groupItems"
    cancel-text="Annuler"
    @select="onSelect"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'
import type { LhActionSheetItem } from '@lh-ui/vue3'

const visible = ref(false)
const items: LhActionSheetItem[] = [
  { name: 'Définir comme fond d\'écran' },
  { name: 'Éditer les marqueurs', group: 'edit' },
  { name: 'Pivoter et recadrer', group: 'edit' },
  { name: 'Supprimer', color: 'danger' },
]

function onSelect(item: LhActionSheetItem, index: number) {
  console.log(item.name, index)
}
</script>

<template>
  <!-- Groupes et action dangereuse -->
  <LhButton @click="visible = true">Supprimer la photo</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="Annuler" @select="onSelect" />
</template>
```

```vue options
<script>
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

export default {
  components: { LhButton, LhActionSheet },
  data() {
    return {
      visible: false,
      items: [
        { name: 'Définir comme fond d\'écran' },
        { name: 'Éditer les marqueurs', group: 'edit' },
        { name: 'Pivoter et recadrer', group: 'edit' },
        { name: 'Supprimer', color: 'danger' },
      ],
    }
  },
  methods: {
    onSelect(item, index) {
      console.log(item.name, index)
    },
  },
}
</script>

<template>
  <!-- Groupes et action dangereuse -->
  <LhButton @click="visible = true">Supprimer la photo</LhButton>
  <LhActionSheet v-model="visible" :items="items" cancel-text="Annuler" @select="onSelect" />
</template>
```

## Comportement de fermeture

Le clic sur le masque (`closeOnClickMask`, par défaut `true`) et la touche
Escape (lorsque cette feuille est la couche supérieure) ferment la feuille
et émettent `update:modelValue` ; le bouton d'annulation émet `cancel`
(passez une chaîne vide pour le masquer) :

```vue
<!-- Ne pas fermer au clic sur le masque (items / annuler / Escape restent actifs) -->
<LhActionSheet v-model="visible" :items="items" :close-on-click-mask="false" />

<!-- Masquer le bouton d'annulation -->
<LhActionSheet v-model="visible" :items="items" cancel-text="" />
```

## API

### ActionSheet Props

| Propriété | Description | Type | Par défaut |
| --- | --- | --- | --- |
| modelValue | Visibilité (contrôlé) | `boolean` | `false` |
| items | Entrées d'actions | `LhActionSheetItem[]` | `() => []` |
| title | Titre d'en-tête | `string` | — |
| cancelText | Étiquette du bouton d'annulation (chaîne vide pour le masquer ; par défaut le mot de la langue pour « annuler ») | `string` | — |
| closeOnClickMask | Fermer au clic sur le masque | `boolean` | `true` |
| safeAreaInsetBottom | Zone de sécurité inférieure | `boolean` | `true` |
| sx | propriétés de mise en page rapide sx (appliquées au panneau) | `LhSxProps` | — |

### ActionSheet Items

| Propriété | Description | Type | Par défaut |
| --- | --- | --- | --- |
| name | Nom de l'action | `string` | — |
| subname | Description secondaire (ligne grise) | `string` | — |
| disabled | Désactive l'entrée (grisée, non cliquable) | `boolean` | `false` |
| color | Couleur du texte (`'danger'` utilise le token de danger ; les autres valeurs sont appliquées en ligne) | `string` | — |
| group | Clé de groupe (les entrées adjacentes de même clé forment un groupe ; sans clé, groupe par défaut) | `string` | — |

### ActionSheet Events

| Événement | Description | Callback |
| --- | --- | --- |
| update:modelValue | Changement de visibilité | `(value: boolean)` |
| select | Émis au clic sur une entrée activée (la feuille se ferme ensuite) | `(item: LhActionSheetItem, index: number)` |
| cancel | Émis au clic sur le bouton d'annulation (la feuille se ferme ensuite) | — |

### Accessibilité

- La racine du panneau porte `role="dialog"` et `aria-modal="true"` ; `aria-label` vient de `title` ou d'une étiquette fixe
- À l'ouverture, le focus est piégé dans le panneau et restitué à la fermeture (même implémentation que Dialog / Drawer)
- Chaque entrée est un vrai `<button>` ; les entrées désactivées portent l'attribut `disabled`

<script setup lang="ts">
import { ref } from 'vue'
import { LhButton, LhActionSheet } from '@lh-ui/vue3'

const visible1 = ref(false)
const baseItems = [
  { name: 'Prendre une photo', subname: 'Depuis la caméra' },
  { name: 'Choisir dans l\'album' },
]
const visible2 = ref(false)
const groupItems = [
  { name: 'Définir comme fond d\'écran' },
  { name: 'Éditer les marqueurs', group: 'edit' },
  { name: 'Pivoter et recadrer', group: 'edit' },
  { name: 'Supprimer', color: 'danger' },
]

function onSelect(item: { name: string }, index: number) {
  console.log(item.name, index)
}
</script>
