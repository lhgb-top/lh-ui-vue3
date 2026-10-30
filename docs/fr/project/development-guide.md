# Guide de développement

## Responsabilités des répertoires

- `@lh-ui/share` (dépendance npm) : fonctions pures indépendantes des frameworks, types, variables de thème et l'ensemble des sources SCSS des composants, à tester en priorité de manière indépendante.
- `packages/components/` : composants Vue, types des composants.
- `packages/components/index.ts` : liste d'enregistrement complète des composants et exports nommés.
- `packages/composables/`, `packages/locale/`, `packages/imperative/` : composables propres à Vue, coque réactive de langue et appels impératifs.
- `tests/unit/` : tests des utilitaires et de la liste d'enregistrement (les tests unitaires du Core, indépendants du framework, se trouvent dans le dépôt `@lh-ui/share`, non dupliqués ici).
- `tests/components/` : tests de rendu et d'interaction des composants.
- `docs/components/` : API des composants, exemples et modes d'import. Conventions des blocs d'exemple de code (identiques en miroir chinois / anglais) :
  **Tous les exemples vont par paires** — une clôture `vue composition` (`<script setup lang="ts">`) immédiatement suivie
  d'une clôture `vue options` (`export default`) ; les blocs `vue` contenant un simple modèle sans marquage ne sont plus
  autorisés. Pour les exemples statiques (modèle ne contenant que des props sous forme de littéraux), les deux blocs ont
  un script vide ; pour les exemples avec état, le script en composition utilise des `ref` typées et le script en options
  utilise `data()`/`methods`, les noms d'état étant conservés à l'identique dans le `<script setup>` de niveau page en
  fin de document (démonstration en direct de DemoBlock). Vérification avec
  `node scripts/check-api-style-pairs.mjs --check` (0 écart requis),
  `node scripts/fix-docs-demo-state.mjs` pour l'audit des déclarations d'état des DemoBlock (0 affecté requis).
- `ai/` : analyses et comptes rendus d'optimisation par étapes ; les conventions de développement stabilisées sont synchronisées dans ce répertoire.

## Convention de nommage

- **Racine en nom de domaine inverse** : `top.lhgb` (inverse de `www.lhgb.top`), racine de nommage de tous les dépôts de la famille lh-ui.
- **Côté JS / npm** : le nom du paquet conserve le scope `@lh-ui/*` — les noms de paquets npm n'acceptent pas les points, `top.lhgb` ne peut donc pas être utilisé directement comme nom de paquet ;
  le nom de domaine inverse se situe au niveau des métadonnées : `homepage` / `repository` / `author` du `package.json` utilisent uniformément `lhgb.top`.
- **Côté natif** : seuls les applicationId / bundleId / package / espaces de noms racines de `lh-ui-android` / `lh-ui-ios` / `lh-ui-harmony` / `lh-ui-windows` utilisent la forme `top.lhgb.*` (hors de ce dépôt).
- **Préfixe `LH` (obligatoire pour les symboles qui ne sont pas de tierce partie)** : constantes `LH_XXX` ; types / interfaces `LhXxx` ; composable `useLhXxx` ;
  singletons de module ou objets en minuscules `lhXxx`. Les noms de classes BEM `lh-xxx` et les `name: 'LhXxx'` des composants relèvent de la même convention.
  Les symboles exportés par `@lh-ui/share` (dépôt frère) et les dépendances tierces ne sont pas concernés ; ce dépôt ne contraint que les symboles qu'il déclare lui-même.

## Liaison de développement local (disposition familiale)

Dans la disposition familiale (`lh-ui-plus` et `lh-ui-share` partagent le même répertoire parent), les quatre chemins locaux dev / test / typecheck / build
se passent complètement des publications npm : les trois premiers se résolvent vers **les sources du dépôt share de même niveau** (modifier share prend effet immédiatement, sans construction),
et la chaîne de construction se résout vers **les artéfacts déjà construits du dépôt share de même niveau**. Les artéfacts npm de share ne servent que les utilisateurs finaux. Chaque chemin dispose de son propre garde-fou ;
en l'absence du dépôt frère (clone d'un seul dépôt en CI, téléchargement isolé), il y a repli automatique vers le paquet npm installé, afin que les deux configurations puissent fonctionner :

