# Champ de saisie

Composant de champ de saisie, prenant en charge la saisie de texte, les mots de passe, le comptage des caractères, etc.

## Utilisation de base

<DemoBlock title="Utilisation de base">
  <LhInput v-model="demoInput1" placeholder="Saisir du contenu" style="width: 100%; max-width: 300px" />
  <div style="margin-top: 8px; color: var(--vp-c-text-2); font-size: 14px;">
    Valeur actuelle : {{ demoInput1 }}
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- Champ de saisie de base -->
  <LhInput v-model="value" placeholder="Saisir du contenu" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- Champ de saisie de base -->
  <LhInput v-model="value" placeholder="Saisir du contenu" />
</template>
```

## Différents types

<DemoBlock title="Différents types">
  <div class="demo-row">
    <LhInput v-model="demoInput2" placeholder="Saisie de texte" style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput3" type="password" placeholder="Saisie du mot de passe" show-password style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput4" placeholder="Saisie effaçable" clearable style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const password = ref('')
const clearable = ref('Pré-rempli')
</script>

<template>
  <LhInput v-model="text" placeholder="Saisie de texte" />
  <LhInput v-model="password" type="password" placeholder="Saisie du mot de passe" show-password />
  <LhInput v-model="clearable" placeholder="Saisie effaçable" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      text: '',
      password: '',
      clearable: 'Pré-rempli',
    }
  },
}
</script>

<template>
  <LhInput v-model="text" placeholder="Saisie de texte" />
  <LhInput v-model="password" type="password" placeholder="Saisie du mot de passe" show-password />
  <LhInput v-model="clearable" placeholder="Saisie effaçable" clearable />
</template>
```

## État désactivé

<DemoBlock title="État désactivé">
  <LhInput v-model="demoInput5" disabled placeholder="Champ désactivé" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" disabled placeholder="Champ désactivé" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" disabled placeholder="Champ désactivé" />
</template>
```

## Comptage des caractères

<DemoBlock title="Comptage des caractères">
  <LhInput v-model="demoInput6" :maxlength="10" show-word-limit placeholder="10 caractères maximum" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="10 caractères maximum" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="10 caractères maximum" />
</template>
```

## Slots

<DemoBlock title="Slots de préfixe et de suffixe">
  <div class="demo-row">
    <LhInput v-model="demoInput7" style="flex: 1 1 180px; max-width: 260px">
      <template #prefix>🔍</template>
    </LhInput>
    <LhInput v-model="demoInput8" style="flex: 1 1 180px; max-width: 260px">
      <template #suffix>unit</template>
    </LhInput>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>unit</template>
  </LhInput>
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>unit</template>
  </LhInput>
</template>
```

## Thème personnalisé

<DemoBlock title="Thème personnalisé">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Champ porcelaine bleue" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
  'bg-color': '#F0F4F8',
}
</script>

<template>
  <!-- Personnaliser les variables de thème via theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Champ porcelaine bleue" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

export default {
  data() {
    return {
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
        'bg-color': '#F0F4F8',
      },
    }
  },
}
</script>

<template>
  <!-- Personnaliser les variables de thème via theme-vars -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="Champ porcelaine bleue" />
  </LhConfigProvider>
</template>
```

## Mise en page sx

Définissez rapidement l'espacement via la prop `sx`, sans écrire de CSS supplémentaire.

<DemoBlock title="Mise en page sx">
  <LhInput placeholder="Marge supérieure 2" :sx="{ mt: 2 }" />
  <LhInput placeholder="Espacement horizontal 1, marge inférieure 3" :sx="{ mx: 1, mb: 3 }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Marge supérieure 2 -->
  <LhInput placeholder="Marge supérieure 2" :sx="{ mt: 2 }" />
  <!-- Espacement horizontal 1, marge inférieure 3 -->
  <LhInput placeholder="Espacement horizontal 1, marge inférieure 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Marge supérieure 2 -->
  <LhInput placeholder="Marge supérieure 2" :sx="{ mt: 2 }" />
  <!-- Espacement horizontal 1, marge inférieure 3 -->
  <LhInput placeholder="Espacement horizontal 1, marge inférieure 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

