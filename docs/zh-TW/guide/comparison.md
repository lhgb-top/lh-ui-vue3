# 元件庫比較與市場調研

本文是對 lh-ui-plus 的一次客觀市場調研：橫向比較主流 Vue 3 元件庫，並如實評估本庫自身的實用性、公開可查性與傳播度。
**所有資料採集於 2026-11-05，附來源連結，讀者可自行複核。**

## 資料口徑與複核方法

- npm 週下載量：`https://api.npmjs.org/downloads/point/last-week/<套件名>`
- GitHub 指標：`https://api.github.com/repos/<owner>/<repo>`
- 本庫自檢：倉庫原始碼（`packages/components/`、`tests/`、`docs/`）與 npm 已發布產物（`@lh-ui/vue3@1.1.0`、`@lh-ui/share@0.4.1`）
- 下載量反映「實際被安裝」的量級，stars 反映「關注度」，兩者不可互替，因此並列出

## 主流 Vue 3 元件庫全景（2026-11-05）

| 元件庫 | npm 週下載 | GitHub Stars | 最近一次推送 | 定位 | 商業模式 |
| --- | --- | --- | --- | --- | --- |
| Vuetify | 1,319,715 | 41,032 | 2026-11-04 | Material Design 全端框架 | 開源 + 付費主題/諮詢 |
| PrimeVue | 1,031,126 | 14,450 | 2026-09-24 | 多框架 UI 套件 | 開源 + PrimeFaces 商業版 |
| Element Plus | 765,555 | 27,840 | 2026-11-04 | 兩岸最廣泛的 Vue 3 企業級庫 | 純開源 |
| Ant Design Vue | 235,576 | 21,702 | 2026-10-22 | Ant Design 的 Vue 實作 | 純開源 |
| Naive UI | 195,115 | 18,603 | 2026-10-26 | TypeScript 原生、主題深度覆寫 | 純開源 |
| Vant | 100,492 | 24,410 | 2026-11-04 | 行動 H5 元件庫 | 純開源（有讚） |
| TDesign Vue Next | 31,488 | 2,201 | 2026-11-05 | 騰訊出品、多端同設計 | 純開源 |
| Arco Design Vue | 25,444 | 3,120 | 2026-10-30 | 位元組跳動出品、企業級設計系統 | 純開源 |
| **lh-ui-plus** | **9** | **0** | 見下文 | 國風水墨企業級元件庫 | 純開源 |

結論一目了然：**頭部庫的週下載在十萬到百萬量級，本庫是個位數，處於「已發布、未被採用」的冷啟動階段。** 這不是品質問題，而是傳播與信任問題——下文給出對照證據與增長方案。

## 特性矩陣

| 特性 | lh-ui-plus | Element Plus | Ant Design Vue | Naive UI | Vuetify |
| --- | --- | --- | --- | --- | --- |
| 樣式語言 | CSS 變數（190 個 token） | SCSS 變數 | Less token + CSS 變數 | CSS-in-JS + 主題函式 | SASS + 產生類別 |
| 暗色模式 | ✅ | ✅ | ✅ | ✅ | ✅ |
| 預設主題 | ✅ 5 套國風預設 | ❌（需自配） | ❌（需自配） | ❌（需自配） | ✅ |
| 花紋背景 | ✅ 6 種 | ❌ | ❌ | ❌ | ❌ |
| 跨框架核心 | ✅ 純函式邏輯在 `@lh-ui/share`，家族另有 Vue 2 / React 實作 | ❌ | ❌ | ❌ | ❌ |
| 國際化 | ✅ 文件站九語言；元件文案走語言包 | ✅ | ✅ | ✅ | ✅ |
| sx 原子化佈局 | ✅ 63/65 個元件內建 | ❌ | ❌ | ❌ | ❌ |
| PassThrough | ❌（以 CSS 變數 + themeVars 取代） | ❌ | ✅ | ✅ | ❌ |
| BEM 命名 | `lh-` | `el-` | `ant-` | `n-` | `v-` |

