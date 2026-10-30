# プロジェクト開発ガイド

## ディレクトリ責務

- `@lh-ui/share`（npm 依存）：フレームワーク非依存の純関数、型、テーマ変数、および全コンポーネントの SCSS ソース。優先的に独立テストを行います。
- `packages/components/`：Vue コンポーネント、コンポーネントの型。
- `packages/components/index.ts`：全コンポーネントの登録リストと名前付きエクスポート。
- `packages/composables/`、`packages/locale/`、`packages/imperative/`：Vue 専用の composables、リアクティブな言語シェル、命令的呼び出し。
- `tests/unit/`：ユーティリティと登録リストのテスト（フレームワーク非依存の Core 単体テストは `@lh-ui/share` リポジトリにあり、本リポジトリでは重複しません）。
- `tests/components/`：コンポーネントのレンダリングとインタラクションのテスト。
- `docs/components/`：コンポーネントの API、サンプル、導入方法。サンプルコードブロックの規約（en とのミラーで一致）：
  **すべてのサンプルは必ずペアにします**——`vue composition` フェンス（`<script setup lang="ts">`）の直後に
  `vue options` フェンス（`export default`）を続け、未指定の単独 `vue` フェンス（純テンプレート块）は認めません。静的サンプル
  （テンプレートがリテラル props のみ）は両フェンスとも空スクリプトを併記します。状態を持つサンプルは、Composition API 側スクリプトで型付き `ref`、Options API 側スクリプトで
  `data()`/`methods` を使用し、状態名はページ末尾のページレベル `<script setup>`（DemoBlock のライブデモ）と一致させます。
  `node scripts/check-api-style-pairs.mjs --check` で検証します（0 件であること）、
  `node scripts/fix-docs-demo-state.mjs` で DemoBlock の状態宣言を監査します（0 件であること）。
- `ai/`：段階的な分析と最適化の記録。安定した開発ガイドラインは本ディレクトリに同期します。

## 命名規範

- **逆ドメインルート**：`top.lhgb`（`www.lhgb.top` の逆順）は、lh-ui ファミリー全リポジトリの命名ルートです。
- **JS / npm 側**：パッケージ名は `@lh-ui/*` スコープを維持します——npm のパッケージ名にドットは許されず、`top.lhgb` をそのままパッケージ名にはできません。
  逆ドメインはメタ情報層に適用し、`package.json` の `homepage` / `repository` / `author` は統一して `lhgb.top` を使用します。
- **ネイティブ側**：`lh-ui-android` / `lh-ui-ios` / `lh-ui-harmony` / `lh-ui-windows` の applicationId /
  bundleId / package / ルート名前空間のみが `top.lhgb.*` 形式を使用します（本リポジトリ外）。
- **`LH` プレフィックス（サードパーティ以外のシンボルは必須）**：定数 `LH_XXX`、型 / インターフェース `LhXxx`、composable `useLhXxx`、
  モジュールレベルのシングルトンや小文字始まりのオブジェクト `lhXxx`。BEM クラス名 `lh-xxx`、コンポーネントの `name: 'LhXxx'` も同じ規範に属します。
  `@lh-ui/share`（兄弟リポジトリ）とサードパーティ依存のエクスポートシンボルは対象外で、本リポジトリは自身が宣言するシンボルのみを制約します。

## ローカル開発連携（ファミリーレイアウト）

ファミリーレイアウト（`lh-ui-plus` と `lh-ui-share` が同じ親ディレクトリにある場合）では、ローカルの dev / test / typecheck / build の 4 経路すべてが
npm のリリースを経由しません：最初の 3 つは**兄弟リポジトリ share のソース**に解決され（share を編集すれば即座に反映、ビルド不要）、
ビルドチェーンは**兄弟リポジトリ share の構築済み成果物**に解決されます。share の npm 成果物はエンドユーザーのみを対象とします。4 つの経路はそれぞれ独立したガードを持ち、
兄弟リポジトリが存在しない場合（CI の単一リポジトリクローン、単体ダウンロード）はインストール済みの npm パッケージに自動フォールバックし、どちらのレイアウトでも動作します：

