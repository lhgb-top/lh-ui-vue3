# Chart 차트

`LhChart`는 서드파티 의존성이 없는 자체 개발 통계 차트 컴포넌트입니다: 선형, 막대, 영역, 파이,
도넛 다섯 가지 타입을 지원하며, 하위 계층은 프레임워크와 무관한 순수 SVG 렌더링 엔진
(`@lh-ui/share/core/chart`)입니다. 시리즈 색상은 `--lh-chart-*` CSS 변수를 따라 라이트 / 다크
테마, `ConfigProvider` 컴포넌트 수준 덮어쓰기와 자연스럽게 통일됩니다. 번들 크기는 ECharts
필요 기능 로드 방식의 약 6% 수준입니다.

## 기본 사용법(선형 차트)

<DemoBlock title="선형 차트 type=line: 카테고리 라벨 + 다중 시리즈">
  <LhChart
    type="line"
    :data="{
      labels: ['1월', '2월', '3월', '4월', '5월', '6월'],
      series: [
        { name: '매출', data: [30, 60, 45, 80, 65, 95] },
        { name: '비용', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['1월', '2월', '3월', '4월', '5월', '6월'],
      series: [
        { name: '매출', data: [30, 60, 45, 80, 65, 95] },
        { name: '비용', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="line"
    :data="{
      labels: ['1월', '2월', '3월', '4월', '5월', '6월'],
      series: [
        { name: '매출', data: [30, 60, 45, 80, 65, 95] },
        { name: '비용', data: [20, 40, 35, 50, 45, 60] },
      ],
    }"
  />
</template>
```

## 막대 차트와 누적

<DemoBlock title="막대 차트 type=bar: stack으로 누적, round로 둥근 모서리 활성화">
  <LhChart
    type="bar"
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '화동', data: [120, 150, 140, 180] },
        { name: '화베이', data: [80, 95, 110, 130] },
      ],
    }"
  />
  <LhChart
    type="bar"
    stack
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '화동', data: [120, 150, 140, 180] },
        { name: '화베이', data: [80, 95, 110, 130] },
      ],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '화동', data: [120, 150, 140, 180] },
        { name: '화베이', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="bar"
    stack
    round
    :data="{
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      series: [
        { name: '화동', data: [120, 150, 140, 180] },
        { name: '화베이', data: [80, 95, 110, 130] },
      ],
    }"
  />
</template>
```

## 영역 차트와 부드러운 곡선

<DemoBlock title="영역 차트 type=area + smooth: 단조 삼차 베지어, 과승(overshoot) 방지">
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['월요일', '화요일', '수요일', '목요일', '금요일'],
      series: [{ name: '활성 사용자', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['월요일', '화요일', '수요일', '목요일', '금요일'],
      series: [{ name: '활성 사용자', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="area"
    smooth
    :data="{
      labels: ['월요일', '화요일', '수요일', '목요일', '금요일'],
      series: [{ name: '활성 사용자', data: [820, 932, 901, 1034, 1290] }],
    }"
  />
</template>
```

## 파이 차트와 도넛 차트

<DemoBlock title="파이 / 도넛 차트 type=pie / donut: 첫 번째 시리즈 사용, 범례 클릭으로 섹터 숨기기 가능">
  <LhChart
    type="donut"
    :data="{
      labels: ['직접 방문', '검색 엔진', '외부 링크', '기타'],
      series: [{ name: '방문 출처', data: [335, 310, 234, 135] }],
    }"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhChart } from '@lh-ui/vue3'
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['직접 방문', '검색 엔진', '외부 링크', '기타'],
      series: [{ name: '방문 출처', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhChart
    type="donut"
    :data="{
      labels: ['직접 방문', '검색 엔진', '외부 링크', '기타'],
      series: [{ name: '방문 출처', data: [335, 310, 234, 135] }],
    }"
  />
</template>
```

## 빈 상태와 로딩

<DemoBlock title="loading 로딩 오버레이; 데이터가 비면 빈 상태 자리표시자 렌더링">
  <LhChart
    :loading="true"
    :data="{
      labels: ['1월', '2월'],
      series: [{ name: '매출', data: [30, 60] }],
    }"
  />
  <LhChart :data="{ labels: [], series: [] }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhChart } from '@lh-ui/vue3'

const loading = ref(true)
const data = ref({ labels: [], series: [] })
</script>

<template>
  <LhChart loading :data="data" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { loading: true, data: { labels: [], series: [] } }
  },
}
</script>

<template>
  <LhChart :loading="loading" :data="data" />
</template>
```

## API

### Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| type | 차트 타입 | `'line' \| 'bar' \| 'area' \| 'pie' \| 'donut'` | `'line'` |
| data | 차트 데이터(카테고리 라벨 + 시리즈; pie / donut은 첫 번째 시리즈 사용) | `LhChartData` | — |
| height | 캔버스 높이 px | `number` | `320` |
| smooth | 선형 / 영역 부드럽게(단조 베지어, 과승 방지) | `boolean` | `false` |
| stack | 누적(bar / area만; 음수는 0으로 계산) | `boolean` | `false` |
| round | 막대 둥근 모서리(bar만) | `boolean` | `false` |
| legend | 범례(클릭으로 시리즈 표시 / 숨기기 가능) | `boolean` | `true` |
| tooltip | 호버 툴팁(카테고리 흡착) | `boolean` | `true` |
| grid | 그리드선과 축 라벨 | `boolean` | `true` |
| animated | 등장 애니메이션(첫 렌더링만) | `boolean` | `true` |
| precision | 숫자 소수점 자리수 상한 | `number` | `2` |
| innerRadius | 파이 내부 반지름 비율(donut 기본 0.6) | `number` | `0` |
| loading | 로딩 오버레이 | `boolean` | `false` |
| ariaLabel | 접근성 이름(기본값은 데이터로 대체) | `string` | — |
| themeVars | 컴포넌트 수준 테마 변수(키에 자동으로 `--lh-` 접두어 추가) | `Record<string, string>` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| legend-change | 범례 클릭으로 시리즈 표시 / 숨김을 전환할 때 트리거 | `(legend: { name: string; hidden: boolean }[])` |

### data 데이터 구조

```ts
interface LhChartData {
  /** 카테고리 라벨; 누락 시 인덱스로 대체 */
  labels?: string[]
  /** 데이터 시리즈; pie / donut은 첫 번째 시리즈 사용 */
  series: { name: string; data: number[]; color?: string }[]
}
```

### 접근성

- 루트 노드 `role="img"` + `aria-label`(`ariaLabel` 누락 시 차트 타입 + 시리즈 이름으로 대체)
- 시각적으로 숨겨진 원본 데이터 테이블(`.lh-chart__sr-table`)을 내장해 스크린 리더가 모든 값을 직접 읽을 수 있습니다
- 범례 항목은 네이티브 `button` + `aria-pressed`이며 키보드로 조작할 수 있습니다
- 시스템 '움직임 줄이기'를 켜면 등장 애니메이션을 자동으로 건너뜁니다(`prefers-reduced-motion`)

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->
<!-- lh-types:end -->
