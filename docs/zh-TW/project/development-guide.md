# 專案開發規範

## 目錄職責

- `@lh-ui/share`（npm 依賴）：框架無關的純函式、類型、主題變數與全部元件 SCSS 原始碼，優先獨立測試。
- `packages/components/`：Vue 元件、元件類型。
- `packages/components/index.ts`：全量元件註冊清單和具名匯出。
- `packages/composables/`、`packages/locale/`、`packages/imperative/`：Vue 專屬的 composables、響應式語言殼與命令式呼叫。
- `tests/unit/`：工具和註冊清單測試（框架無關的 Core 單元測試在 `@lh-ui/share` 儲存庫，本儲存庫不重複）。
- `tests/components/`：元件繪製和互動測試。
- `docs/components/`：元件 API、範例和引入方式。範例程式碼區塊約定（中英鏡像一致）：
  **所有範例一律成對**——`vue composition` 圍欄（`<script setup lang="ts">`）後緊跟
  `vue options` 圍欄（`export default`），不再允許單個未標記 `vue` 純模板區塊。靜態範例
  （模板只含字面值 props）兩塊均配空腳本；含狀態範例的組合式腳本用類型化 `ref`、選項式腳本用
  `data()`/`methods`，狀態名與頁尾頁面級 `<script setup>`（DemoBlock 即時演示）保持一致。
  用 `node scripts/check-api-style-pairs.mjs --check` 校驗（須 0 缺口），
  `node scripts/fix-docs-demo-state.mjs` 稽核 DemoBlock 狀態宣告（須 0 affected）。
- `ai/`：階段性分析和優化記錄；穩定的開發規範同步到本目錄。

## 命名規範

- **反網域根**：`top.lhgb`（反寫 `www.lhgb.top`），是 lh-ui 家族所有儲存庫的命名根。
- **JS / npm 端**：套件名稱維持 `@lh-ui/*` scope——npm 套件名稱不允許點號，`top.lhgb` 無法直接做套件名稱；
  反網域落在中繼資訊層，`package.json` 的 `homepage` / `repository` / `author` 統一用 `lhgb.top`。
- **原生端**：`lh-ui-android` / `lh-ui-ios` / `lh-ui-harmony` / `lh-ui-windows` 的 applicationId /
  bundleId / package / 根命名空間才使用 `top.lhgb.*` 形式（不在本儲存庫）。
- **`LH` 前綴（非第三方符號必須帶）**：常數 `LH_XXX`；類型 / 介面 `LhXxx`；composable `useLhXxx`；
  模組級單例或小寫物件 `lhXxx`。BEM 類別名稱 `lh-xxx`、元件 `name: 'LhXxx'` 同屬此規範。
  `@lh-ui/share`（兄弟儲存庫）與第三方依賴的匯出符號不強制，本儲存庫只約束自己宣告的符號。

## 本地開發連動（家族佈局）

家族佈局下（`lh-ui-plus` 與 `lh-ui-share` 同父目錄），本地 dev / test / typecheck / build 四條路徑
全部脫離 npm 發版：前三條解析到**同級 share 儲存庫原始碼**（改 share 即時生效，無需建構），
建構鏈解析到**同級 share 儲存庫已建構產物**。share 的 npm 產物只服務終端使用者。四條路徑各自獨立的守衛，
兄弟儲存庫不存在時（CI 單儲存庫 clone、獨立下載）自動回退已安裝的 npm 套件，兩種佈局都能跑：

| 路徑 | 機制 | 入口 |
| --- | --- | --- |
| `pnpm dev` / `pnpm docs:dev` | vite alias 正規解析 `@lh-ui/share/**` → 兄弟儲存庫 `src/` 與 `styles/` | `scripts/local-share-alias.mjs`（`createLocalShareAliases`） |
| `pnpm test` / `pnpm vitest` | 同上（vitest 設定複用同一套 alias） | 同上 |
| `pnpm typecheck` | 產生 `tsconfig.dev.json`，`paths` 裡追加 `@lh-ui/share/*` → 兄弟儲存庫原始碼 | `scripts/gen-dev-tsconfig.mjs` |
| `pnpm build:local` | 把 `node_modules/@lh-ui/share` 改掛到兄弟儲存庫目錄，建構鏈讀其 `es/` + `lib/` + `styles/` | `scripts/link-local-share.mjs` |

