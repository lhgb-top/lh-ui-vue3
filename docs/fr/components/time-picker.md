# Sélecteur d'heure

`LhTimePicker` est un sélecteur permettant de choisir l'heure, les minutes et les secondes avec précision.

## Utilisation de base

<DemoBlock title="Utilisation de base">
  <LhTimePicker v-model="baseTime" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const baseTime = ref(new Date())
</script>

<template>
  <LhTimePicker v-model="baseTime" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { baseTime: new Date() }
  },
}
</script>

<template>
  <LhTimePicker v-model="baseTime" />
</template>
```

## État désactivé

<DemoBlock title="État désactivé">
  <LhTimePicker v-model="disabledTime" disabled />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const disabledTime = ref(new Date())
</script>

<template>
  <LhTimePicker v-model="disabledTime" disabled />
</template>
```

```vue options
<script>
export default {
  data() {
    return { disabledTime: new Date() }
  },
}
</script>

<template>
  <LhTimePicker v-model="disabledTime" disabled />
</template>
```

## Formatage de l'heure

<DemoBlock title="Formatage de l'heure">
  <LhTimePicker v-model="formatTime1" format="HH:mm" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const formatTime1 = ref(new Date())
</script>

<template>
  <LhTimePicker v-model="formatTime1" format="HH:mm" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { formatTime1: new Date() }
  },
}
</script>

<template>
  <LhTimePicker v-model="formatTime1" format="HH:mm" />
</template>
```

## Bouton d'effacement

<DemoBlock title="Bouton d'effacement">
  <LhTimePicker v-model="clearTime" clearable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const clearTime = ref(new Date())
</script>

<template>
  <LhTimePicker v-model="clearTime" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return { clearTime: new Date() }
  },
}
</script>

<template>
  <LhTimePicker v-model="clearTime" clearable />
</template>
```

## Plage horaire personnalisée

<DemoBlock title="Plage horaire personnalisée">
  <LhTimePicker v-model="rangeTime" :start="8" :end="20" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const rangeTime = ref(new Date())
</script>

<template>
  <LhTimePicker v-model="rangeTime" :start="8" :end="20" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { rangeTime: new Date() }
  },
}
</script>

<template>
  <LhTimePicker v-model="rangeTime" :start="8" :end="20" />
</template>
```

## Tailles

<DemoBlock title="Tailles">
  <LhTimePicker v-model="smallTime" size="small" />
  <LhTimePicker v-model="mediumTime" size="medium" />
  <LhTimePicker v-model="largeTime" size="large" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const smallTime = ref(new Date())
const mediumTime = ref(new Date())
const largeTime = ref(new Date())
</script>

<template>
  <LhTimePicker v-model="smallTime" size="small" />
  <LhTimePicker v-model="mediumTime" size="medium" />
  <LhTimePicker v-model="largeTime" size="large" />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      smallTime: new Date(),
      mediumTime: new Date(),
      largeTime: new Date(),
    }
  },
}
</script>

<template>
  <LhTimePicker v-model="smallTime" size="small" />
  <LhTimePicker v-model="mediumTime" size="medium" />
  <LhTimePicker v-model="largeTime" size="large" />
</template>
```

## Incréments

<DemoBlock title="Incréments">
  <LhTimePicker v-model="stepTime" :stepMinute="5" :stepSecond="10" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const stepTime = ref(new Date())
</script>

<template>
  <LhTimePicker v-model="stepTime" :stepMinute="5" :stepSecond="10" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { stepTime: new Date() }
  },
}
</script>

<template>
  <LhTimePicker v-model="stepTime" :stepMinute="5" :stepSecond="10" />
