# Avatar

`LhAvatar` permet d'afficher l'avatar d'un utilisateur ou d'une entité, sous trois formes : image, icône et texte. En cas d'échec de chargement de l'image, un repli automatique est effectué.

## Utilisation de base

<DemoBlock title="Avatar à partir d'une image">
  <LhAvatar src="https://api.dicebear.com/9.x/notionists/svg?seed=mo" />
  <LhAvatar
    src="https://api.dicebear.com/9.x/notionists/svg?seed=f"
    fit="cover"
    alt="Avatar de l'utilisateur"
  />
</DemoBlock>

`fit` contrôle le mode de recadrage (object-fit natif) et `alt` fournit le texte alternatif.

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- Avatar à partir d'une image -->
  <LhAvatar src="https://api.dicebear.com/9.x/notionists/svg?seed=mo" />
  <!-- Recadrage fit + texte alternatif alt -->
  <LhAvatar
    src="https://api.dicebear.com/9.x/notionists/svg?seed=f"
    fit="cover"
    alt="Avatar de l'utilisateur"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- Avatar à partir d'une image -->
  <LhAvatar src="https://api.dicebear.com/9.x/notionists/svg?seed=mo" />
  <!-- Recadrage fit + texte alternatif alt -->
  <LhAvatar
    src="https://api.dicebear.com/9.x/notionists/svg?seed=f"
    fit="cover"
    alt="Avatar de l'utilisateur"
  />
</template>
```

## Forme et taille

<DemoBlock title="Rond ou carré, quatre tailles">
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar shape="square" size="small" text="S" />
    <LhAvatar shape="square" size="medium" text="M" />
    <LhAvatar shape="square" size="large" text="L" />
    <LhAvatar size="large" text="Rond" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar
      shape="square"
      size="small"
      text="S"
    />
    <LhAvatar
      shape="square"
      size="medium"
      text="M"
    />
    <LhAvatar
      shape="square"
      size="large"
      text="L"
    />
    <LhAvatar
      size="large"
      text="Rond"
    />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar
      shape="square"
      size="small"
      text="S"
    />
    <LhAvatar
      shape="square"
      size="medium"
      text="M"
    />
    <LhAvatar
      shape="square"
      size="large"
      text="L"
    />
    <LhAvatar
      size="large"
      text="Rond"
    />
  </div>
</template>
```

## Repli sur icône et texte

<DemoBlock title="En l'absence d'image, repli dans l'ordre icon, puis text">
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar text="Encre" />
    <LhAvatar icon="user" />
    <LhAvatar text="Alice Chen" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar text="Encre" />
    <LhAvatar icon="user" />
    <LhAvatar text="Alice Chen" />
  </div>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <div style="display: flex; align-items: center; gap: 12px">
    <LhAvatar text="Encre" />
    <LhAvatar icon="user" />
    <LhAvatar text="Alice Chen" />
  </div>
</template>
```

L'avatar textuel affiche automatiquement le premier caractère (premier caractère pour le chinois, première lettre mise en majuscule pour l'alphabet latin).

## Échec de chargement de l'image

<!-- check-demos:ignore demo uses withBase for sub-path deployments; fence intentionally shows the literal path for users to copy -->
<DemoBlock title="En cas d'échec, repli vers text et émission de l'événement error">
  <LhAvatar
    :src="brokenAvatarSrc"
    text="Sec"
    @error="console.log('avatar load error')"
  />
</DemoBlock>

```vue composition
<template>
  <LhAvatar
    src="/broken-avatar.png"
    text="Sec"
    @error="onError"
  />
</template>

<script setup lang="ts">
function onError(e: Event) {
  console.log('avatar load error', e)
}
</script>
```

```vue options
<template>
  <LhAvatar
    src="/broken-avatar.png"
    text="Sec"
    @error="onError"
  />
</template>

