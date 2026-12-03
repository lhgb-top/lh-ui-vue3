# Navbar

Barre de navigation supérieure de niveau application : titre central avec
zones d'action gauche / droite (texte et / ou icône). `fixed` la fixe en
haut et `placeholder` évite l'effondrement du contenu. Les décisions de
rendu (affichage de chaque côté, noms de classe, étiquettes aria) proviennent
des fonctions pures de `@lh-ui/share/core/navbar` ; l'étiquette du bouton
gauche pour lecteur d'écran utilise le mot localisé pour « retour ».

Frontière avec `Menu` : `Menu` est un menu de navigation dans la page
(multiniveau / vertical) ; `Navbar` est la barre supérieure façon application
mobile (retour + titre + action).

## Utilisation de base

`title` est le titre central (les côtés utilisent `flex: 1` pour le
centrer ; les textes longs sont tronqués). `leftText` / `rightText`
contrôlent les boutons latéraux et les clics émettent `left-click` /
`right-click` :

<DemoBlock title="Utilisation de base">
  <LhNavbar title="Détail de la commande" left-text="Retour" right-text="Plus" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Utilisation de base -->
  <LhNavbar title="Détail de la commande" left-text="Retour" right-text="Plus" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Utilisation de base -->
  <LhNavbar title="Détail de la commande" left-text="Retour" right-text="Plus" />
</template>
```

## Boutons à icône

`leftIcon` / `rightIcon` prennent un nom d'icône `lh-icon` et peuvent être
combinés avec du texte (l'espacement du bouton vient de la feuille de
styles `--lh-spacing-xs`). Sans texte, l'étiquette du bouton gauche pour
lecteur d'écran revient au mot localisé pour « retour » :

<DemoBlock title="Boutons à icône">
  <LhNavbar title="Messages" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Boutons à icône -->
  <LhNavbar title="Messages" left-icon="arrow-left" right-icon="more" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Boutons à icône -->
  <LhNavbar title="Messages" left-icon="arrow-left" right-icon="more" />
</template>
```

## Sans bordure et slots

`bordered` vaut `true` par défaut (le séparateur inférieur suit les tokens
de design) ; `false` le supprime. Les slots `title` / `left` / `right`
remplacent les props :

<DemoBlock title="Sans bordure et slots">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">Gauche personnalisée</span>
    </template>
    <template #title>Titre personnalisé</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Sans bordure et slots -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>Gauche personnalisée</span>
    </template>
    <template #title>Titre personnalisé</template>
  </LhNavbar>
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- Sans bordure et slots -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>Gauche personnalisée</span>
    </template>
    <template #title>Titre personnalisé</template>
  </LhNavbar>
</template>
```

## Fixée en haut

`fixed` l'ancre en haut de la zone d'affichage (z-index 1000, sous la pile
d'overlays) ; `placeholder` suit `fixed` par défaut et rend un espacement de
même hauteur pour que le contenu ne s'effondre pas :

```vue
<LhNavbar title="Navbar fixée" fixed />
<!-- Forme explicite équivalente : fixed + placeholder -->
<LhNavbar title="Navbar fixée" fixed :placeholder="true" />
```

## API

### Navbar Props

| Propriété | Description | Type | Par défaut |
| --- | --- | --- | --- |
| title | Titre central | `string` | — |
| leftText | Texte du bouton gauche (combinable avec leftIcon) | `string` | — |
| leftIcon | Nom de l'icône gauche | `string` | — |
| rightText | Texte du bouton droit (combinable avec rightIcon) | `string` | — |
| rightIcon | Nom de l'icône droite | `string` | — |
| bordered | Séparateur inférieur | `boolean` | `true` |
| fixed | Fixée en haut | `boolean` | `false` |
| placeholder | Espacement quand fixed (par défaut suit fixed) | `boolean` | — |
| label | Nom accessible (par défaut « lh-navbar ») | `string` | — |
| sx | propriétés de mise en page rapide sx | `LhSxProps` | — |

### Navbar Events

| Événement | Description | Callback |
| --- | --- | --- |
| left-click | Clic sur le bouton gauche (sémantique de retour) | `(event: MouseEvent)` |
| right-click | Clic sur le bouton droit (sémantique d'action) | `(event: MouseEvent)` |

### Navbar Slots

| Slot | Description |
| --- | --- |
| title | Titre central (remplace la prop title) |
| left | Contenu du bouton gauche (son affichage rend la zone gauche ; remplace leftText/leftIcon) |
| right | Contenu du bouton droit (son affichage rend la zone droite ; remplace rightText/rightIcon) |

### Accessibilité

- La racine est un `<nav>` sémantique ; `aria-label` utilise une étiquette fixe par défaut, surchargeable via `label`
- Les boutons latéraux sont de vrais `<button>` ; celui de gauche lit `leftText` ou le mot localisé pour « retour »
- La hauteur suit le token natif de navbar (44 px) avec un contour `focus-visible`

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