</template>
```

## Espace réservé, lecture seule et navigation par flèches

`placeholder` personnalise le texte d'espace réservé ; `readonly` passe en lecture seule ; `arrow-control` permet de parcourir les colonnes avec les flèches directionnelles ; `start` / `end` limitent la plage horaire ; `step-hour` / `step-minute` / `step-second` personnalisent l'incrément de chaque colonne.

<DemoBlock title="placeholder / readonly">
  <LhTimePicker v-model="tp1" placeholder="Choisir l'heure du rappel" />
  <LhTimePicker :model-value="tp2" readonly />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const tp1 = ref(null)
const tp2 = ref(new Date())
</script>

<template>
  <!-- Texte d'espace réservé -->
  <LhTimePicker v-model="tp1" placeholder="Choisir l'heure du rappel" />
  <!-- Lecture seule -->
  <LhTimePicker :model-value="tp2" readonly />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      tp1: null,
      tp2: new Date(),
    }
  },
}
</script>

<template>
  <!-- Texte d'espace réservé -->
  <LhTimePicker v-model="tp1" placeholder="Choisir l'heure du rappel" />
  <!-- Lecture seule -->
  <LhTimePicker :model-value="tp2" readonly />
</template>
```

## TimePicker API

| Prop | Description | Type | Valeur par défaut |
| -------------- | ---------------- | ---------------------------- | ---------- |
| modelValue | Heure liée | `Date` | `null` |
| size | Taille | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | Désactivé | `boolean` | `false` |
| clearable | Affiche le bouton d'effacement | `boolean` | `true` |
| placeholder | Texte d'espace réservé (lorsqu'il n'est pas fourni, généré à partir du format via les messages linguistiques `timepicker.hour/minute/second`) | `string` | `''` |
| format | Format de l'heure | `string` | `'HH:mm:ss'` |
| readonly | Champ en lecture seule | `boolean` | `true` |
| arrowControl | Affiche les flèches | `boolean` | `false` |
| start | Heure de début | `number` | `0` |
| end | Heure de fin | `number` | `24` |
| stepHour | Incrément des heures | `number` | `1` |
| stepMinute | Incrément des minutes | `number` | `1` |
| stepSecond | Incrément des secondes | `number` | `1` |
| sx | Propriétés de mise en page rapide (par ex. `{ mt: 2, w: '50%' }`), converties en styles inline appliqués à la racine du déclencheur (le panneau flottant n'est pas affecté) | `LhSxProps` | — |

## TimePicker Events

| Événement | Description | Type |
| ------------------ | ---------------- | ---------------------- |
| update:model-value | Émis lorsque la valeur change | `(value: Date) => void` |
| change | Émis lorsque la valeur est confirmée | `(value: Date) => void` |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Définitions de types

Les structures de types TypeScript exportées par ce composant sont les suivantes (extraites automatiquement de `packages/components/time-picker/src/types.ts` et de `@lh-ui/share/core/*` ; cliquez sur chaque entrée pour afficher la définition complète ; les descriptions des props se trouvent dans le tableau Props ci-dessus) :

<details id="type-LhTimePickerProps">
<summary><code>LhTimePickerProps</code></summary>

```ts
export interface LhTimePickerProps {
  modelValue?: Date | null
  size?: LhComponentSize
  disabled?: boolean
  clearable?: boolean
  placeholder?: string
  format?: string
  readonly?: boolean
  arrowControl?: boolean
  start?: number
  end?: number
  stepHour?: number
  stepMinute?: number
  stepSecond?: number
  /** Propriétés de mise en page rapide sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhComponentSize">
<summary><code>LhComponentSize</code> <sub>(provenant de @lh-ui/share/core/shared)</sub></summary>

```ts
export type LhComponentSize = (typeof LH_SIZE_CONST)[keyof typeof LH_SIZE_CONST]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'

const baseTime = ref(new Date())
const disabledTime = ref(new Date())
const formatTime1 = ref(new Date())
const clearTime = ref(new Date())
const rangeTime = ref(new Date())
const smallTime = ref(new Date())
const mediumTime = ref(new Date())
const largeTime = ref(new Date())
const stepTime = ref(new Date())
const tp1 = ref(null)
const tp2 = ref(new Date())
</script>