## 實用性評估（工程完成度）

從原始碼與發布產物核對：

| 維度 | 現狀 |
| --- | --- |
| 元件規模 | 65 個元件目錄、83 個註冊元件（含 Row/Col、Item 等子元件） |
| 型別 | 全量 TypeScript，約 130 個公開型別匯出 |
| 建構 | ESM / CJS / UMD 三形態 + 獨立 `.d.ts`，`files: ["es","lib","dist"]` |
| 按需引入 | `sideEffects` 已配，支援 tree-shaking 與子路徑按需引入 |
| 測試 | 68 個 spec（65 個元件一一對應 + 3 個單測），Vitest + jsdom |
| 文件 | 65 個元件文件頁 × 9 語言、15 篇指南 × 9 語言，合計約 720 頁 |
| API 表準確性 | 元件文件的 API 段落由 `pnpm api:check` 從 `src/types.ts` 產生，**從機制上防止文件與實作漂移** |
| 主題 | CSS 變數真源在 `@lh-ui/share/styles/theme/common/var.scss`，190 個唯一 `--lh-*` 變數 |
| CI / 發版 | GitHub Actions：lint → typecheck → 測試 → 覆蓋率 → 文件建構 → 建構；changesets 自動發版至 npm |

**結論**：作為「能用」的元件庫，lh-ui-plus 的工程完成度與中游競品相當，橫向比較的短板不在元件數量與品質，而在**生態、信任度與傳播**。

## 公開可查性與可防禦性審計

評估一個庫「是否經得起公開檢驗」（讀者可逐項核查）：

