# Comparaison et étude de marché

Une revue de marché objective de lh-ui-plus : comparaison horizontale avec les principales bibliothèques de composants Vue 3, ainsi qu'une évaluation honnête de son utilité, de sa vérifiabilité publique et de sa portée.
**Toutes les données ont été collectées le 2026-11-05, avec des liens vers les sources pour que vous puissiez tout vérifier vous-même.**

## Méthodologie

- Téléchargements hebdomadaires npm : `https://api.npmjs.org/downloads/point/last-week/<package>`
- Métriques GitHub : `https://api.github.com/repos/<owner>/<repo>`
- Auto-audit : code source du dépôt (`packages/components/`, `tests/`, `docs/`) face aux artefacts publiés sur npm (`@lh-ui/vue3@1.1.0`, `@lh-ui/share@0.4.1`)
- Les téléchargements mesurent les installations réelles ; les étoiles mesurent l'attention. Ils ne sont pas interchangeables, d'où leur affichage côte à côte

## Panorama des bibliothèques Vue 3 (2026-11-05)

| Bibliothèque | DL hebdo npm | Étoiles GitHub | Dernier push | Positionnement | Modèle |
| --- | --- | --- | --- | --- | --- |
| Vuetify | 1,319,715 | 41,032 | 2026-11-04 | Framework full-stack Material Design | OSS + thèmes/conseil payants |
| PrimeVue | 1,031,126 | 14,450 | 2026-09-24 | Suite UI multi-frameworks | OSS + PrimeFaces commercial |
| Element Plus | 765,555 | 27,840 | 2026-11-04 | Bibliothèque Vue 3 entreprise la plus utilisée en Chine | OSS pur |
| Ant Design Vue | 235,576 | 21,702 | 2026-10-22 | Implémentation Vue d'Ant Design | OSS pur |
| Naive UI | 195,115 | 18,603 | 2026-10-26 | TypeScript nat, thèmes profondément personnalisables | OSS pur |
| Vant | 100,492 | 24,410 | 2026-11-04 | Composants mobiles H5 | OSS pur (Youzan) |
| TDesign Vue Next | 31,488 | 2,201 | 2026-11-05 | Tencent, système de design multi-plateformes | OSS pur |
| Arco Design Vue | 25,444 | 3,120 | 2026-10-30 | ByteDance, système de design entreprise | OSS pur |
| **lh-ui-plus** | **9** | **0** | voir ci-dessous | Bibliothèque entreprise de style chinois (encre) | OSS pur |

La conclusion est sans appel : **les bibliothèques leaders font des centaines de milliers à des millions de téléchargements hebdomadaires ; celle-ci est à un seul chiffre, en phase « publiée mais non adoptée ».** C'est un problème de distribution et de confiance, pas de qualité — les sections suivantes en apportent la preuve et un plan de croissance.

## Matrice des fonctionnalités

| Fonctionnalité | lh-ui-plus | Element Plus | Ant Design Vue | Naive UI | Vuetify |
| --- | --- | --- | --- | --- | --- |
| Langage de style | Variables CSS (190 tokens) | Variables SCSS | Tokens Less + variables CSS | CSS-in-JS + fonctions de thème | SASS + classes générées |
| Mode sombre | ✅ | ✅ | ✅ | ✅ | ✅ |
| Thèmes prédéfinis | ✅ 5 (style chinois) | ❌ (à configurer) | ❌ (à configurer) | ❌ (à configurer) | ✅ |
| Fonds à motifs | ✅ 6 types | ❌ | ❌ | ❌ | ❌ |
| Noyau multi-framework | ✅ logique pure dans `@lh-ui/share` ; la famille propose des builds Vue 2 / React | ❌ | ❌ | ❌ | ❌ |
| i18n | ✅ site de docs en 9 langues ; textes des composants via packs de langue | ✅ | ✅ | ✅ | ✅ |
| Layout atomique sx | ✅ intégré dans 63/65 composants | ❌ | ❌ | ❌ | ❌ |
| PassThrough | ❌ (remplacé par variables CSS + themeVars) | ❌ | ✅ | ✅ | ❌ |
| Nommage BEM | `lh-` | `el-` | `ant-` | `n-` | `v-` |

## Évaluation de l'utilité (complétude technique)

Vérifiée face au code source et aux artefacts publiés :

