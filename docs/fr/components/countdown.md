# Compte à rebours

Compte à rebours en temps réel : piloté par la différence avec l'horloge murale (aucune dérive lors du passage en arrière-plan), avec deux modes — affichage direct contrôlé ou déroulement autonome en mode non contrôlé — et les jetons de formatage `DD / HH / mm / ss / S`.

## Utilisation de base

<DemoBlock title="Utilisation de base">
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const time = ref(2 * 3600 * 1000)
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="time" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown :time="2 * 3600 * 1000" />
  <LhCountdown :time="90 * 1000" format="mm:ss" />
</div>
</template>
```

## Affichage direct contrôlé

Lorsque `v-model` est transmis, le composant ne s'autopilote plus : c'est à l'extérieur de le faire avancer (idéal pour le coupler à votre propre source d'horloge).

<DemoBlock title="Affichage direct contrôlé">
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown, LhButton } from '@lh-ui/vue3'

const controlled = ref(65_000)
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

```vue options
<script>
import { LhCountdown, LhButton } from '@lh-ui/vue3'

export default {
  components: { LhCountdown, LhButton },
  data() {
    return { controlled: 65_000 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCountdown v-model="controlled" />
  <LhButton size="small" @click="controlled = Math.max(0, controlled - 1000)">-1s</LhButton>
</div>
</template>
```

## Format en jours + millisecondes et callback de fin

<DemoBlock title="Segment DD 天 + millisecondes">
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCountdown } from '@lh-ui/vue3'
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

```vue options
<script>
import { LhCountdown } from '@lh-ui/vue3'

export default {
  components: { LhCountdown },
}
</script>

<template>
<LhCountdown :time="26 * 3600 * 1000 + 1500" format="DD天HH:mm:ss.S" millisecond />
</template>
```

## Countdown API

### Props

| Propriété | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| v-model / modelValue | Millisecondes restantes (affichage direct contrôlé : le composant ne s'autopilote pas) | `number` | — |
| time | Durée totale en ms en mode non contrôlé (démarre seul après le montage grâce à autoStart) | `number` | — |
| format | Chaîne de formatage (jetons `DD/HH/mm/ss/S` ; en l'absence de DD, HH porte le nombre total d'heures) | `string` | `'HH:mm:ss'` |
| autoStart | Démarrage automatique après le montage en mode non contrôlé | `boolean` | `true` |
| millisecond | Rafraîchissement image par image (recommandé lorsque la précision aux millisecondes est affichée) | `boolean` | `false` |
| disabled | Désactivé (grisé et le décompte est mis en pause) | `boolean` | `false` |
| ariaLabel | Nom accessible (par défaut, le texte formaté) | `string` | — |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:modelValue | Changement de la valeur contrôlée | `(value: number)` |
| change | Changement des millisecondes restantes (rappel à chaque étape en mode non contrôlé) | `(value: number)` |
| finish | Le compte à rebours atteint zéro | `()` |

### Méthodes (via ref)

| Méthode | Description |
| --- | --- |
| start() | Démarrer / reprendre (reprend à l'endroit de la pause) |
| pause() | Mettre en pause (conserve le temps restant) |
| reset() | Réinitialiser à la durée totale time (redémarre immédiatement si autoStart est activé) |

### Accessibilité

- L'élément racine porte `role="timer"` ; son nom accessible provient d'`ariaLabel` ou du texte formaté

<script setup lang="ts">
import { ref } from 'vue'
import { LhCountdown } from '@lh-ui/vue3'

const controlled = ref(60 * 1000)
</script>

<style scoped>
</style>
