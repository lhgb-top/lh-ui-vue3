# 프로젝트 개발 규범

## 디렉터리 책임

- `@lh-ui/share` (npm 의존): 프레임워크 무관 순수 함수, 타입, 테마 변수와 모든 컴포넌트 SCSS 소스이며, 독립적으로 테스트하는 것을 우선합니다.
- `packages/components/`: Vue 컴포넌트, 컴포넌트 타입.
- `packages/components/index.ts`: 전체 컴포넌트 등록 목록과 이름 있는 내보내기.
- `packages/composables/`, `packages/locale/`, `packages/imperative/`: Vue 전용 composables, 반응형 언어 셸과 명령형 호출.
- `tests/unit/`: 도구와 등록 목록 테스트 (프레임워크 무관 Core 단위 테스트는 `@lh-ui/share` 저장소에 있으며, 이 저장소에서는 반복하지 않습니다).
- `tests/components/`: 컴포넌트 렌더링과 상호작용 테스트.
- `docs/components/`: 컴포넌트 API, 예시와 가져오기 방식. 예시 코드 블록 규약 (한영 미러 일치):
  **모든 예시는 반드시 쌍으로 작성** — `vue composition` 펜스 (`<script setup lang="ts">`) 뒤에
  `vue options` 펜스 (`export default`)가 바로 따라야 하며, 표시 없는 `vue` 순수 템플릿 블록 단독 사용은
  더 이상 허용하지 않습니다. 정적 예시 (템플릿에 리터럴 props만 있는 경우)는 두 블록 모두 빈 스크립트를
  배치하고, 상태가 있는 예시의 컴포지션 스크립트는 타입이 지정된 `ref`를, 옵션 스크립트는
  `data()`/`methods`를 사용하며, 상태 이름은 페이지 끝 페이지 수준 `<script setup>` (DemoBlock 실시간
  데모)과 일치시킵니다.
  `node scripts/check-api-style-pairs.mjs --check`로 검증 (0 결손이어야 함),
  `node scripts/fix-docs-demo-state.mjs`로 DemoBlock 상태 선언을 감사 (0건 영향이어야 함).
- `ai/`: 단계적 분석과 최적화 기록. 안정된 개발 규범은 이 디렉터리로 동기화합니다.

## 명명 규범

- **역도메인 루트**: `top.lhgb` (`www.lhgb.top`을 뒤집은 형태)이며, lh-ui 가족의 모든 저장소 명명 루트입니다.
- **JS / npm 쪽**: 패키지 이름은 `@lh-ui/*` scope를 유지합니다. npm 패키지 이름에는 점을 사용할 수 없어
  `top.lhgb`를 패키지 이름으로 직접 쓸 수 없기 때문에, 역도메인은 메타 정보 층에만 적용하고
  `package.json`의 `homepage` / `repository` / `author`는 `lhgb.top`으로 통일합니다.
- **네이티브 쪽**: `lh-ui-android` / `lh-ui-ios` / `lh-ui-harmony` / `lh-ui-windows`의 applicationId /
  bundleId / package / 루트 네임스페이스에서만 `top.lhgb.*` 형태를 사용합니다 (이 저장소에는 해당 없음).
- **`LH` 접두사 (타사 기호가 아닌 경우 필수)**: 상수 `LH_XXX`; 타입 / 인터페이스 `LhXxx`; composable `useLhXxx`;
  모듈 수준 싱글톤이나 소문자 객체 `lhXxx`. BEM 클래스 이름 `lh-xxx`, 컴포넌트 `name: 'LhXxx'`도 같은
  규범에 속합니다.
  `@lh-ui/share` (형제 저장소)와 타사 의존성의 내보내기 기호에는 강제하지 않으며, 이 저장소는 자신이
  선언한 기호만 제약합니다.

## 로컬 개발 연동 (가족 레이아웃)

가족 레이아웃 (`lh-ui-plus`와 `lh-ui-share`가 같은 부모 디렉터리)에서 로컬 dev / test / typecheck /
build 네 경로는 모두 npm 발행에서 벗어납니다. 앞의 세 경로는 **형제 share 저장소 소스코드**로 해석되어
(share를 고치면 즉시 반영되고, 빌드가 필요 없음) 빌드 체인은 **형제 share 저장소의 이미 빌드된 산물**로
해석됩니다. share의 npm 산물은 최종 사용자만을 위합니다. 네 경로는 각각 독립된 가드를 가지며,
형제 저장소가 없을 때 (CI 단일 저장소 clone, 개별 다운로드) 설치된 npm 패키지로 자동 되돌아가 두
레이아웃 모두 실행 가능합니다:

| 경로 | 메커니즘 | 진입 |
| --- | --- | --- |
| `pnpm dev` / `pnpm docs:dev` | vite alias 정규식으로 `@lh-ui/share/**`를 형제 저장소 `src/`와 `styles/`로 해석 | `scripts/local-share-alias.mjs` (`createLocalShareAliases`) |
| `pnpm test` / `pnpm vitest` | 동일 (vitest 설정이 같은 alias 세트를 재사용) | 동일 |
| `pnpm typecheck` | `tsconfig.dev.json`을 생성하고 `paths`에 `@lh-ui/share/*`를 형제 저장소 소스코드로 추가 | `scripts/gen-dev-tsconfig.mjs` |
| `pnpm build:local` | `node_modules/@lh-ui/share`를 형제 저장소 디렉터리로 옮겨 빌드 체인이その `es/` + `lib/` + `styles/`를 읽도록 함 | `scripts/link-local-share.mjs` |