| Dimension | État |
| --- | --- |
| Échelle des composants | 65 dossiers, 83 composants enregistrés (incl. sous-composants Row/Col, Item) |
| Types | TypeScript complet, ~130 exportations de types publics |
| Builds | ESM / CJS / UMD + `.d.ts` autonomes, `files: ["es","lib","dist"]` |
| Import à la demande | `sideEffects` configuré ; tree-shaking et imports de sous-chemins pris en charge |
| Tests | 68 specs (65 composants + 3 suites unitaires), Vitest + jsdom |
| Documentation | 65 pages de composants × 9 langues + 15 guides × 9 langues (~720 pages) |
| Exactitude des tables API | Les sections API de la doc sont générées depuis `src/types.ts` via `pnpm api:check` — **la dérive docs↔code est empêchée par construction** |
| Thèmes | Source de vérité des variables CSS : `@lh-ui/share/styles/theme/common/var.scss`, 190 variables `--lh-*` uniques |
| CI / Releases | GitHub Actions : lint → typecheck → tests → couverture → build docs → build ; changesets publie automatiquement sur npm |

**Conclusion** : en tant que bibliothèque *utilisable*, la complétude technique de lh-ui-plus est comparable à celle des concurrents de milieu de tableau. Ses faiblesses face aux acteurs établis sont l'écosystème, la confiance et la distribution — ni le nombre ni la qualité des composants.

## Audit de vérifiabilité publique

Cette bibliothèque résiste-t-elle à l'examen public ? Vérifiez point par point :

