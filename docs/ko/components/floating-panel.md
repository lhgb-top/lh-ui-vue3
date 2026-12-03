# FloatingPanel 플로팅 패널

fixed 하단 플로팅 패널: 앵커(`anchors`)는 숫자 px과 `'퍼센트'` 문자열을
모두 지원합니다(뷰포트 높이 기준으로 환산). 헤더 / 콘텐츠 영역
(`contentDraggable`) 드래그가 손가락을 따라 움직이고
(`computeDragHeight` + `--dragging`로 전환 효과 끄기), 손을 떼면 가장 가까운
앵커로 스냅합니다(`resolveSnapIndex`). 단계 인덱스는 제어형 `modelValue`를
지원하며, 비제어형일 때는 내부 상태로 동작합니다.

## 기본 사용법

기본 앵커 `[60, '40%']`(40%는 뷰포트 높이 기준으로 환산)이며, 드래그 핸들은
최저 단계와 최고 단계 사이에서 스냅합니다:

<DemoBlock title="기본 플로팅 패널">
<LhFloatingPanel>
  <div class="panel-body">패널 내용: 위로 드래그하면 뷰포트 높이의 40%까지 펼칩니다</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// 비제어형: 단계는 컴포넌트 내부에서 관리, change 콜백으로 단계 인덱스를 받음
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>패널 내용</div>
  </LhFloatingPanel>
</template>
```

## 제어형 단계(v-model)

`modelValue`를 전달하면 제어형이 됩니다: 드래그 후 손을 떼면
`update:modelValue` / `change`만 발생하고, 단계는 사용자 측이 제어합니다.
사용자 측이 갱신하지 않으면 패널은 현재 단계로 되돌아갑니다:

<DemoBlock title="제어형 단계">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">현재 2번째 단계(뷰포트 높이의 40%)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## 커스텀 앵커

숫자와 퍼센트를 혼용할 수 있으며, 내부에서 자동 환산 + 오름차순 + 중복 제거를
수행합니다:

<DemoBlock title="커스텀 앵커">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">3단계 앵커: 80px / 30% / 70% 뷰포트 높이</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## 헤더 슬롯과 설정 항목

`header` 슬롯이 기본 핸들을 덮어씁니다(드래그 제스처는 여전히 헤더에서 작동).
`contentDraggable=false`일 때는 헤더만 드래그할 수 있고 콘텐츠 영역은 정상적으로
스크롤됩니다. `safeAreaInsetBottom=false`로 하단 안전 영역 여백을 제거할 수 있고,
`disabled`로 드래그를 비활성화합니다:

<DemoBlock title="커스텀 헤더">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">드래그하여 펼치기</div>
  </template>
  <div class="panel-body">헤더만 드래그 가능(content-draggable=false)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">드래그하여 펼치기</div>
  </template>
  <div>내용</div>
</LhFloatingPanel>
```

## API

### FloatingPanel Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| anchors | 스냅 높이 배열(숫자 px 또는 '퍼센트' 문자열, 자동 환산 / 오름차순 / 중복 제거) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | 현재 스냅 단계 인덱스(제어형; 전달하지 않으면 내부 상태 사용) | `number` | — |
| contentDraggable | 콘텐츠 영역 드래그 가능(false일 때 헤더만 드래그) | `boolean` | `true` |
| safeAreaInsetBottom | 하단 안전 영역 여백(`--safe-area` 수식어 추가) | `boolean` | `true` |
| disabled | 드래그 비활성화 | `boolean` | `false` |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### FloatingPanel Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:modelValue | 스냅 단계 변화(v-model 연동) | `(index: number)` |
| change | 손을 떼어 스냅한 후 단계 변화 | `(anchorIndex: number)` |
| heightChange | 패널 높이 변화(드래그 추적 + 스냅 두 가지 경로) | `(height: number)` |

### FloatingPanel Slots

| 슬롯 | 설명 | 범위 매개변수 |
| --- | --- | --- |
| header | 드래그 핸들 영역(기본적으로 `__handle` 표시 막대 렌더링, 드래그 제스처는 항상 헤더에 바인딩) | — |
| default | 패널 내용 | — |

### 접근성

루트 노드의 `aria-label`은 `getFloatingPanelAria`가 생성합니다(커스텀 값을
우선, 그렇지 않으면 '플로팅 패널, i / N번째 단계'). `disabled`일 때
`--disabled` 수식어를 추가해 포인터 이벤트를 차단합니다.

<script setup lang="ts">
import { LhFloatingPanel } from '@lh-ui/vue3'
</script>

<style scoped>
.panel-body {
  padding: 12px 16px;
  color: var(--lh-text-primary, #1D2129);
}
.custom-handle {
  padding: 8px 16px;
  font-size: 13px;
  color: var(--lh-text-secondary, #4E5969);
}
</style>