| 檢查項 | 結果 | 說明 |
| --- | --- | --- |
| npm 套件可查 | ✅ 通過 | [@lh-ui/vue3](https://www.npmjs.com/package/@lh-ui/vue3) 1.1.0（2026-10-12 發布，Apache-2.0）、[@lh-ui/share](https://www.npmjs.com/package/@lh-ui/share) 0.4.1 |
| CDN 可用 | ✅ 通過 | 套件詮釋資料已配 unpkg / jsdelivr 指向 `dist/vue3.js`，支援 script 標籤直接引入 |
| 文件站可存取 | ✅ 通過 | [https://www.lhgb.top/lhui/vue3/](https://www.lhgb.top/lhui/vue3/) 可存取，九語言切換正常 |
| 文件與實作匹配 | ✅ 通過 | 抽查（如 ColorPicker）文件 API 與 `src/types.ts` 一致；註冊表測試反向校驗所有元件目錄均已註冊 |
| GitHub 倉庫指向 | ⚠️ **存在硬傷** | `package.json` 的 `repository` 欄位指向 `github.com/lhgb-top/lh-ui-plus`——**公開 404**。組織 `lhgb-top` 下實際公開的是 [lh-ui-vue3](https://github.com/lhgb-top/lh-ui-vue3) 鏡像（0 star、25 commits）。npm 頁面點「Repository」連結會跳到不存在的倉庫 |
| 線上文件站新鮮度 | ⚠️ 滯後 | 線上首頁顯示「58 個元件」，而本地資料來源已是 65 個（含 Wave G 七元件）——線上為舊建構，需重新部署 |
| 依賴完整性 | ⚠️ 待修 | 本地鎖定的 `@lh-ui/share@0.4.0` 缺 Wave G 七元件（Text/Link/Result/InputTag/Autocomplete/Mentions/ColorPicker）的樣式產物；**npm 上 0.4.1 已含修復但本地未升級** |

## 傳播度現狀（同口徑對照）

| 指標 | lh-ui-plus | 對照（Element Plus） |
| --- | --- | --- |
| npm 週下載 | 9 | 765,555 |
| npm 月下載 | 480（2026-10-06 ~ 11-04） | 約 300 萬 |
| GitHub Stars | 0（公開鏡像 lh-ui-vue3） | 27,840 |
| 發布歷史 | 3 個版本（均發布於 2026-10-12 當天） | 持續迭代數年 |

誠實地說：**本庫目前沒有真實使用者。** 首日連發 1.0.0 / 1.1.0 後無後續版本，也無公開的社群互動紀錄。

## 定位分析：國風賽道的差異化與天花板

- **差異化真實存在**：「國風/水墨」視覺語言 + 花紋背景 + 傳統配色預設，在 Vue 3 元件庫中**沒有直接競品**。頭部庫全部是通用設計語言（Material / Ant / 中性自訂風）。
- **受眾畫像**：國風應用、文化類專案、個人作品站、需要強烈視覺識別度的中後台；以及願意為「好看」付出相容成本的開發者。
- **天花板也真實**：企業級選型以「穩定、生態、找人」為先，視覺風格是弱決策項。國風是**切入點而非護城河**——長期仍要回到品質、文件與生態。
- **結構性優勢**：`@lh-ui/share` 的框架無關核心意味著家族（Vue 2 / React / Uniapp）共享同一份邏輯與樣式，這是多數競品做不到的成本結構。

## 增長方案（按優先級）

### P0 修可信度（一週內）

1. **修正 `repository` / `bugs` 欄位**指向真實公開倉，或建立與倉庫名一致的公開倉庫——讓 npm 頁面的連結不再 404
2. **升級 `@lh-ui/share` 至 0.4.1 並發版**，補齊 Wave G 七元件樣式
3. **重新部署文件站**，使線上首屏數字與程式碼一致（65 元件）
4. 補齊 GitHub issues 模板、README 徽章（版本/licence/下載量）

### P1 降低試用門檻（一至兩週）

1. **線上 playground**：文件站嵌入 StackBlitz / CodeSandbox 一鍵試用，首屏即可看到效果而非先裝套件
2. **CDN 五分鐘教學**：突出 `dist/vue3.js` 的 script 標籤用法（已支援，但文件未強調）
3. **腳手架模板**：`pnpm create lh-ui` 或 Vite 模板倉庫，一條命令拉到可執行專案
4. 首頁補「誰適合用 / 誰不適合用」的誠實說明，降低錯配期望

### P2 內容傳播（持續）

1. **技術社區首發**：掘金 / 知乎 / SegmentFault / V2EX 的發布文章，標題主打「國風元件庫」這一記憶點，配角主題工作室截圖與動圖
2. **收錄提交**：awesome-vue、Vue 官方生態列表、各類 UI 庫聚合站點
3. **SEO 與比較文**：本頁就是內容資產——「Vue 3 元件庫選型/比較」是長尾搜尋詞，本文的真實資料會被檢索到
4. 視覺化傳播：B 站 / 抖音的錄屏內容（主題切換、花紋背景的視覺衝擊力適合短影片）

### P3 持續運營（機制化）

1. **固定發版節奏**（changesets 已就緒），讓 changelog 可讀、有節奏感
2. issue / PR 的快速回應，公開的路線圖
3. 沉澱真實使用案例，哪怕先是個人專案
4. 從「國風」延伸到「東方美學設計系統」敘事，放大差異化心智

::: tip 目標
冷啟動階段不追求與頭部比下載量，而是驗證「國風」這個假設能否帶來**第一批真實使用者與 star**。P0+P1 做完，傳播動作（P2）才不會把流量引向一個 404 的倉庫和過時的文件站。
:::

## 選擇建議

| 需求 | 推薦 |
| --- | --- |
| 國風視覺 / 花紋背景 / 東方美學 | **lh-ui-plus**（目前唯一選擇） |
| 通用企業級中後台、求穩 | Element Plus / Ant Design Vue |
| 深度主題訂製、TypeScript 原生體驗 | Naive UI |
| Material Design 全端 | Vuetify |
| 行動 H5 | Vant |
| 大廠設計體系（騰訊/位元組） | TDesign / Arco Design Vue |
| 跨框架共享同一套元件邏輯 | **lh-ui-plus**（`@lh-ui/share` 核心，家族另有 Vue 2 / React 實作） |