注意：

- **根 `tsconfig.json` 不配 share paths**：rollup-plugin-dts 按 `ts.findConfigFile` 向上找到的就是
  它，加了原始碼對應會把兄弟儲存庫 `.ts` 拉進每個 dts program（`rollup.dts.config.js` 註解記錄過 120 program
  OOM）。dev typecheck 只能走產生的 `tsconfig.dev.json`（已 gitignore，不要手改、不要提交）。
- **建構鏈不配 rollup/vite 別名**：rollup 的 external 門禁 `['vue', /^@lh-ui\/share/]` 匹配的是
  bare 匯入符，別名會把 share 原始碼打進產物、破壞 external 與按需引入。`pnpm build:local` 只改
  `node_modules/@lh-ui/share` 的指向（解析路徑仍是 bare `@lh-ui/share/**`，external 照常生效），
  因此既不繞過 external，也不需要 share 先發版。兄弟儲存庫未 `pnpm build` 時腳本會跳過並提示，
  避免讀到產物空洞。`--restore` 或一次 `pnpm install` 即可還原回 npm 套件。
- **發版鏈仍走 npm**：`pnpm build`（含 `prepublishOnly`）讀 npm 套件，share 必須先發版（家族紅線）。
  `build:local` 只用於本地驗證。
- **`scripts/verify-theme-contrast.mjs` / `gen-type-docs.mjs`** 跟隨 `node_modules/@lh-ui/share`
  解析：`build:local` 連動時它們讀兄弟儲存庫產物，未連動時讀 npm 製品。
- **單儲存庫 clone 前置條件**：回退 npm 套件時 `dev/main.ts` 引入的 `@lh-ui/share/styles/index.scss`
  需要 share ≥ 0.4.0。

## 新增元件檢查清單

1. 建立元件目錄、獨立入口、`src/index.vue`、`src/types.ts` 和樣式入口；每個 SFC（含 `group.vue`
   等子元件）旁需有同名 `.vue.d.ts` shim（`DefineComponent<LhXxxProps, Record<string, any>, any>`），
   否則發佈的 d.ts 會殘留無法解析的 `.vue` 匯入。
2. 在 `packages/components/index.ts` 和 `src/index.ts` 中加入匯出及全量註冊。
3. 為可複用邏輯在 `@lh-ui/share` 的 `src/core/<component>/` 增加對應 Unit 測試（在 share 儲存庫完成）。
4. 增加元件測試、API 文件和 Changeset。
5. 依序執行 `pnpm lint`、`pnpm typecheck`、相關測試、`pnpm docs:build` 和 `pnpm build`。

## Git 記錄約定

- 原始碼、測試、文件、設定和 `.changeset/` 必須提交。
- `node_modules/`、coverage、建構產物、快取、日誌和本地環境檔案不提交。
- `.env.example` 可以提交，真實 `.env` 檔案不得提交。
- 不要手動提交 `es/`、`lib/`、`dist/`、`theme/` 等建構輸出，發佈時由建構腳本產生。
- **AI / agent 不得自行執行改動 git 狀態或歷史的動作**（`commit`、`push`、`git add` 含
  `--renormalize`、`reset`、`revert`、`restore`、`checkout` 還原、`stash`、`merge`、`rebase`
  等）；唯讀指令（`status`/`diff`/`log`/`show`）不受限。確需使用時必須先詢問維護者，說明
  動作內容、影響範圍和理由，經同意後執行。工作區與暫存區始終由維護者掌控。
