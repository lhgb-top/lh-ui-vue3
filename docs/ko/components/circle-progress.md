# CircleProgress 원형 진행률

원형 진행률: `viewBox`가 `size`를 따라 등비율로 스케일합니다(progress 컴포넌트 circle 형태의
고정 100×100 캔버스가 아님). 반지름, 둘레, `stroke-dasharray`는 모두
`@lh-ui/share/core/circle-progress`의 순수 로직으로 환산되고
(`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`),
시각적 분기가 없습니다. 그라데이션 색상(`color` 배열), 커스텀 시작 각도(`startAngle`),
반시계 방향(`clockwise`), 획 끝 모양(`linecap`), 문구 포맷팅(`format`)을 지원합니다.

## 기본 사용법

<DemoBlock title="제어형 퍼센트">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// 순수 제어형 컴포넌트: 자체적으로 이벤트를 발생시키지 않고, 퍼센트는 외부 상태가 구동
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## 그라데이션 색상

`color`에 배열(2개 이상)을 전달하면 컴포넌트는 `defs` 내에 유일한 `linearGradient`를
렌더링합니다(id는 인스턴스 uid 기반, 다중 인스턴스에서도 충돌하지 않음).
배열의 양 끝이 그라데이션 양끝에 정렬됩니다:

<DemoBlock title="그라데이션 진행률 링">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## 반시계 방향과 시작 각도

`clockwise=false`일 때 svg에 `scaleX(-1)` 미러링을 추가합니다. `startAngle`은 12시 방향을
0도로 하고 시계 방향을 양수로 합니다(0 = 위쪽, 90 = 3시, 180 = 아래쪽, 270 = 9시):

<DemoBlock title="방향과 시작점">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## 커스텀 문구와 트랙 색상

`format`이 기본 문구를 포맷팅합니다. 기본 슬롯은 문구 전체를 덮어씁니다. `trackColor`는
트랙 획 색상을 전달합니다(미전달 시 `--lh-bg-color-disabled` 토큰 사용):

<DemoBlock title="문구와 트랙">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `완료 ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">진행률 {{ percentage }}점</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| modelValue | 진행률 퍼센트 0-100(제어형, 기본 0, 초과 시 자동 클램프) | `number` | `0` |
| size | 링 크기 px(지름) | `number` | `120` |
| strokeWidth | 획 너비 px | `number` | `6` |
| color | 진행률 색상: 단일 색상 문자열 또는 그라데이션 배열(배열 2개 이상 시 양끝이 그라데이션 양끝) | `string \| string[]` | — |
| trackColor | 트랙 색상(미전달 시 lh-circle-progress-track 토큰 사용) | `string` | — |
| clockwise | 시계 방향(기본 true) | `boolean` | `true` |
| startAngle | 시작 각도(도, 0 = 12시 방향, 시계 방향이 양수) | `number` | `0` |
| showText | 기본 퍼센트 문구 표시 | `boolean` | `true` |
| format | 문구 포맷팅(기본은 반올림한 퍼센트 + %) | `LhCircleProgressFormatter` | — |
| linecap | 획 끝 모양(기본 round) | `LhCircleProgressLinecap` | `'round'` |
| label | 접근성 이름 | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### CircleProgress Slots

| 슬롯 | 설명 | 범위 매개변수 |
| --- | --- | --- |
| default | 기본 퍼센트 문구 덮어쓰기 | `{ percentage: number }` |

### 접근성

루트 노드는 `role="progressbar"`이며 `aria-valuemin=0` / `aria-valuemax=100` /
`aria-valuenow=클램프된 퍼센트`를 가집니다. `label`이 접근성 이름으로 쓰입니다
(보이는 문구가 없을 때는 전달을 권장합니다). 문구 컨테이너는
`pointer-events: none`으로 상호작용을 방해하지 않습니다.

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
