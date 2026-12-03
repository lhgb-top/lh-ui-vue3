# NoticeBar

Barre d'annonces défilantes (marquee). Toute la géométrie du défilement
(découpage des lignes, détection du débordement, calcul de la durée à partir
de la vitesse, duplication pour la boucle continue) provient des fonctions
pures de `@lh-ui/share/core/notice-bar` ; la couche de rendu web privilégie
une animation CSS (`@keyframes` translatisant -50 % pour une boucle
continue) et bascule automatiquement sur un pilotage par rAF lorsque
l'animation CSS n'est pas disponible.

## Utilisation de base

`text` est le message (la barre ne défile que si le contenu déborde du
conteneur, sinon elle reste statique à gauche). `mode="none"` force l'arrêt :

<DemoBlock title="Utilisation de base">
  <LhNoticeBar text="Pendant les vacances du Nouvel An lunaire (28 janvier - 4 février), le service client est disponible de 9:00 à 18:00 et les expéditions reprennent le premier jour ouvré suivant." />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Utilisation de base -->
  <LhNoticeBar text="Pendant les vacances, le service client est disponible de 9:00 à 18:00 et les expéditions reprennent ensuite." />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- Utilisation de base -->
  <LhNoticeBar text="Pendant les vacances, le service client est disponible de 9:00 à 18:00 et les expéditions reprennent ensuite." />
</template>
```

## Lignes multiples et vitesse

Lorsque le texte utilise `\n` comme séparateur, les lignes sont jouées l'une
après l'autre : chaque boucle terminée émet `replay` et passe à la ligne
suivante (les lignes vides sont filtrées). `speed` est la vitesse de
défilement en px/s (60 par défaut) et `delay` le délai de la première
lecteur en ms (1000 par défaut) :

<DemoBlock title="Lignes multiples et vitesse">
  <LhNoticeBar
    text="Premièrement : 20 % de remise sur tout lors de la journée des membres\nDeuxièmement : 30 de réduction sur votre première commande\nTroisièmement : des points supplémentaires pour les commandes via l'app"
    :speed="80"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Lignes multiples et vitesse -->
  <LhNoticeBar
    text="Premièrement : 20 % de remise sur tout lors de la journée des membres\nDeuxièmement : 30 de réduction sur votre première commande\nTroisièmement : des points supplémentaires pour les commandes via l'app"
    :speed="80"
  />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- Lignes multiples et vitesse -->
  <LhNoticeBar
    text="Premièrement : 20 % de remise sur tout lors de la journée des membres\nDeuxièmement : 30 de réduction sur votre première commande\nTroisièmement : des points supplémentaires pour les commandes via l'app"
    :speed="80"
  />
</template>
```

## Icône et fermeture

`leftIcon` prend un nom d'icône `lh-icon` (l'icône d'annonce) ; `closeable`
affiche un bouton de fermeture à droite qui émet `close` et démonte la barre
(elle réapparaît lorsque le texte change) :

<DemoBlock title="Icône et fermeture">
  <LhNoticeBar text="Ce site a complété son enregistrement ICP ; voir le pied de page." left-icon="notification" closeable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- Icône et fermeture -->
  <LhNoticeBar text="Ce site a complété son enregistrement ICP ; voir le pied de page." left-icon="notification" closeable />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- Icône et fermeture -->
  <LhNoticeBar text="Ce site a complété son enregistrement ICP ; voir le pied de page." left-icon="notification" closeable />
</template>
```

## API

### NoticeBar Props

| Propriété | Description | Type | Par défaut |
| --- | --- | --- | --- |
| text | Texte de l'annonce (`\n` sépare des lignes jouées l'une après l'autre) | `string` | — |
| mode | Mode de lecture (`roll` marquee / `none` statique) | `'roll' \| 'none'` | `'roll'` |
| speed | Vitesse de défilement (px/s) | `number` | `60` |
| delay | Délai de la première lecture (ms) | `number` | `1000` |
| closeable | Bouton de fermeture à droite | `boolean` | `false` |
| leftIcon | Nom de l'icône d'annonce gauche | `string` | — |
| label | Nom accessible (par défaut « lh-notice-bar ») | `string` | — |
| sx | propriétés de mise en page rapide sx | `LhSxProps` | — |

### NoticeBar Events

| Événement | Description | Callback |
| --- | --- | --- |
| close | Clic sur le bouton de fermeture (la barre se cache) | — |
| replay | Émis à chaque boucle de défilement terminée ; avec plusieurs lignes, passe à la ligne suivante | — |

### Accessibilité

- L'`aria-label` de la racine utilise une étiquette fixe par défaut, surchargeable via `label` ; le texte de l'annonce est le contenu lu par les lecteurs d'écran
- Le bouton de fermeture est un vrai `<button>` dont l'`aria-label` est le mot de la langue pour « fermer »
- Aucun défilement lorsque le contenu ne déborde pas, évitant des animations sans objet

<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>
