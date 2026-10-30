# Development Guide

## Directory responsibilities

- `@lh-ui/share` (npm dependency): framework-agnostic pure functions, types, theme variables and all
  component SCSS sources. Prefer testing it independently.
- `packages/components/`: Vue components and their types.
- `packages/components/index.ts`: the full component registration list and named exports.
- `packages/composables/`, `packages/locale/`, `packages/imperative/`: Vue-specific composables, the
  reactive locale wrapper and imperative call helpers.
- `tests/unit/`: tooling and registration-list tests (framework-agnostic Core unit tests live in the
  `@lh-ui/share` repository and are not duplicated here).
- `tests/components/`: component rendering and interaction tests.
- `docs/components/`: component API, examples and import guidance. Example code-block convention
  (kept in sync between the Chinese and English mirrors):
  **examples always come in pairs** — a `vue composition` fence (`<script setup lang="ts">`) immediately
  followed by a `vue options` fence (`export default`); a single untagged plain `vue` template block is no
  longer allowed. For static examples (templates with only literal props) both blocks carry an empty script;
  for stateful examples the composition script uses typed `ref` and the options script uses `data()` /
  `methods`, with state names matching the page-level `<script setup>` at the bottom of the page
  (the DemoBlock live demo). Validate with `node scripts/check-api-style-pairs.mjs --check`
  (must report 0 gaps) and audit DemoBlock state declarations with
  `node scripts/fix-docs-demo-state.mjs` (must report 0 affected).
- `ai/`: staged analysis and optimization records; stable development conventions are synced into this
  directory.

## Naming conventions

- **Reverse-DNS root**: `top.lhgb` (the reverse of `www.lhgb.top`) is the naming root for every repository
  in the lh-ui family.
- **JS / npm side**: package names keep the `@lh-ui/*` scope — npm package names cannot contain dots, so
  `top.lhgb` cannot be used as a package name directly. The reverse-DNS name lives in the metadata layer:
  `homepage` / `repository` / `author` in `package.json` consistently use `lhgb.top`.
- **Native side**: `lh-ui-android` / `lh-ui-ios` / `lh-ui-harmony` / `lh-ui-windows` are the only places
  using the `top.lhgb.*` form for applicationId / bundleId / package / root namespace (not in this repo).
- **`LH` prefix (required on non-third-party symbols)**: constants `LH_XXX`; types / interfaces `LhXxx`;
  composables `useLhXxx`; module-level singletons or lowercase objects `lhXxx`. BEM class names `lh-xxx`
  and component `name: 'LhXxx'` belong to the same convention. Symbols exported by `@lh-ui/share`
  (the sibling repo) and by third-party dependencies are not required to follow it; this repo only
  constrains the symbols it declares itself.

## Local development linking (family layout)

Under the family layout (`lh-ui-plus` and `lh-ui-share` share one parent directory), all four local
pathways — dev / test / typecheck / build — bypass npm publishing entirely: the first three resolve to the
**sibling share repository's sources** (edits to share take effect immediately, no build needed), while the
build chain resolves to the **sibling's already-built artifacts**. The npm artifacts of share only serve
end users. Each pathway has its own independent guard: when the sibling repo is absent (single-repo CI
clone, standalone download) it falls back to the installed npm package, so both layouts work:

| Pathway | Mechanism | Entry point |
| --- | --- | --- |
| `pnpm dev` / `pnpm docs:dev` | vite alias resolves `@lh-ui/share/**` to the sibling repo's `src/` and `styles/` | `scripts/local-share-alias.mjs` (`createLocalShareAliases`) |
| `pnpm test` / `pnpm vitest` | same (the vitest config reuses the same aliases) | same |
| `pnpm typecheck` | generates `tsconfig.dev.json` with `@lh-ui/share/*` paths appended, pointing at the sibling's sources | `scripts/gen-dev-tsconfig.mjs` |
| `pnpm build:local` | re-points `node_modules/@lh-ui/share` at the sibling directory so the build chain reads its `es/` + `lib/` + `styles/` | `scripts/link-local-share.mjs` |

Notes:

- **The root `tsconfig.json` must not configure share paths**: `rollup-plugin-dts` resolves upwards via
  `ts.findConfigFile` and would find it; adding source mappings would pull the sibling repo's `.ts` files
  into every dts program (the `rollup.dts.config.js` comments record a 120-program OOM). Dev typecheck must
  go through the generated `tsconfig.dev.json` (gitignored — do not hand-edit it, do not commit it).
- **The build chain must not configure rollup/vite aliases**: the rollup external guard
  `['vue', /^@lh-ui\/share/]` matches bare import specifiers; an alias would bundle share's sources into
  the artifacts and break externals and on-demand imports. `pnpm build:local` only changes where
  `node_modules/@lh-ui/share` points (resolution still goes through the bare `@lh-ui/share/**` specifier, so
  externals keep working), which means it neither bypasses externals nor requires share to be published
  first. If the sibling repo has not run `pnpm build`, the script skips with a message rather than reading
  incomplete artifacts. `--restore` or a single `pnpm install` restores the npm package.
- **The release chain still goes through npm**: `pnpm build` (including `prepublishOnly`) reads the npm
  package, so share must be published first (a family red line). `build:local` is for local validation only.
- **`scripts/verify-theme-contrast.mjs` / `gen-type-docs.mjs`** follow `node_modules/@lh-ui/share`:
  they read the sibling's artifacts when `build:local` linking is active, and the npm artifacts otherwise.
- **Single-repo clone prerequisite**: when falling back to the npm package, the
  `@lh-ui/share/styles/index.scss` imported by `dev/main.ts` requires share ≥ 0.4.0.

## Checklist for adding a component

1. Create the component directory, its standalone entry, `src/index.vue`, `src/types.ts` and the style
   entry. Every SFC (including sub-components such as `group.vue`) needs a same-named `.vue.d.ts` shim
   (`DefineComponent<LhXxxProps, Record<string, any>, any>`), otherwise the published d.ts files retain
   unresolvable `.vue` imports.
2. Add the exports and full registration in `packages/components/index.ts` and `src/index.ts`.
3. Add a matching unit test in `@lh-ui/share`'s `src/core/<component>/` for reusable logic (done in the
   share repository).
4. Add component tests, API documentation and a changeset.
5. Run `pnpm lint`, `pnpm typecheck`, the relevant tests, `pnpm docs:build` and `pnpm build` in order.

## Git commit conventions

- Source, tests, documentation, configuration and `.changeset/` must be committed.
- `node_modules/`, coverage, build artifacts, caches, logs and local environment files must not be committed.
- `.env.example` may be committed; real `.env` files must never be committed.
- Do not manually commit build outputs such as `es/`, `lib/`, `dist/`, `theme/` — they are generated by
  the build scripts at release time.
- **AI / agents must not run any command that changes git state or history** (`commit`, `push`,
  `git add` including `--renormalize`, `reset`, `revert`, `restore`, `checkout` restore, `stash`, `merge`,
  `rebase`, etc.); read-only commands (`status` / `diff` / `log` / `show`) are unrestricted. When such an
  operation is genuinely needed, ask the maintainer first, explaining the action, its impact and the
  rationale, and only proceed after approval. The working tree and staging area are always controlled by
  the maintainer.