> `sx` repose sur une base de `8px` : `mt: 2` → `marginTop: 16px`. La liste complète des props se trouve dans [Mise en page sx](/fr/guide/theme-customization#mise-en-page-sx).

## Internationalisation

<DemoBlock title="Internationalisation">
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">Changer de langue</LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const messages = computed(() => locale.value === 'zh-CN' ? zhCN : enUS)
</script>

<template>
  <!-- Injection du paquet de langue via ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">Changer de langue</LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhInput, LhButton },
  data() {
    return { locale: 'zh-CN' }
  },
  computed: {
    messages() {
      return this.locale === 'zh-CN' ? zhCN : enUS
    },
  },
  methods: {
    toggleLocale() {
      this.locale = this.locale === 'zh-CN' ? 'en-US' : 'zh-CN'
    },
  },
}
</script>

<template>
  <!-- Injection du paquet de langue via ConfigProvider -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="toggleLocale">Changer de langue</LhButton>
  </LhConfigProvider>
</template>
```

## Tailles et lecture seule

<DemoBlock title="Tailles et lecture seule">
  <div class="demo-row">
    <LhInput v-model="demoInputSize1" size="small" placeholder="small" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize2" size="medium" placeholder="medium" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize3" size="large" placeholder="large" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputReadonly" readonly placeholder="Champ en lecture seule" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="Champ en lecture seule" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="Champ en lecture seule" />
</template>
```

## Icônes de préfixe et de suffixe

Les props `prefix-icon` / `suffix-icon` définissent les icônes de préfixe et de suffixe ; elles acceptent un nom d'icône intégré `LhIcon` (ex. `search`, `date`).

<DemoBlock title="Icônes de préfixe et de suffixe">
  <div class="demo-row">
    <LhInput v-model="demoInputPrefix" prefix-icon="search" placeholder="Icône de préfixe" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputSuffix" suffix-icon="date" placeholder="Icône de suffixe" style="width: 100%; max-width: 260px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="Icône de préfixe" />
  <LhInput v-model="value" suffix-icon="date" placeholder="Icône de suffixe" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="Icône de préfixe" />
  <LhInput v-model="value" suffix-icon="date" placeholder="Icône de suffixe" />
</template>
```

## Attributs natifs et hauteur automatique

Les attributs natifs `autocomplete`, `native-type`, `autofocus`, `minlength`, etc. sont transmis au champ interne ; `autosize` permet à un textarea d'adapter sa hauteur au contenu.

<DemoBlock title="Attributs natifs et hauteur automatique">
  <div class="demo-row">
    <LhInput v-model="demoInputNative" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputFocus" autofocus placeholder="Mise au point automatique" style="width: 100%; max-width: 260px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputAutosize" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Hauteur automatique" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="Mise au point automatique" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Hauteur automatique" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="Mise au point automatique" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="Hauteur automatique" />
</template>
```

## Étiquette et étiquette flottante

`label` fournit l'étiquette du contrôle et `labelPosition` définit sa position, avec cinq options (`float` par défaut) :

- `float` (défaut) : étiquette flottante. L'étiquette sert de placeholder dans le champ (exclusive avec `placeholder`) ; au focus ou dès qu'une valeur est présente, elle flotte vers l'encoche en haut à gauche du champ et se réduit. Avec une valeur, elle ne redescend pas à la perte du focus ; elle ne redescend que si la valeur est vide
- `top` / `bottom` : l'étiquette est placée statiquement au-dessus / en dessous du contrôle (sans flotter ni se réduire)
- `left` / `right` : l'étiquette est sur la même ligne que le contrôle, à sa gauche / droite. `labelWidth` fixe la largeur de l'étiquette (effet uniquement pour ces deux positions ; les nombres sont interprétés en px, les chaînes utilisées telles quelles)

