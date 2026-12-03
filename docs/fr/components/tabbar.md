# Tabbar

Barre d'onglets inférieure de niveau application : index de l'onglet actif
(controlé via `modelValue` avec repli sur un état interne), icône / icône
active et badges (dépassement numérique `99+` ou point). Le routage n'est
volontairement pas intégré (`select` + `update:modelValue` sont émis, à
l'application de câbler la navigation).

Le calcul de l'état actif (clamp hors plage), le formatage des badges, les
noms de classe et les étiquettes aria proviennent des fonctions pures de
`@lh-ui/share/core/tabbar`.

## Utilisation de base

`items` contient les entrées d'onglets (`text` est obligatoire ; `icon` /
`activeIcon` sont facultatifs). La démo utilise `:fixed="false"` pour un
rendu en ligne ; dans une vraie application `fixed` ancre la barre en bas de
la zone d'affichage :

<DemoBlock title="Utilisation de base">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'Accueil', icon: 'home' },
  { text: 'Explorer', icon: 'search' },
  { text: 'Profil', icon: 'user' },
]
</script>

<template>
  <!-- Utilisation de base -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'Accueil', icon: 'home' },
        { text: 'Explorer', icon: 'search' },
        { text: 'Profil', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- Utilisation de base -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

À la sélection, le composant émet `update:modelValue` (le nouvel index) et
`select` (l'index de l'entrée active, cohérent avec le contrat des
cinq plateformes) ; lier `v-model` le rend
contrôlé, sinon l'état interne est utilisé :

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## Badges et entrées désactivées

`badge` est un nombre (`>99` affiche `99+`) ou `true` (point) ; `dot` est un
point d'avis qui perd face à `badge` lorsque les deux sont présents ;
`disabled` grise l'entrée et bloque le clic :

<DemoBlock title="Badges et entrées désactivées">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: 'Messages', icon: 'message', badge: 5 },
  { text: 'Tâches', icon: 'task', badge: 120 },
  { text: 'Activité', icon: 'star', dot: true },
  { text: 'Profil', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- Badges et entrées désactivées -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: 'Messages', icon: 'message', badge: 5 },
        { text: 'Tâches', icon: 'task', badge: 120 },
        { text: 'Activité', icon: 'star', dot: true },
        { text: 'Profil', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- Badges et entrées désactivées -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## Fixée en bas et zone de sécurité

`fixed` (par défaut `true`) ancre la barre en bas de la zone d'affichage
(z-index 1050, au-dessus de la navbar et sous la pile d'overlays) ;
`placeholder` (par défaut `true`) rend un espacement de même hauteur pour
que le contenu ne s'effondre pas ; `safeAreaInsetBottom` (par défaut `true`)
ajoute la zone de sécurité sur les écrans à encoche :

```vue
<LhTabbar :items="items" v-model="active" />
<!-- Équivalent aux valeurs par défaut : fixed + placeholder + safe-area-inset-bottom activés -->
```

## API

### Tabbar Props

| Propriété | Description | Type | Par défaut |
| --- | --- | --- | --- |
| modelValue | Index de l'onglet actif (contrôlé ; repli interne si omis) | `number` | — |
| items | Entrées d'onglets | `LhTabbarItem[]` | `() => []` |
| fixed | Fixée en bas | `boolean` | `true` |
| placeholder | Espacement quand fixed | `boolean` | `true` |
| safeAreaInsetBottom | Zone de sécurité inférieure | `boolean` | `true` |
| label | Nom accessible (par défaut « lh-tabbar ») | `string` | — |
| sx | propriétés de mise en page rapide sx | `LhSxProps` | — |

### Tabbar Items

| Propriété | Description | Type | Par défaut |
| --- | --- | --- | --- |
| text | Étiquette de l'onglet | `string` | — |
| icon | Nom de l'icône | `string` | — |
| activeIcon | Icône de l'état actif (retombe sur icon) | `string` | — |
| dot | Point d'avis (exclusif avec badge : badge gagne) | `boolean` | `false` |
| badge | Badge numérique (>99 affiche 99+ ; true dessine un point) | `number \| true` | — |
| disabled | Désactive l'entrée | `boolean` | `false` |

### Tabbar Events

| Événement | Description | Callback |
| --- | --- | --- |
| update:modelValue | Changement d'index actif | `(index: number)` |
| select | Émis au clic sur une entrée non désactivée | `(index: number)` |

### Accessibilité

- Chaque entrée est un vrai `<button>` ; `aria-label` vaut par défaut « {text}, entrée {n} », avec « actuel » devant l'entrée active
- L'entrée active porte `aria-current="true"` ; les entrées désactivées portent l'attribut `disabled`
- Un `modelValue` hors plage est ramené dans la plage valide (clampTabbarIndex de core)

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: 'Accueil', icon: 'home' },
  { text: 'Explorer', icon: 'search' },
  { text: 'Profil', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: 'Messages', icon: 'message', badge: 5 },
  { text: 'Tâches', icon: 'task', badge: 120 },
  { text: 'Activité', icon: 'star', dot: true },
  { text: 'Profil', icon: 'user', disabled: true },
]
</script>