| 経路 | 仕組み | エントリー |
| --- | --- | --- |
| `pnpm dev` / `pnpm docs:dev` | vite alias の正規表現が `@lh-ui/share/**` を解決 → 兄弟リポジトリの `src/` と `styles/` | `scripts/local-share-alias.mjs`（`createLocalShareAliases`） |
| `pnpm test` / `pnpm vitest` | 同上（vitest 設定が同一の alias を再利用） | 同上 |
| `pnpm typecheck` | `tsconfig.dev.json` を生成し、`paths` に `@lh-ui/share/*` → 兄弟リポジトリのソースを追記 | `scripts/gen-dev-tsconfig.mjs` |
| `pnpm build:local` | `node_modules/@lh-ui/share` の向け先を兄弟リポジトリのディレクトリに切り替え、ビルドチェーンはその `es/` + `lib/` + `styles/` を読み取る | `scripts/link-local-share.mjs` |

注意：

- **ルートの `tsconfig.json` に share の paths は設定しない**：rollup-plugin-dts が `ts.findConfigFile` で遡って見つけるのは
  このファイルで、ソースマッピングを追加すると兄弟リポジトリの `.ts` をすべての dts program に引き込みます（`rollup.dts.config.js` のコメントに 120 program で
  OOM した記録あり）。dev の typecheck は生成された `tsconfig.dev.json` 経由のみ可能です（gitignore 済み、手動編集もコミットもしないこと）。
- **ビルドチェーンに rollup/vite の alias は設定しない**：rollup の external ガード `['vue', /^@lh-ui\/share/]` がマッチするのは
  bare インポート指定子で、alias を設定すると share のソースが成果物に取り込まれ、external とオンデマンド導入の両方が壊れます。`pnpm build:local` は
  `node_modules/@lh-ui/share` の向け先を変えるだけです（解決パスは引き続き bare `@lh-ui/share/**` で、external は通常どおり有効）。
  したがって external を迂回せず、share の事前リリースも不要です。兄弟リポジトリで `pnpm build` を実行していない場合、スクリプトはスキップしてメッセージを出し、
  空っぽの成果物を読み込むのを防ぎます。`--restore` または一度 `pnpm install` を実行すれば npm パッケージに戻せます。
- **リリースチェーンは引き続き npm 経由**：`pnpm build`（`prepublishOnly` を含む）は npm パッケージを読み取るため、share が先にリリースされている必要があります（ファミリーの赤線）。
  `build:local` はローカル検証専用です。
- **`scripts/verify-theme-contrast.mjs` / `gen-type-docs.mjs`** は `node_modules/@lh-ui/share`
  に従って解決されます：`build:local` の連携時は兄弟リポジトリの成果物を読み、未連携時は npm 成果物を読みます。
- **単一リポジトリクローンの前提条件**：npm パッケージにフォールバックする場合、`dev/main.ts` がインポートする `@lh-ui/share/styles/index.scss`
  には share ≥ 0.4.0 が必要です。

## 新規コンポーネントのチェックリスト

1. コンポーネントディレクトリ、個別エントリー、`src/index.vue`、`src/types.ts`、スタイルエントリーを作成します。各 SFC（`group.vue`
   などの子コンポーネントを含む）の隣には同名の `.vue.d.ts` shim（`DefineComponent<LhXxxProps, Record<string, any>, any>`）が必要です。
   さもないと公開する d.ts に解決不能な `.vue` インポートが残ります。
2. `packages/components/index.ts` と `src/index.ts` にエクスポートと全件登録を追加します。
3. 再利用可能なロジックについては `@lh-ui/share` の `src/core/<component>/` に対応する Unit テストを追加します（share リポジトリで実施）。
4. コンポーネントのテスト、API ドキュメント、Changeset を追加します。
5. 順に `pnpm lint`、`pnpm typecheck`、関連テスト、`pnpm docs:build`、`pnpm build` を実行します。

## Git 運用規約

- ソース、テスト、ドキュメント、設定、`.changeset/` は必ずコミットします。
- `node_modules/`、coverage、ビルド成果物、キャッシュ、ログ、ローカル環境ファイルはコミットしません。
- `.env.example` はコミット可能ですが、実際の `.env` ファイルはコミットしてはなりません。
- `es/`、`lib/`、`dist/`、`theme/` などのビルド出力は手動でコミットせず、公開時にビルドスクリプトが生成します。
- **AI / agent は 自ら git の状態や履歴を変更する操作（`commit`、`push`、`git add`（`--renormalize` 含む）、
  `reset`、`revert`、`restore`、`checkout` での復元、`stash`、`merge`、`rebase`
  など）を実行してはなりません**。読み取り専用のコマンド（`status`/`diff`/`log`/`show`）はこの限りではありません。使用が必要な場合は必ずメンテナーに確認し、
  操作内容、影響範囲、理由を説明した上で同意を得てから実行します。ワーキングツリーとステージングエリアは常にメンテナーが管理します。
