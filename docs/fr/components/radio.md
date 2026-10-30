# Bouton radio

`LhRadio` gère une valeur de sélection unique autonome, `LhRadioGroup` regroupe plusieurs options en un groupe à sélection unique.

## Utilisation autonome

<DemoBlock title="Utilisation autonome">
  <LhRadio v-model="gender" value="male" label="Homme" />
  <LhRadio v-model="gender" value="female" label="Femme" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhRadio } from '@lh-ui/vue3'

const gender = ref('male')
</script>

<template>
  <LhRadio v-model="gender" value="male" label="Homme" />
  <LhRadio v-model="gender" value="female" label="Femme" />
</template>
```

```vue options
<script>
import { LhRadio } from '@lh-ui/vue3'

export default {
  components: { LhRadio },
  data() {
    return {
      gender: 'male'
    }
  }
}
</script>

<template>
  <LhRadio v-model="gender" value="male" label="Homme" />
  <LhRadio v-model="gender" value="female" label="Femme" />
</template>
```

## Utilisation en groupe

<DemoBlock title="Utilisation en groupe">
  <LhRadioGroup v-model="selectedFramework" name="framework">
    <LhRadio value="vue" label="Vue" />
    <LhRadio value="react" label="React" />
    <LhRadio value="svelte" label="Svelte" />
  </LhRadioGroup>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

const selectedFramework = ref('vue')
</script>

<template>
  <LhRadioGroup v-model="selectedFramework" name="framework">
    <LhRadio value="vue" label="Vue" />
    <LhRadio value="react" label="React" />
    <LhRadio value="svelte" label="Svelte" />
  </LhRadioGroup>
</template>
```

```vue options
<script>
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

export default {
  components: { LhRadio, LhRadioGroup },
  data() {
    return {
      selectedFramework: 'vue'
    }
  }
}
</script>

<template>
  <LhRadioGroup v-model="selectedFramework" name="framework">
    <LhRadio value="vue" label="Vue" />
    <LhRadio value="react" label="React" />
    <LhRadio value="svelte" label="Svelte" />
  </LhRadioGroup>
</template>
```

## Thème personnalisé

Applique une palette de thème personnalisée aux boutons radio.

<DemoBlock title="Thème 青花瓷 (porcelaine bleue et blanche)">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <div class="demo-row">
      <LhRadioGroup v-model="selectedTheme">
        <LhRadio value="option1" label="Option 1" />
        <LhRadio value="option2" label="Option 2" />
        <LhRadio value="option3" label="Option 3" />
      </LhRadioGroup>
    </div>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhRadio, LhRadioGroup } from '@lh-ui/vue3'