<DemoBlock title="Position de l'étiquette">
  <div class="demo-row">
    <LhInput v-model="demoInputLabelFloat" label="Nom" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelTop" label="Nom" label-position="top" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelBottom" label="Nom" label-position="bottom" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputLabelLeft" label="Nom" label-position="left" label-width="64px" style="width: 100%; max-width: 280px" />
    <LhInput v-model="demoInputLabelRight" label="Nom" label-position="right" style="width: 100%; max-width: 280px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- Étiquette flottante (float par défaut) : flotte vers l'encoche en haut à gauche au focus ou avec une valeur -->
  <LhInput v-model="value" label="Nom" />
  <!-- Étiquette au-dessus / en dessous du contrôle -->
  <LhInput v-model="value" label="Nom" label-position="top" />
  <LhInput v-model="value" label="Nom" label-position="bottom" />
  <!-- Étiquette à gauche / droite du contrôle ; label-width fixe la largeur, uniquement pour left / right -->
  <LhInput v-model="value" label="Nom" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="Nom" label-position="right" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- Étiquette flottante (float par défaut) : flotte vers l'encoche en haut à gauche au focus ou avec une valeur -->
  <LhInput v-model="value" label="Nom" />
  <!-- Étiquette au-dessus / en dessous du contrôle -->
  <LhInput v-model="value" label="Nom" label-position="top" />
  <LhInput v-model="value" label="Nom" label-position="bottom" />
  <!-- Étiquette à gauche / droite du contrôle ; label-width fixe la largeur, uniquement pour left / right -->
  <LhInput v-model="value" label="Nom" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="Nom" label-position="right" />
</template>
```

## API Input

### Props

| Prop | Description | Type | Valeur par défaut |
|--------|------|------|--------|
| modelValue | Valeur liée | `string` | — |
| type | Type de champ | `"number" \| "text" \| "textarea" \| "password" \| "email" \| "url" \| "tel" \| "date" \| "time"` | `'text'` |
| size | — | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | État désactivé | `boolean` | `false` |
| readonly | Lecture seule | `boolean` | `false` |
| placeholder | Texte de remplacement | `string` | — |
| maxlength | Longueur maximale de saisie | `number` | — |
| minlength | — | `number` | — |
| showWordLimit | Afficher le comptage des caractères | `boolean` | `false` |
| clearable | Effaçable | `boolean` | `false` |
| prefixIcon | Nom de l'icône de préfixe (icône intégrée LhIcon) | `LhIconName` | — |
| suffixIcon | Nom de l'icône de suffixe (icône intégrée LhIcon) | `LhIconName` | — |
| autofocus | — | `boolean` | `false` |
| autocomplete | — | `string` | — |
| nativeType | — | `string` | — |
| autosize | — | `boolean \| { minRows?: number; maxRows?: number; }` | `false` |
| resize | — | `"none" \| "both" \| "horizontal" \| "vertical"` | `'vertical'` |
| name | — | `string` | — |
| rows | — | `number` | — |
| tabindex | — | `string \| number` | — |
| form | — | `string` | — |
| inputStyle | — | `{ [x: string]: string; }` | — |
| label | Texte de l'étiquette (étiquette flottante, exclusive avec placeholder) | `string` | — |
| labelPosition | Position de l'étiquette : float (défaut, étiquette flottante——au focus ou avec une valeur, flotte vers l'encoche en haut à gauche et se réduit ; avec une valeur, ne redescend pas à la perte du focus) / top / bottom (statique au-dessus / en dessous) / left / right (en ligne sur la même rangée) | `"float" \| "top" \| "left" \| "right" \| "bottom"` | `'float'` |
| labelWidth | Largeur fixe de l'étiquette, effective uniquement pour les positions left / right (les nombres sont interprétés en px, les chaînes utilisées telles quelles) | `string \| number` | — |
| themeVars | Variables de thème au niveau du composant, prime sur la configuration de ConfigProvider | `{ [x: string]: string; }` | — |
| bgPattern | Motif d'arrière-plan au niveau du composant, prime sur la configuration de ConfigProvider | `string` | — |
| sx | Props de mise en page sx | `LhSxProps` | — |

### Events

| Événement | Description | Callback |
|--------|------|----------|
| update:modelValue | Événement de mise à jour de la valeur | `(value: string)` |
| input | Événement de saisie | `(value: string)` |
| change | Événement de changement de valeur | `(value: string)` |
| focus | Événement de prise de focus | `(event: FocusEvent)` |
| blur | Événement de perte de focus | `(event: FocusEvent)` |
| clear | Événement d'effacement | — |
| keydown | Événement keydown natif | `(event: KeyboardEvent)` |

### Slots

| Slot | Description |
|--------|------|
| prefix | Contenu en tête de champ |
| suffix | Contenu en fin de champ |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Définitions de types

Ce composant exporte les structures de types TypeScript suivantes (extraites automatiquement de `packages/components/input/src/types.ts` et des sources `@lh-ui/share/core/*` ; cliquez sur chaque entrée pour déplier la définition complète ; la description des props se trouve dans le tableau Props ci-dessus) :

<details id="type-LhInputType">
<summary><code>LhInputType</code></summary>

```ts
export type LhInputType = typeof LH_INPUT_TYPE_CONST[keyof typeof LH_INPUT_TYPE_CONST]
```

</details>

<details id="type-LhInputSize">
<summary><code>LhInputSize</code></summary>

```ts
/**
 * Taille du Input
 */