주의:

- **루트 `tsconfig.json`에는 share paths를 설정하지 않습니다**: rollup-plugin-dts가
  `ts.findConfigFile`으로 위쪽으로 찾는 파일이 바로 이 파일인데, 소스코드 매핑을 추가하면 형제 저장소의
  `.ts`가 모든 dts program으로 들어옵니다 (`rollup.dts.config.js` 주석에 120개 program OOM이 기록되어
  있습니다). dev typecheck는 생성된 `tsconfig.dev.json`으로만 실행해야 합니다 (이미 gitignore되어 있어
  수작업으로 수정하거나 커밋하지 마세요).
- **빌드 체인에는 rollup/vite alias를 설정하지 않습니다**: rollup의 external 가드
  `['vue', /^@lh-ui\/share/]`가 매칭하는 것은 bare 가져오기 식별자인데, alias를 넣으면 share 소스코드가
  산물에 포함되어 external과 온디맨드 가져오기를 망칩니다. `pnpm build:local`은
  `node_modules/@lh-ui/share`가 가리키는 대상만 바꿉니다 (해석 경로는 여전히 bare `@lh-ui/share/**`이고 external은
  정상 작동). 따라서 external을 우회하지도, share가 먼저 발행될 필요도 없습니다. 형제 저장소에서
  `pnpm build`를 실행하지 않은 경우 스크립트는 건너뛰고 알려주어 산물이 비어 있는 것을 읽지 않도록
  합니다. `--restore` 또는 `pnpm install` 한 번이면 npm 패키지로 되돌아갑니다.
- **발행 체인은 여전히 npm을 따릅니다**: `pnpm build` (`prepublishOnly` 포함)는 npm 패키지를 읽으므로
  share가 먼저 발행되어야 합니다 (가족 붉은선). `build:local`은 로컬 검증에만 사용합니다.
- **`scripts/verify-theme-contrast.mjs` / `gen-type-docs.mjs`**는 `node_modules/@lh-ui/share`를 따라
  해석됩니다: `build:local` 연동 시 형제 저장소 산물을, 미연동 시 npm 산물을 읽습니다.
- **단일 저장소 clone 선행 조건**: npm 패키지로 되돌아갈 때 `dev/main.ts`가 가져오는
  `@lh-ui/share/styles/index.scss`는 share 0.4.0 이상이 필요합니다.

## 새 컴포넌트 추가 체크리스트

1. 컴포넌트 디렉터리, 독립 진입점, `src/index.vue`, `src/types.ts`와 스타일 진입점을 만듭니다. 모든 SFC
   (`group.vue` 등 하위 컴포넌트 포함) 옆에는 같은 이름의 `.vue.d.ts` shim
   (`DefineComponent<LhXxxProps, Record<string, any>, any>`)이 있어야 합니다. 그렇지 않으면 발행되는
   d.ts에 해석할 수 없는 `.vue` 가져오기가 남습니다.
2. `packages/components/index.ts`와 `src/index.ts`에 내보내기와 전체 등록을 추가합니다.
3. 재사용 가능한 로직은 `@lh-ui/share`의 `src/core/<component>/`에 대응하는 단위 테스트를 추가합니다
   (share 저장소에서 완료).
4. 컴포넌트 테스트, API 문서, Changeset을 추가합니다.
5. `pnpm lint`, `pnpm typecheck`, 관련 테스트, `pnpm docs:build`, `pnpm build`를 차례대로 실행합니다.

## Git 기록 규약

- 소스코드, 테스트, 문서, 설정과 `.changeset/`은 반드시 커밋합니다.
- `node_modules/`, coverage, 빌드 산물, 캐시, 로그와 로컬 환경 파일은 커밋하지 않습니다.
- `.env.example`은 커밋해도 되지만, 실제 `.env` 파일은 커밋해서는 안 됩니다.
- `es/`, `lib/`, `dist/`, `theme/` 등 빌드 출력은 수작업으로 커밋하지 마세요. 발행 시 빌드 스크립트가
  생성합니다.
- **AI / agent는 git 상태나 이력을 변경하는 작업을 스스로 실행해서는 안 됩니다** (`commit`, `push`,
  `git add` (`--renormalize` 포함), `reset`, `revert`, `restore`, `checkout` 되돌리기, `stash`, `merge`,
  `rebase` 등). 읽기 전용 명령 (`status`/`diff`/`log`/`show`)은 제한 없음. 사용이 필요할 때는 반드시
  유지보수자에게 먼저 물어 작업 내용, 영향 범위, 이유를 설명하고 동의를 받은 뒤 실행합니다. 작업
  디렉터리와 스테이지는 항상 유지보수자가 관리합니다.