const selectedTheme = ref('option1')
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<template>
  <!-- Palette du thème porcelaine bleue -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhRadioGroup v-model="selectedTheme">
      <LhRadio value="option1" label="Option 1" />
      <LhRadio value="option2" label="Option 2" />
      <LhRadio value="option3" label="Option 3" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhRadio, LhRadioGroup } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhRadio, LhRadioGroup },
  data() {
    return {
      selectedTheme: 'option1',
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
  <!-- Palette du thème porcelaine bleue -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhRadioGroup v-model="selectedTheme">
      <LhRadio value="option1" label="Option 1" />
      <LhRadio value="option2" label="Option 2" />
      <LhRadio value="option3" label="Option 3" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

Pour plus de thèmes, consultez [Personnalisation du thème](/fr/guide/theme-customization).

## Internationalisation

Les libellés des boutons radio peuvent être internationalisés via `LhConfigProvider` associé à un paquet de langue.

<DemoBlock title="Internationalisation">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhRadioGroup v-model="selected">
      <LhRadio value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhRadio value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhRadioGroup>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhRadio, LhRadioGroup, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const selected = ref('vue')
</script>

<template>
  <!-- Injection du paquet de langue courant -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhRadioGroup v-model="selected">
      <!-- Les libellés changent avec la langue -->
      <LhRadio value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhRadio value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhRadio, LhRadioGroup, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhRadio, LhRadioGroup },
  data() {
    return {
      locale: 'zh-CN',
      selected: 'vue',
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- Injection du paquet de langue courant -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhRadioGroup v-model="selected">
      <!-- Les libellés changent avec la langue -->
      <LhRadio value="vue" :label="locale === 'zh-CN' ? 'Vue框架' : 'Vue Framework'" />
      <LhRadio value="react" :label="locale === 'zh-CN' ? 'React框架' : 'React Framework'" />
    </LhRadioGroup>
  </LhConfigProvider>
</template>
```

## Désactivation et tailles

Les boutons radio se désactivent via `disabled` et se redimensionnent via `size` ; au niveau du groupe, `disabled` désactive l'ensemble du groupe et `size` uniformise la taille de tous ses éléments.

<DemoBlock title="Désactivation et tailles">
  <div class="demo-row">
    <LhRadio v-model="demoRadioDisabled" value="1" disabled label="Option désactivée" />
    <LhRadio v-model="demoRadioDisabled2" value="1" disabled label="Désactivée et sélectionnée" />
  </div>
  <div class="demo-row">
    <LhRadio v-model="demoRadioSmall" value="1" size="small" label="small" />
    <LhRadio v-model="demoRadioLarge" value="1" size="large" label="large" />
  </div>
  <div class="demo-row">
    <LhRadioGroup v-model="demoRadioGroupDisabled" disabled>
      <LhRadio value="a" label="Option A" />
      <LhRadio value="b" label="Option B" />
    </LhRadioGroup>
    <LhRadioGroup v-model="demoRadioGroupSize" size="large">
      <LhRadio value="a" label="Option A" />
      <LhRadio value="b" label="Option B" />
    </LhRadioGroup>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

const demoRadioDisabled = ref('')
const demoRadioDisabled2 = ref('1')
const demoRadioSmall = ref('1')
const demoRadioLarge = ref('1')
const demoRadioGroupDisabled = ref('a')
const demoRadioGroupSize = ref('a')
</script>

<template>
  <!-- Désactivé -->
  <LhRadio v-model="demoRadioDisabled" value="1" disabled label="Option désactivée" />
  <!-- Désactivé et sélectionné -->
  <LhRadio v-model="demoRadioDisabled2" value="1" disabled label="Désactivée et sélectionnée" />
  <!-- Taille small -->
  <LhRadio v-model="demoRadioSmall" value="1" size="small" label="small" />
  <!-- Taille large -->
  <LhRadio v-model="demoRadioLarge" value="1" size="large" label="large" />
  <!-- Groupe entier désactivé -->
  <LhRadioGroup v-model="demoRadioGroupDisabled" disabled>
    <LhRadio value="a" label="Option A" />
    <LhRadio value="b" label="Option B" />
  </LhRadioGroup>
  <!-- Taille large uniforme dans le groupe -->
  <LhRadioGroup v-model="demoRadioGroupSize" size="large">
    <LhRadio value="a" label="Option A" />
    <LhRadio value="b" label="Option B" />
  </LhRadioGroup>
</template>
```

```vue options
<script>
import { LhRadio, LhRadioGroup } from '@lh-ui/vue3'

export default {
  components: { LhRadio, LhRadioGroup },
  data() {
    return {
      demoRadioDisabled: '',
      demoRadioDisabled2: '1',
      demoRadioSmall: '1',
      demoRadioLarge: '1',
      demoRadioGroupDisabled: 'a',
      demoRadioGroupSize: 'a',
    }
  },
}
</script>

<template>
  <!-- Désactivé -->
  <LhRadio v-model="demoRadioDisabled" value="1" disabled label="Option désactivée" />
  <!-- Désactivé et sélectionné -->
  <LhRadio v-model="demoRadioDisabled2" value="1" disabled label="Désactivée et sélectionnée" />
  <!-- Taille small -->
  <LhRadio v-model="demoRadioSmall" value="1" size="small" label="small" />
  <!-- Taille large -->
  <LhRadio v-model="demoRadioLarge" value="1" size="large" label="large" />
  <!-- Groupe entier désactivé -->
  <LhRadioGroup v-model="demoRadioGroupDisabled" disabled>
    <LhRadio value="a" label="Option A" />
    <LhRadio value="b" label="Option B" />
  </LhRadioGroup>
  <!-- Taille large uniforme dans le groupe -->
  <LhRadioGroup v-model="demoRadioGroupSize" size="large">
    <LhRadio value="a" label="Option A" />
    <LhRadio value="b" label="Option B" />
  </LhRadioGroup>
</template>
```

## API Radio

### LhRadio Props

| Prop         | Description      | Type                             | Valeur par défaut |
| ----------- | ---------------- | -------------------------------- | ----------- |
| modelValue | Valeur sélectionnée en mode autonome | `unknown` | — |
| value | Valeur soumise | `unknown` | — |
| label | Texte du libellé | `string` | — |
| disabled | Désactivé | `boolean` | `false` |
| name | Nom du champ natif | `string` | — |
| size | Taille | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| sx | Props de mise en page sx | `LhSxProps` | — |

### LhRadioGroup Props

| Prop         | Description      | Type                             | Valeur par défaut |
| ----------- | ---------------- | -------------------------------- | ----------- |
| model-value | Valeur sélectionnée en mode autonome | `unknown` | — |
| disabled    | Désactiver tout le groupe | `boolean`                        | `false`     |
| name        | Nom du champ natif     | `string`                         | —           |
| size        | Taille des boutons radio du groupe | `'small' \| 'medium' \| 'large'` | `'medium'`  |

### Events

| Événement          | Description       | Paramètre         |
| ----------------- | ---------------- | ---------------- |
| update:modelValue | La valeur a changé | `value: unknown` |
| change            | La sélection a changé | `value: unknown` |

### Slots

| Slot    | Description     |
| ------- | -------- |
| default | Contenu personnalisé |


<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Définitions de types

Ce composant exporte les structures de types TypeScript suivantes (extraites automatiquement de `packages/components/radio/src/types.ts` et des sources `@lh-ui/share/core/*` ; cliquez sur chaque entrée pour déplier la définition complète ; la description des props se trouve dans le tableau Props ci-dessus) :

<details id="type-LhRadioSize">
<summary><code>LhRadioSize</code></summary>

```ts
export type LhRadioSize = typeof LH_SIZE_CONST[keyof typeof LH_SIZE_CONST]
```

</details>

<details id="type-LhRadioProps">
<summary><code>LhRadioProps</code></summary>

```ts
export interface LhRadioProps {
  modelValue?: unknown
  value?: unknown
  label?: string
  disabled?: boolean
  name?: string
  size?: LhRadioSize
  /** Props de mise en page sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhRadioGroupProps">
<summary><code>LhRadioGroupProps</code></summary>

```ts
export interface LhRadioGroupProps {
  modelValue?: unknown
  disabled?: boolean
  name?: string
  size?: LhRadioSize
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider } from '~/components'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'
import '@lh-ui/share/styles/config-provider'

const gender = ref('male')
const selectedFramework = ref('vue')
const selectedTheme = ref('option1')
const demoRadioDisabled = ref('')
const demoRadioDisabled2 = ref('1')
const demoRadioSmall = ref('1')
const demoRadioLarge = ref('1')
const demoRadioGroupDisabled = ref('a')
const demoRadioGroupSize = ref('a')
const locale = ref('zh-CN')
const selected = ref('vue')
const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
}
</script>

<style scoped>
.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}
</style>