| Contrôle | Résultat | Notes |
| --- | --- | --- |
| Paquet npm | ✅ OK | [@lh-ui/vue3](https://www.npmjs.com/package/@lh-ui/vue3) 1.1.0 (publié le 2026-10-12, Apache-2.0), [@lh-ui/share](https://www.npmjs.com/package/@lh-ui/share) 0.4.1 |
| CDN | ✅ OK | Les métadonnées du paquet câblent unpkg / jsdelivr vers `dist/vue3.js` : l'usage via balise script fonctionne |
| Site de docs | ✅ OK | [https://www.lhgb.top/lhui/vue3/](https://www.lhgb.top/lhui/vue3/) accessible, changement de langue fonctionnel |
| Docs ↔ implémentation | ✅ OK | Vérifications par sondage (ex. ColorPicker) : l'API documentée correspond à `src/types.ts` ; le test de registre vérifie que chaque dossier de composant est enregistré |
| Lien du dépôt GitHub | ✅ Corrigé (2026-11-06) | Le champ `repository` du `package.json` pointait vers `github.com/lhgb-top/lh-ui-plus` — **404 public**. Corrigé en 1.2.0 vers le remote réel [lh-ui-vue3](https://github.com/lhgb-top/lh-ui-vue3) (le git remote de ce dépôt ; l'organisation héberge 10 dépôts famille) |
| Fraîcheur du site déployé | 🔄 Compilé, en attente d'upload | La page d'accueil affichait « 58 composants » alors que la source de données locale en a 65 (dont les 7 Wave G). Le build des neuf langues est prêt ; une fois uploadé, il correspondra |
| Complétude des dépendances | ✅ Corrigé (2026-11-06) | Le `@lh-ui/share@0.4.0` verrouillé localement manquait des styles des composants Wave G (et 0.4.1 non plus ne les contenait pas). **Correction réelle** : share `0.5.0` a livré les `styles/` et `es/core/` des sept composants ; cette bibliothèque est passée à `^0.5.0` avec toute la régression au vert |

## Portée actuelle (même étalon)

| Indicateur | lh-ui-plus | Comparaison (Element Plus) |
| --- | --- | --- |
| DL hebdo npm | 9 | 765,555 |
| DL mensuels npm | 480 (2026-10-06 ~ 11-04) | ~3M |
| Étoiles GitHub | 0 (miroir public lh-ui-vue3) | 27,840 |
| Historique des versions | 3 versions (toutes publiées le même jour, 2026-10-12) | Des années de versions continues |

Honnêtement : **cette bibliothèque n'a pas encore d'utilisateurs réels.** Après la publication de 1.0.0 et 1.1.0 le même jour, aucune autre version n'est sortie, ni aucune interaction communautaire publique.

## Positionnement : la différenciation du style chinois et son plafond

- **La différenciation est réelle** : un langage visuel « chinois/encre », des fonds à motifs et des palettes de pigments traditionnels n'ont **pas de concurrent direct** parmi les bibliothèques Vue 3. Tous les leaders sont des langages de design génériques (Material / Ant / styles neutres maison).
- **Audience** : applications de style chinois, projets culturels, sites personnels, tableaux de bord nécessitant une forte identité visuelle ; développeurs prêts à payer un coût de compatibilité pour « que ce soit beau ».
- **Le plafond est réel aussi** : le choix d'une stack en entreprise privilégie stabilité, écosystème et recrutement — le style visuel pèse peu. Le style chinois est **une porte d'entrée, pas un douve** : à long terme, la concurrence se joue sur la qualité, la doc et l'écosystème.
- **Avantage structurel** : le cœur agnostique au framework dans `@lh-ui/share` permet à la famille (Vue 2 / React / Uniapp) de partager une même logique et des styles — une structure de coûts que la plupart des concurrents ne peuvent pas égaler.

## Plan de croissance (par priorité)

### P0 Réparer la crédibilité (sous une semaine) — terminé le 2026-11-06

1. **Corriger les champs `repository` / `bugs`** — ✅ fait en 1.2.0, vers le vrai dépôt public
2. **Mettre à jour `@lh-ui/share` et publier** — ✅ share `0.5.0` publiée (avec les styles des sept composants) ; cette bibliothèque est passée à `^0.5.0` et validée en régression avec 1.2.0
3. **Redéployer le site de docs** — 🔄 build neuf langues prêt (65 composants, cette page incluse) ; l'upload en production est manuel
4. Badges du README (version / licence / téléchargements) — ✅ ajoutés

### P1 Baisser la barrière d'essai (une à deux semaines)

1. **Playground en ligne** : embarquer StackBlitz / CodeSandbox pour permettre l'essai avant l'installation
2. **Tutoriel CDN en 5 minutes** : mettre en avant l'usage par balise script de `dist/vue3.js` (déjà pris en charge mais absent de la doc)
3. **Scaffold** : `pnpm create lh-ui` ou un dépôt modèle Vite — une commande pour un projet fonctionnel
4. Ajouter un guide honnête « à qui ça convient / à qui ça ne convient pas » sur la page d'accueil

### P2 Diffusion de contenu (en continu)

1. **Publication dans les communautés techniques** : articles de lancement sur les plateformes chinoises (juejin / zhihu / SegmentFault / V2EX) avec l'accroche mémorable « une bibliothèque de composants de style chinois », captures du studio de thèmes et GIFs
2. **Soumissions aux annuaires** : awesome-vue, la liste officielle de l'écosystème Vue, les agrégateurs de bibliothèques UI
3. **SEO et articles de comparaison** : cette page elle-même est un actif — « comparatif des bibliothèques UI Vue 3 » est une recherche longue traîne et les données réelles de cette page sont indexables
4. Canaux visuels : enregistrements d'écran (le changement de thème et les fonds à motifs percutent en vidéo courte)

### P3 Exploitation soutenue (mécanismes)

1. **Un rythme de version fixe** (changesets est déjà en place) avec un changelog lisible
2. Réponse rapide aux issues / PR et une roadmap publique
3. Accumuler des cas d'usage réels, même personnels au début
4. Élargir le récit du « style chinois » à un « système de design d'esthétique orientale »

::: tip Objectif
En phase de démarrage, l'objectif n'est pas de rivaliser avec les leaders sur les téléchargements, mais de valider si l'hypothèse du « style chinois » attire **les premiers utilisateurs réels et les premières étoiles**. P0 + P1 doivent être faits avant la promotion (P2), sinon le trafic atterrit sur un dépôt 404 et une doc obsolète.
:::

## Guide de choix

| Besoin | Recommandation |
| --- | --- |
| Style chinois / fonds à motifs / esthétique orientale | **lh-ui-plus** (seule option aujourd'hui) |
| Tableaux de bord entreprise génériques, stabilité d'abord | Element Plus / Ant Design Vue |
| Personnalisation poussée des thèmes, TypeScript natif | Naive UI |
| Material Design multi-plateformes | Vuetify |
| Mobile H5 | Vant |
| Systèmes de design Tencent / ByteDance | TDesign / Arco Design Vue |
| Une seule logique de composants partagée entre frameworks | **lh-ui-plus** (cœur `@lh-ui/share` ; la famille propose aussi des builds Vue 2 / React) |