<script>
export default {
  methods: {
    onError(e) {
      console.log('avatar load error', e)
    },
  },
}
</script>
```

## API

### Props

| Propriété  | Description                                     | Type                                                       | Valeur par défaut     |
| ----- | ---------------------------------------- | ---------------------------------------------------------- | ---------- |
| src | Adresse de l'image ; en l'absence de valeur, repli vers l'icône / le texte | `string` | — |
| alt | Texte alternatif | `string` | — |
| icon | Nom de l'icône (icônes intégrées de LhIcon, affichée lorsque src est absent) | `LhIconName` | — |
| text | Contenu textuel (en l'absence de src et d'icône, le premier caractère est affiché) | `string` | — |
| shape | Forme de l'avatar | `"circle" \| "square"` | `'circle'` |
| size | Taille de l'avatar | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| fit | Mode de chargement de l'image : fill / contain / cover | `"fill" \| "contain" \| "cover" \| "none" \| "scale-down"` | `'cover'` |
| sx | Propriétés de mise en page rapide sx | `LhSxProps` | — |

### Events

| Événement | Description               | Paramètre de rappel     |
| ------ | ------------------ | ------------ |
| error  | Émis en cas d'échec du chargement de l'image | `(e: Event)` |

### Accessibilité

- En mode image, le texte alternatif est fourni nativement par `<img alt>` ; en l'absence de `alt`, repli vers `text`, puis vers `avatar`
- En mode icône / texte, c'est l'élément racine qui endosse le rôle `role="img"`, avec `alt` comme nom accessible le cas échéant ; l'icône elle-même est marquée `aria-hidden`

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## Définitions de types

Les structures de types TypeScript exportées par ce composant sont présentées ci-dessous (extraction automatique à partir des sources `packages/components/avatar/src/types.ts` et `@lh-ui/share/core/*` ; cliquez sur chaque entrée pour afficher la définition complète ; la description des propriétés se trouve dans le tableau Props ci-dessus) :

<details id="type-LhAvatarProps">
<summary><code>LhAvatarProps</code></summary>

```ts
export interface LhAvatarProps {
  /** Adresse de l'image ; en l'absence de valeur, repli successif vers l'icône, puis le texte */
  src?: string
  /** Texte alternatif en cas d'échec de chargement, également utilisé comme alt */
  alt?: string
  /** Nom de l'icône (affichée lorsque src est vide ou que le chargement échoue ; icônes intégrées de LhIcon) */
  icon?: LhIconName
  /** Contenu de l'avatar textuel (en l'absence de src et d'icône, le premier caractère est affiché) */
  text?: string
  /** Forme de l'avatar */
  shape?: LhAvatarComponentShape
  /** Taille de l'avatar */
  size?: LhAvatarSize
  /** Mode de chargement de l'image : fill / contain / cover */
  fit?: 'fill' | 'contain' | 'cover' | 'none' | 'scale-down'
  /** Propriétés de mise en page rapide sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhAvatarSize">
<summary><code>LhAvatarSize</code></summary>

```ts
export type LhAvatarSize = LhComponentSize
```

</details>

<details id="type-LhAvatarShape">
<summary><code>LhAvatarShape</code></summary>

```ts
export type LhAvatarShape = LhAvatarComponentShape
```

</details>

<details id="type-LhAvatarComponentShape">
<summary><code>LhAvatarComponentShape</code> <sub>(provient de @lh-ui/share/core/avatar)</sub></summary>

```ts
export type LhAvatarShape = 'circle' | 'square'
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(provient de @lh-ui/share/core/icon (svgs.ts))</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
```

</details>

<details id="type-LhComponentSize">
<summary><code>LhComponentSize</code> <sub>(provient de @lh-ui/share/core/shared)</sub></summary>

```ts
export type LhComponentSize = (typeof LH_SIZE_CONST)[keyof typeof LH_SIZE_CONST]
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { withBase } from 'vitepress'

// L'URL de la démonstration d'erreur passe par withBase : lorsque le site est déployé
// sous un sous-chemin (par exemple /lhui/vue3/), la requête cible
// /lhui/vue3/broken-avatar.png, qui n'existe pas sur le site (un 404 franc déclenche
// l'événement error), au lieu de tomber sur la page de repli d'un autre site à la racine.
// The error-demo URL goes through withBase so the failing request stays inside
// this site's base under a sub-path deployment.
const brokenAvatarSrc = withBase('/broken-avatar.png')
</script>
