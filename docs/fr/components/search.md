# Recherche

Champ de recherche : une enveloppe à sémantique de recherche autour de l'input (forme + touche de recherche + annulation). Le déclenchement anti-rebond (plusieurs saisies dans la fenêtre sont fusionnées en un seul `update:modelValue`), la détection de la touche de recherche (Enter / confirm-type des mini-programmes), les noms de classe et l'affichage de l'effacement reposent entièrement sur la logique pure de `@lh-ui/share/core/search` ; le bouton d'effacement réutilise le rendu visuel `__clear` de l'input.

## Utilisation de base

<DemoBlock title="Utilisation de base (réécriture anti-rebond + soumission via Enter)">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value" placeholder="Saisissez un mot-clé" :aria-label="'Rechercher un produit'" @search="onSearch" @clear="onClear">
    </LhSearch>
  </div>
  <p class="demo-note">Valeur actuelle : {{ value }}, soumis {{ times }} fois ({{ last || 'pas encore soumis' }})</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const times = ref(0)
const last = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `« ${v} » soumis`
}
function onClear() {
  last.value = 'Effacé'
}
</script>

<template>
  <LhSearch v-model="value" placeholder="Saisissez un mot-clé" @search="onSearch" @clear="onClear" />
</template>
```

## Forme et bouton d'annulation

`shape="square"` donne des angles droits ; le bouton d'annulation n'est rendu que lorsque `cancelText` reçoit une chaîne non vide (le clic déclenche l'événement `cancel`, côté métier souvent couplé à la perte de focus pour replier le clavier).

<DemoBlock title="Angles droits + bouton d'annulation">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value2" shape="square" cancel-text="Annuler" @cancel="onCancel">
    </LhSearch>
  </div>
  <p class="demo-note">{{ cancelTip }}</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value2 = ref('Rouge à lèvres')
const cancelTip = ref('')
function onCancel() {
  cancelTip.value = 'Annulation cliquée'
}
</script>
```

## Désactivé et en lecture seule

L'état désactivé ne peut pas recevoir le focus ni être interagi ; la lecture seule peut recevoir le focus mais ne permet pas la saisie (dans les deux états, le bouton d'effacement n'est pas affiché).

```vue
<LhSearch model-value="Terme fixe" disabled />
<LhSearch model-value="Terme en lecture seule" readonly />
```

## Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| modelValue | Mot-clé de recherche (contrôlé, v-model) | `string` | `''` |
| placeholder | Texte de substitution | `string` | `''` |
| shape | Forme | `"round" \| "square"` | `'round'` |
| clearable | Afficher le bouton d'effacement lorsqu'il y a une valeur | `boolean` | `true` |
| disabled | Désactivé | `boolean` | `false` |
| readonly | Lecture seule (focus possible, saisie impossible) | `boolean` | `false` |
| maxLength | Longueur maximale de la saisie | `number` | — |
| cancelText | Texte du bouton d'annulation (non transmis / chaîne vide = aucun rendu) | `string` | — |
| ariaLabel | Nom accessible (par défaut, repli sur placeholder / la valeur) | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

## Events

| Événement | Description | Charge utile |
| --- | --- | --- |
| update:modelValue | Changement du mot-clé de recherche (rappel après fusion anti-rebond ; chemin de réécriture v-model) | `value: string` |
| search | Soumission de la recherche (touche Enter / touche de recherche des mini-programmes) | `value: string` |
| cancel | Clic sur le bouton d'annulation | — |
| clear | Clic sur le bouton d'effacement (réécrit avec une chaîne vide après effacement) | — |
| focus | Prise de focus | — |
| blur | Perte de focus (avant la perte de focus, les valeurs anti-rebond en attente sont flushed) | — |

## Slots

| Slot | Description |
| --- | --- |
| prefix | Zone de préfixe (icône de recherche ⌕ par défaut) |

## Accessibilité

Lorsque l'`aria-label` du nœud racine n'est pas transmis, le repli suit l'ordre `ariaLabel > placeholder > valeur` ; le bouton d'effacement possède son propre `aria-label="Effacer"` ; l'élément de saisie lui-même ne redéclare pas de nom.

## Différences entre plateformes

- Les trois plateformes web : soumission via Enter + réécriture anti-rebond ; uniapp / wxapp / alipay mappent le `confirm-type="search"` + `bindconfirm` de l'input natif vers l'événement `search`
- Dans les trois mini-programmes, l'état lecture seule / désactivé n'affiche pas non plus le bouton d'effacement (dérivation identique par fonction pure)

<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const value2 = ref('Rouge à lèvres')
const times = ref(0)
const last = ref('')
const cancelTip = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `« ${v} » soumis`
}
function onClear() {
  last.value = 'Effacé'
}
function onCancel() {
  cancelTip.value = 'Annulation cliquée'
}
</script>

