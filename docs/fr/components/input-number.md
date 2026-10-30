# InputNumber (compteur)

`LhInputNumber` permet de saisir des nombres, avec prise en charge des limites de plage, du pas et de la précision.

## Utilisation de base

<DemoBlock title="Utilisation de base">
  <LhInputNumber v-model="count" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhInputNumber } from '@lh-ui/vue3'

const count = ref(0)
</script>

<template>
  <LhInputNumber v-model="count" />
</template>
```

```vue options
<script>
import { LhInputNumber } from '@lh-ui/vue3'

export default {
  components: { LhInputNumber },
  data() {
    return {
      count: 0
    }
  }
}
</script>

<template>
  <LhInputNumber v-model="count" />
</template>
```

## Limites de plage

<DemoBlock title="Limites de plage">
  <LhInputNumber v-model="level" :min="1" :max="10" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhInputNumber } from '@lh-ui/vue3'

const level = ref(5)
</script>

<template>
  <LhInputNumber v-model="level" :min="1" :max="10" />
</template>
```

```vue options
<script>
import { LhInputNumber } from '@lh-ui/vue3'

export default {
  components: { LhInputNumber },
  data() {
    return {
      level: 5
    }
  }
}
</script>

<template>
  <LhInputNumber v-model="level" :min="1" :max="10" />
</template>
```

## Thème personnalisé

Applique la palette 青花瓷 (porcelaine bleue et blanche).

<DemoBlock title="Thème 青花瓷 (porcelaine bleue et blanche)">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="themeCount" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'

const count = ref(0)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="count" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'

export default {
  data() {
    return {
      count: 0,
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
      },
    }
  },
}
</script>

<template>
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInputNumber v-model="count" />
  </LhConfigProvider>
</template>
```

## Internationalisation

<DemoBlock title="Internationalisation">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '请输入数字' : 'Enter number'" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const count = ref(0)
</script>

<template>
  <!-- Configuration du paquet de langue -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <!-- Le texte de remplacement change avec la langue -->
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '请输入数字' : 'Enter number'" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInputNumber } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  data() {
    return {
      locale: 'zh-CN',
      count: 0,
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- Configuration du paquet de langue -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <!-- Le texte de remplacement change avec la langue -->
    <LhInputNumber v-model="count" :placeholder="locale === 'zh-CN' ? '请输入数字' : 'Enter number'" />
  </LhConfigProvider>
</template>
```

## Pas et précision

<DemoBlock title="Pas et précision">
  <LhInputNumber v-model="demoStep" :step="2" />
  <LhInputNumber v-model="demoPrecision" :precision="2" placeholder="2 décimales" />
  <LhInputNumber v-model="demoStrict" :step="10" step-strictly placeholder="Multiples de 10 uniquement" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" :step="2" />
  <LhInputNumber v-model="value" :precision="2" placeholder="2 décimales" />
  <LhInputNumber v-model="value" :step="10" step-strictly placeholder="Multiples de 10 uniquement" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" :step="2" />
  <LhInputNumber v-model="value" :precision="2" placeholder="2 décimales" />
  <LhInputNumber v-model="value" :step="10" step-strictly placeholder="Multiples de 10 uniquement" />
</template>
```

## Tailles et boutons de contrôle

<DemoBlock title="Tailles et boutons de contrôle">
  <LhInputNumber v-model="demoSmall" size="small" />
  <LhInputNumber v-model="demoMedium" size="medium" />
  <LhInputNumber v-model="demoLarge" size="large" />
  <LhInputNumber v-model="demoNoControls" :controls="false" placeholder="Sans boutons de contrôle" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" size="small" />
  <LhInputNumber v-model="value" size="medium" />
  <LhInputNumber v-model="value" size="large" />
  <LhInputNumber v-model="value" :controls="false" placeholder="Sans boutons de contrôle" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" size="small" />
  <LhInputNumber v-model="value" size="medium" />
  <LhInputNumber v-model="value" size="large" />
  <LhInputNumber v-model="value" :controls="false" placeholder="Sans boutons de contrôle" />
</template>
```

## Désactivé et nom de champ

<DemoBlock title="Désactivé et nom de champ">
  <LhInputNumber v-model="demoDisabled" disabled />
  <LhInputNumber v-model="demoNamed" name="quantity" placeholder="name=quantity" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<number | null>(1)
</script>

<template>
  <LhInputNumber v-model="value" disabled />
  <LhInputNumber v-model="value" name="quantity" placeholder="name=quantity" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: 1 }
  },
}
</script>

<template>
  <LhInputNumber v-model="value" disabled />
  <LhInputNumber v-model="value" name="quantity" placeholder="name=quantity" />
</template>
```

## API InputNumber

### Props

| Prop             | Description                                                    | Type                   | Valeur par défaut |
| ---------------- | -------------------------------------------------------------- | ---------------------- | ----------------- |
| modelValue | Valeur actuelle | `number` | `null` |
| min | Valeur minimale | `number` | `-Infinity` |
| max | Valeur maximale | `number` | `Infinity` |
| step | Pas | `number` | `1` |
| stepStrictly | La valeur saisie doit être un multiple de step | `boolean` | `false` |
| precision | Précision numérique | `number` | — |
| disabled | Désactivé | `boolean` | `false` |
| size | Taille | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| controls | Afficher les boutons de contrôle | `boolean` | `true` |
| placeholder | Texte de remplacement | `string` | `''` |
| name | Nom du champ natif | `string` | `''` |
| sx | Props de mise en page sx (ex. `{ mt: 2, w: '50%' }`), converties en styles inline appliqués à l'élément racine | `LhSxProps` | — |

### Events

| Événement         | Description                     | Paramètre        |
| ----------------- | ------------------------------- | ----------------- |
| update:modelValue | La valeur a changé              | `value: number`  |
| change            | La changement de valeur est confirmé | `value: number`  |

Les flèches haut et bas du clavier permettent d'incrémenter et de décrémenter la valeur.


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Définitions de types

Ce composant exporte les structures de types TypeScript suivantes (extraites automatiquement de `packages/components/input-number/src/types.ts` et des sources `@lh-ui/share/core/*` ; cliquez sur chaque entrée pour déplier la définition complète ; la description des props se trouve dans le tableau Props ci-dessus) :

<details id="type-LhInputNumberProps">
<summary><code>LhInputNumberProps</code></summary>

```ts
export interface LhInputNumberProps {
  modelValue?: number | null
  min?: number
  max?: number
  step?: number
  stepStrictly?: boolean
  precision?: number
  disabled?: boolean
  size?: LhComponentSize
  controls?: boolean
  placeholder?: string
  name?: string
  /** Props de mise en page sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhInputNumberSize">
<summary><code>LhInputNumberSize</code></summary>

```ts
export type LhInputNumberSize = LhComponentSize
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
import { LhConfigProvider } from '~/components'
import '@lh-ui/share/styles/config-provider'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const count = ref(0)
const level = ref(5)
const score = ref(0.5)
const num = ref(0)
const disabledNum = ref(5)
const themeCount = ref(0)
const locale = ref('zh-CN')
const demoStep = ref(2)
const demoPrecision = ref(1)
const demoStrict = ref(10)
const demoSmall = ref(1)
const demoMedium = ref(1)
const demoLarge = ref(1)
const demoNoControls = ref(1)
const demoDisabled = ref(5)
const demoNamed = ref(1)
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>