| Chemin | Mécanisme | Entrée |
| --- | --- | --- |
| `pnpm dev` / `pnpm docs:dev` | L'alias vite résout `@lh-ui/share/**` par expression régulière → dépôt frère `src/` et `styles/` | `scripts/local-share-alias.mjs` (`createLocalShareAliases`) |
| `pnpm test` / `pnpm vitest` | Idem (la configuration vitest réutilise le même jeu d'alias) | Idem |
| `pnpm typecheck` | Génère `tsconfig.dev.json`, ajoute dans `paths` `@lh-ui/share/*` → source du dépôt frère | `scripts/gen-dev-tsconfig.mjs` |
| `pnpm build:local` | Remonte `node_modules/@lh-ui/share` vers le répertoire du dépôt frère, la chaîne de construction lit ses `es/` + `lib/` + `styles/` | `scripts/link-local-share.mjs` |

Remarques :

- **Le `tsconfig.json` racine ne déclare pas de paths pour share** : rollup-plugin-dts, qui remonte via `ts.findConfigFile`,
  tombe dessus ; y ajouter une correspondance de source ferait entrer les `.ts` du dépôt frère dans chaque programme de dts
  (le commentaire de `rollup.dts.config.js` a déjà acté un OOM à 120 programmes). Le typecheck de dev ne peut passer que par
  le `tsconfig.dev.json` généré (git ignoré, à ne pas modifier à la main ni à commiter).
- **La chaîne de construction ne déclare pas d'alias rollup / vite** : le garde-fou external de rollup `['vue', /^@lh-ui\/share/]`
  correspond aux identifiants d'import nus ; un alias intégrerait la source de share dans les artéfacts et casserait
  external ainsi que l'import à la demande. `pnpm build:local` ne modifie que la cible de
  `node_modules/@lh-ui/share` (la résolution reste l'identifiant nu `@lh-ui/share/**`, external continue de fonctionner),
  de sorte qu'aucun contournement d'external n'a lieu et qu'aucune publication préalable de share n'est requise. Si le dépôt
  frère n'a pas exécuté `pnpm build`, le script saute l'étape et affiche un avertissement, afin de ne pas lire des artéfacts incomplets.
  `--restore` ou un simple `pnpm install` permettent de revenir au paquet npm.
- **La chaîne de publication reste sur npm** : `pnpm build` (`prepublishOnly` inclus) lit le paquet npm, share devant
  obligatoirement être publié en premier (ligne rouge de la famille). `build:local` ne sert qu'à la vérification locale.
- **`scripts/verify-theme-contrast.mjs` / `gen-type-docs.mjs`** suivent la résolution de
  `node_modules/@lh-ui/share` : en cas de liaison `build:local` ils lisent les artéfacts du dépôt frère, sinon les artéfacts npm.
- **Condition préalable au clone d'un dépôt unique** : lors du repli sur le paquet npm, l'import
  `@lh-ui/share/styles/index.scss` de `dev/main.ts` requiert share ≥ 0.4.0.

## Liste de contrôle pour l'ajout d'un composant

1. Créer le répertoire du composant, son entrée indépendante, `src/index.vue`, `src/types.ts` et l'entrée des styles ; chaque SFC (y compris les sous-composants
   tels que `group.vue`) doit être accompagné d'un shim `.vue.d.ts` de même nom (`DefineComponent<LhXxxProps, Record<string, any>, any>`),
   sinon les d.ts publiés conservent des imports `.vue` non résolus.
2. Ajouter les exports et l'enregistrement complet dans `packages/components/index.ts` et `src/index.ts`.
3. Ajouter des tests unitaires correspondants dans `src/core/<composant>/` de `@lh-ui/share` pour la logique réutilisable (à réaliser dans le dépôt share).
4. Ajouter les tests du composant, la documentation de l'API et un changeset.
5. Exécuter dans l'ordre `pnpm lint`, `pnpm typecheck`, les tests concernés, `pnpm docs:build` et `pnpm build`.

## Convention des enregistrements Git

- Le code source, les tests, la documentation, la configuration et `.changeset/` doivent être commités.
- `node_modules/`, la couverture de tests, les artéfacts de construction, les caches, les journaux et les fichiers d'environnement locaux ne sont pas commités.
- `.env.example` peut être commité, le véritable fichier `.env` ne doit pas l'être.
- Ne commitez pas manuellement les sorties de construction `es/`, `lib/`, `dist/`, `theme/` : elles sont générées par les scripts de construction lors de la publication.
- **L'IA / l'agent ne doit pas exécuter elle-même d'opérations modifiant l'état ou l'historique git** (`commit`, `push`, `git add` y compris
  `--renormalize`, `reset`, `revert`, `restore`, `checkout` pour restaurer, `stash`, `merge`, `rebase`
  etc.) ; les instructions en lecture seule (`status`/`diff`/`log`/`show`) ne sont pas concernées. En cas de nécessité, il faut d'abord demander au responsable, en précisant
  le contenu de l'opération, sa portée et sa justification, et n'agir qu'après accord. Le répertoire de travail et la zone d'index restent toujours sous le contrôle du responsable.
