# ImagePreview 이미지 미리보기

전체 화면 이미지 미리보기 컴포넌트(web 플랫폼 자체 구현 형태): 루트 노드는
`Teleport`로 `body`에 보내지는 그림자 오버레이이며, 인덱스는 `v-model`로
제어합니다(`-1` / 미전달 = 닫힘). 루프 페이징, 인덱스 표시, 마우스 휠 확대,
확대 상태 드래그 이동, 원본 크기 상태에서 수평 스와이프 페이징, 키보드 조작을
지원합니다. 인덱스 환산, 확대 클램프, 이동 경계, 문구와 접근성 라벨은 모두
`@lh-ui/share/core/image-preview` 순수 로직에서 처리합니다
(`resolveImagePreviewIndex` / `clampScale` / `clampPan` /
`getImagePreviewIndexText`). 이 컴포넌트는 반응형 연결과 제스처 바인딩만
담당합니다.

`Image` 컴포넌트 내장 viewer와의 경계: `Image`의 `preview` + `preview-src-list`는
'이미지를 누르면 바로 보는' 가벼운 내장 형태입니다(툴바 버튼으로 확대 / 회전,
`v-model` 인덱스 없음). `ImagePreview`는 독립적인 제어형 미리보기 레이어로,
이미지 목록과 현재 인덱스를 직접 들고 있으며, 목록 / 폭포순 등 '이미지가
페이지에 렌더링되지 않는' 시나리오에 적합합니다. 두 컴포넌트는 서로 의존하지
않으므로 상황에 맞게 선택할 수 있고, `Image`의 미리보기 진입점을
`ImagePreview`로 교체할 수도 있습니다(`@click`과 `images`를 직접 관리).

## 기본 사용법

두 가지 구동 방식: `v-model`로 인덱스를 바인딩(외부 상태로 열고 닫기)하거나,
`ref`로 `open()` / `close()`를 호출(컴포넌트 내부 상태가 대체하며, 바인딩하지
않았을 때도 사용 가능).

<DemoBlock title="제어형 인덱스">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">첫 번째 이미지 열기</LhButton>
  <LhButton size="small" @click="index = 2">세 번째 이미지 열기</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / 미전달 = 닫힘; >= 0이 현재 인덱스
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">첫 번째 이미지 열기</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="메서드 호출">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">메서드 open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">메서드 open(2)</LhButton>
</div>
<LhImagePreview ref="preview" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="preview?.open(0)">메서드 open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## 제스처와 키보드

- **마우스 휠 확대**: 이미지 위에서 마우스 휠을 굴리면 확대 / 축소됩니다
  (Ctrl 조합 없이),범위는 `minZoom`–`maxZoom`(기본 1–3)이며 `clampScale`이
  클램프합니다
- **드래그 이동**: `scale > 1`일 때 누른 채로 드래그하면 이미지를 이동합니다.
  경계는 `clampPan`이 보장합니다(어두운 가장자리가 드러나지 않음).
  손을 떼면 `swipeDuration`에 따라 되돌아옵니다
- **수평 스와이프 페이징**: `scale == 1`일 때 좌우로 50px 이상 스와이프하면
  이전 / 다음 이미지로 전환합니다. 좁은 화면(768px 이하)에서는 데스크톱
  페이징 버튼이 자동으로 숨겨지고 제스처가 대신합니다
- **키보드**: 열려 있는 동안 `←` / `→`로 페이징, `Escape`로 닫습니다
  (윈도우 수준 리스닝, 컴포넌트에 포커스가 없어도 조작 가능)
- 오버레이 클릭으로 닫기는 `closeOnPressOverlay`로 끌 수 있습니다

<DemoBlock title="루프와 비루프">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">열기(루프)</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">열기(비루프)</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## API

### ImagePreview Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| images | 이미지 주소 목록(빈 값은 자동으로 필터링) | `string[]` | — |
| modelValue | 현재 인덱스(제어형; -1 또는 미전달 = 닫힘) | `number` | — |
| loop | 루프 페이징(기본 true) | `boolean` | `true` |
| showIndex | 인덱스 표시(기본 true) | `boolean` | `true` |
| swipeDuration | 스와이프 애니메이션 시간 ms(기본 300) | `number` | `300` |
| closeOnPressOverlay | 오버레이 클릭으로 닫기(기본 true) | `boolean` | `true` |
| showClose | 데스크톱에서 닫기 버튼 표시(기본 true) | `boolean` | `true` |
| minZoom | 확대 하한(기본 1) | `number` | `1` |
| maxZoom | 확대 상한(기본 3) | `number` | `3` |
| label | 접근성 이름(기본 '이미지 미리보기, i / N번째') | `string` | — |

### ImagePreview Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:modelValue | 현재 인덱스 되돌려 쓰기(닫힌 상태 `-1` 포함) | `(index: number)` |
| change | 사용자 상호작용으로 인덱스가 전환될 때 트리거(열기 / 이전 / 다음 / 스와이프 / 키보드) | `(index: number)` |
| close | 닫힐 때 트리거 | — |

### ImagePreview 메서드

`ref`로 컴포넌트가 노출하는 메서드를 호출할 수 있습니다:

| 메서드 | 설명 | 매개변수 |
| --- | --- | --- |
| open | 미리보기 열기(인덱스는 core로 정규화: loop면 모듈로 되감기, 비루프면 경계로 클램프; 기본 0) | `(index?: number)` |
| close | 미리보기 닫기(인덱스를 `-1`로 하고 `close`를 발생) | — |

### 접근성

- 루트 노드는 `role="dialog"` + `aria-modal="true"`이며, 접근성 이름은
  기본적으로 '이미지 미리보기, i / N번째'이고 `label`로 덮어쓸 수 있습니다
- 닫기와 페이징 버튼은 모두 `aria-label`을 가집니다(닫기 / 이전 / 다음)
- 키보드 접근 가능: `←` / `→`로 페이징, `Escape`로 닫기, 컴포넌트 내부에
  포커스를 둘 필요가 없습니다
- 닫힌 상태에서는 이미지를 렌더링하지 않아(`v-if`) DOM에 미디어 노드가
  남지 않습니다

<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const index = ref(-1)
const loopIndex = ref(-1)
const noloopIndex = ref(-1)
const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}
</style>