export type LhInputSize = typeof LH_SIZE_CONST[keyof typeof LH_SIZE_CONST]
```

</details>

<details id="type-LhInputState">
<summary><code>LhInputState</code></summary>

```ts
export type LhInputState = typeof LH_INPUT_STATE_CONST[keyof typeof LH_INPUT_STATE_CONST]
```

</details>

<details id="type-LhInputProps">
<summary><code>LhInputProps</code></summary>

```ts
/**
 * Interface des props du Input
 */
export interface LhInputProps {
  modelValue?: string
  type?: LhInputType
  size?: LhInputSize
  disabled?: boolean
  readonly?: boolean
  placeholder?: string
  maxlength?: number
  minlength?: number
  showWordLimit?: boolean
  clearable?: boolean
  /** Nom de l'icône de préfixe (icône intégrée LhIcon, ex. `search`) */
  prefixIcon?: LhIconName
  /** Nom de l'icône de suffixe (icône intégrée LhIcon, ex. `date`) */
  suffixIcon?: LhIconName
  autofocus?: boolean
  autocomplete?: string
  nativeType?: string
  autosize?: boolean | { minRows?: number; maxRows?: number }
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  name?: string
  rows?: number
  tabindex?: number | string
  form?: string
  inputStyle?: Record<string, string>
  label?: string
  /** Variables de thème au niveau du composant, prime sur la configuration de ConfigProvider */
  themeVars?: Record<string, string>
  /** Motif d'arrière-plan au niveau du composant, prime sur la configuration de ConfigProvider */
  bgPattern?: string
  /** Props de mise en page sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(provenant de @lh-ui/share/core/icon (svgs.ts))</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'
const demoInput1 = ref('')
const demoInput2 = ref('')
const demoInput3 = ref('')
const demoInput4 = ref('')
const demoInput5 = ref('Désactivé')
const demoInput6 = ref('')
const demoInput7 = ref('')
const demoInput8 = ref('')
const demoInputSize1 = ref('')
const demoInputSize2 = ref('')
const demoInputSize3 = ref('')
const demoInputReadonly = ref('')
const demoInputPrefix = ref('')
const demoInputSuffix = ref('')
const demoInputNative = ref('')
const demoInputFocus = ref('')
const demoInputAutosize = ref('')
const demoInputLabelFloat = ref('')
const demoInputLabelTop = ref('')
const demoInputLabelBottom = ref('')
const demoInputLabelLeft = ref('')
const demoInputLabelRight = ref('')
</script>

<style scoped>
.demo-row {
  /* Le conteneur .demo-block__content est un flex horizontal dont les enfants
     s'alignent par défaut sur max-content ; lorsque .demo-row n'a pas de largeur
     déterminée, les champs de largeur fixe étirent la ligne à 300px et
     débordent de la zone de contenu sur les écrans étroits (~305px). En
     occupant toute la largeur de ligne et en autorisant le retour à la ligne,
     les champs suivent la largeur du conteneur et passent à la ligne. */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-bottom: 8px;
}
</style>
