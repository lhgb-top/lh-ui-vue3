# Comparison & Market Research

An objective market review of lh-ui-plus: how it compares to mainstream Vue 3 component libraries, plus an honest assessment of its own utility, public verifiability, and reach.
**All data collected on 2026-11-05 with source links — you can verify every number yourself.**

## Methodology

- npm weekly downloads: `https://api.npmjs.org/downloads/point/last-week/<package>`
- GitHub metrics: `https://api.github.com/repos/<owner>/<repo>`
- Self-audit: repository source (`packages/components/`, `tests/`, `docs/`) against published npm artifacts (`@lh-ui/vue3@1.1.0`, `@lh-ui/share@0.4.1`)
- Downloads measure actual installs; stars measure attention — both are listed side by side

## Mainstream Vue 3 Libraries (2026-11-05)

| Library | npm weekly downloads | GitHub Stars | Last push | Positioning | Model |
| --- | --- | --- | --- | --- | --- |
| Vuetify | 1,319,715 | 41,032 | 2026-11-04 | Material Design full-stack framework | OSS + paid themes/consulting |
| PrimeVue | 1,031,126 | 14,450 | 2026-09-24 | Multi-framework UI suite | OSS + PrimeFaces commercial |
| Element Plus | 765,555 | 27,840 | 2026-11-04 | Most widely used Vue 3 enterprise library in China | Pure OSS |
| Ant Design Vue | 235,576 | 21,702 | 2026-10-22 | Ant Design for Vue | Pure OSS |
| Naive UI | 195,115 | 18,603 | 2026-10-26 | TypeScript-native, deep theme overrides | Pure OSS |
| Vant | 100,492 | 24,410 | 2026-11-04 | Mobile H5 components | Pure OSS (Youzan) |
| TDesign Vue Next | 31,488 | 2,201 | 2026-11-05 | Tencent, multi-platform design system | Pure OSS |
| Arco Design Vue | 25,444 | 3,120 | 2026-10-30 | ByteDance enterprise design system | Pure OSS |
| **lh-ui-plus** | **9** | **0** | see below | Chinese-ink enterprise library | Pure OSS |

The picture is unambiguous: **head libraries do hundreds of thousands to millions of weekly downloads; this library is in the single digits — "published but unused".** This is a distribution and trust problem, not a quality problem — the sections below present the evidence and a growth plan.

## Feature Matrix

| Feature | lh-ui-plus | Element Plus | Ant Design Vue | Naive UI | Vuetify |
| --- | --- | --- | --- | --- | --- |
| Styling | CSS variables (190 tokens) | SCSS variables | Less tokens + CSS variables | CSS-in-JS + theme fns | SASS + generated classes |
| Dark mode | ✅ | ✅ | ✅ | ✅ | ✅ |
| Preset themes | ✅ 5 Chinese-style presets | ❌ (DIY) | ❌ (DIY) | ❌ (DIY) | ✅ |
| Pattern backgrounds | ✅ 6 types | ❌ | ❌ | ❌ | ❌ |
| Cross-framework core | ✅ pure logic in `@lh-ui/share`; family includes Vue 2 / React builds | ❌ | ❌ | ❌ | ❌ |
| i18n | ✅ docs in 9 languages; component text via locale packs | ✅ | ✅ | ✅ | ✅ |
| sx atomic layout | ✅ built into 63/65 components | ❌ | ❌ | ❌ | ❌ |
| PassThrough | ❌ (replaced by CSS variables + themeVars) | ❌ | ✅ | ✅ | ❌ |
| BEM naming | `lh-` | `el-` | `ant-` | `n-` | `v-` |

## Utility Assessment (Engineering Completeness)

Verified against source and published artifacts:

| Dimension | Status |
| --- | --- |
| Component scale | 65 component directories, 83 registered components (incl. Row/Col, Item sub-components) |
| Types | Full TypeScript, ~130 public type exports |
| Builds | ESM / CJS / UMD + standalone `.d.ts`, `files: ["es","lib","dist"]` |
| On-demand import | `sideEffects` configured; tree-shaking and subpath imports supported |
| Tests | 68 specs (65 one-per-component + 3 unit suites), Vitest + jsdom |
| Docs | 65 component pages × 9 languages + 15 guide pages × 9 languages (~720 pages total) |
| API table accuracy | Docs API sections generated from `src/types.ts` via `pnpm api:check` — **drift between docs and code is prevented by construction** |
| Theming | CSS variable source of truth: `@lh-ui/share/styles/theme/common/var.scss`, 190 unique `--lh-*` variables |
| CI / Release | GitHub Actions: lint → typecheck → tests → coverage → docs build → build; changesets auto-publish to npm |

**Conclusion**: as a *usable* library, lh-ui-plus's engineering completeness is comparable to mid-tier competitors. Its weak spots versus incumbents are ecosystem, trust, and distribution — not component count or quality.

## Public Verifiability Audit

Can this library withstand public scrutiny? Check item by item:

| Check | Result | Notes |
| --- | --- | --- |
| npm package | ✅ Pass | [@lh-ui/vue3](https://www.npmjs.com/package/@lh-ui/vue3) 1.1.0 (published 2026-10-12, Apache-2.0), [@lh-ui/share](https://www.npmjs.com/package/@lh-ui/share) 0.4.1 |
| CDN | ✅ Pass | Package metadata wires unpkg / jsdelivr to `dist/vue3.js` — direct script-tag usage works |
| Docs site | ✅ Pass | [https://www.lhgb.top/lhui/vue3/](https://www.lhgb.top/lhui/vue3/) reachable, 9-language switching works |
| Docs ↔ implementation | ✅ Pass | Spot checks (e.g. ColorPicker) match docs API to `src/types.ts`; the registry spec reverse-checks that every component directory is registered |
| GitHub repository link | ✅ Fixed (2026-11-06) | `package.json`'s `repository` field pointed to `github.com/lhgb-top/lh-ui-plus` — **404 on the public web**. Fixed in 1.2.0 to the real remote [lh-ui-vue3](https://github.com/lhgb-top/lh-ui-vue3) (this repo's git remote; the org hosts 10 family repos) |
| Docs site freshness | 🔄 Built, awaiting upload | The live homepage previously showed "58 components" while the local data source has 65 (including the seven Wave G components). A fresh nine-language build is ready; once uploaded it will match |
| Dependency completeness | ✅ Fixed (2026-11-06) | The locally locked `@lh-ui/share@0.4.0` lacked style artifacts for the Wave G components (and 0.4.1 on npm did not contain the fix either). **Actual fix**: share `0.5.0` shipped the seven components' `styles/` and `es/core/`; this library upgraded to `^0.5.0` with full regression green |

## Reach (Same Yardstick)

| Metric | lh-ui-plus | Comparison (Element Plus) |
| --- | --- | --- |
| npm weekly downloads | 9 | 765,555 |
| npm monthly downloads | 480 (2026-10-06 ~ 11-04) | ~3M |
| GitHub Stars | 0 (public mirror lh-ui-vue3) | 27,840 |
| Release history | 3 versions (all published on 2026-10-12) | Years of continuous releases |

Honestly: **this library has no real users yet.** 1.0.0 and 1.1.0 shipped the same day with no follow-up release and no public community interaction since.

## Positioning: Differentiation and Its Ceiling

- **The differentiation is real**: a "Chinese ink-wash" visual language, pattern backgrounds, and traditional pigment presets have **no direct competitor** among Vue 3 libraries. Every head library is a generic design language (Material / Ant / neutral custom).
- **Audience**: Chinese-style apps, cultural projects, personal portfolio sites, dashboards that need a strong visual identity; developers willing to trade some compatibility cost for "looks distinctive".
- **The ceiling is real too**: enterprise selection prioritizes stability, ecosystem, and hiring — visual style is a weak decision factor. Chinese style is an **entry point, not a moat**; long term you still compete on quality, docs, and ecosystem.
- **Structural advantage**: the framework-agnostic core in `@lh-ui/share` means the family (Vue 2 / React / Uniapp) shares one logic and style source — a cost structure most competitors cannot match.

## Growth Plan (by Priority)

### P0 Fix credibility (within a week) — completed 2026-11-06

1. **Fix the `repository` / `bugs` fields** — ✅ done in 1.2.0, pointing at the real public repo
2. **Upgrade `@lh-ui/share` and release** — ✅ share `0.5.0` shipped (with the seven components' styles); this library upgraded to `^0.5.0` and regression-verified alongside 1.2.0
3. **Redeploy the docs site** — 🔄 nine-language build produced (65 components, including this page); uploading to production is a manual maintainer step
4. README badges (version / license / downloads) — ✅ added

### P1 Lower the trial barrier (one to two weeks)

1. **Online playground**: embed StackBlitz / CodeSandbox so the first impression is interactive, not "install first"
2. **CDN five-minute tutorial**: highlight the script-tag usage of `dist/vue3.js` (already supported, but not surfaced in docs)
3. **Scaffold template**: `pnpm create lh-ui` or a Vite template repo — one command to a running project
4. Honest "who should / shouldn't use this" guidance on the homepage

### P2 Content distribution (ongoing)

1. **Launch posts** on developer communities (Juejin / Zhihu / SegmentFault / V2EX), leading with the memorable hook "a Chinese-style component library", with theme-studio screenshots and GIFs
2. **Directory submissions**: awesome-vue, the Vue ecosystem list, UI-library aggregators
3. **SEO and comparison content**: this very page is the asset — "Vue 3 UI library comparison" is a long-tail search term and this page's real data is indexable
4. Visual channels: short-screen recordings (theme switching and pattern backgrounds shine in short video)

### P3 Sustained operations (mechanisms)

1. **A steady release cadence** (changesets is already wired) with a readable changelog
2. Fast issue / PR responses and a public roadmap
3. Accumulate real-world use cases, starting with personal projects
4. Extend the narrative from "Chinese style" to an "Eastern aesthetic design system" to widen the differentiated mindshare

::: tip Goal
In cold start, the goal is not to match head libraries on downloads but to test whether the "Chinese style" hypothesis earns the **first batch of real users and stars**. P0 + P1 must happen before promotion (P2) — otherwise traffic lands on a 404 repo and a stale docs site.
:::

## Choosing a Library

| Need | Recommendation |
| --- | --- |
| Chinese-style visuals / pattern backgrounds / Eastern aesthetics | **lh-ui-plus** (currently the only option) |
| General enterprise dashboards, stability first | Element Plus / Ant Design Vue |
| Deep theming, TypeScript-native experience | Naive UI |
| Material Design across platforms | Vuetify |
| Mobile H5 | Vant |
| Big-vendor design systems (Tencent / ByteDance) | TDesign / Arco Design Vue |
| One component logic shared across frameworks | **lh-ui-plus** (`@lh-ui/share` core; the family also has Vue 2 / React builds) |
