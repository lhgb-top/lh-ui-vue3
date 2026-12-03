# Ellipsis 텍스트 생략

텍스트 생략: 여러 줄은 CSS `line-clamp`를 우선합니다(`--lh-ellipsis-rows` CSS 변수로
줄수 구동). `middle` 중간 생략은 JS 잘라내기를 사용합니다(`truncateMiddle`, 모든
플랫폼에서 동일). 펼치기 / 접기, 중간 생략, 커스텀 action 시나리오에 맞춰져 있으며
(순수 생략만 필요할 때는 Text 컴포넌트의 ellipsis를 계속 사용하세요).
잘라내기와 상태 환산은 모두 `@lh-ui/share/core/ellipsis` 순수 로직을 소비합니다.

## 기본 사용법

<DemoBlock title="한 줄 / 여러 줄 생략(CSS line-clamp)">
<div class="demo-row">
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui는 크로스 플랫폼 컴포넌트 라이브러리 패밀리, 두 혈통 아키텍처, 8개 저장소 동시 전개'
</script>

<template>
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</template>
```

## 중간 생략(middle)

`position="middle"`은 한 줄에서만 작동하며, JS 잘라내기로 처음과 끝을 보존합니다:

<DemoBlock title="중간 생략">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## 펼치기 / 접기

`expandable`이 action을 렌더링합니다. `expanded`를 전달하면 제어형(v-model)이 되며,
클릭 시 `change` / `clickAction` / `update:expanded`를 트리거합니다:

<DemoBlock title="펼치기 / 접기(비제어형 + action 문구는 언어 팩 사용)">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## API

### Ellipsis Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 텍스트 내용 | `string` | — |
| rows | 접힌 상태에서 표시할 줄 수(1 이상, 잘못된 값은 1로 취급) | `number` | `1` |
| expandable | 펼칠 수 있는지 여부(action 렌더링) | `boolean` | `false` |
| expanded | 펼친 상태(제어형; 전달하지 않으면 비제어형으로 자체 관리) | `boolean` | — |
| actionText | action 문구(미전달 시 언어 팩 ellipsis.expand/collapse 사용) | `string` | — |
| position | 생략 위치(`end` / `middle`; middle은 한 줄만) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | 접근성 이름(미전달 시 내용 앞 40문자 요약 사용) | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Ellipsis Events

| 이벤트 | 설명 | 콜백 매개변수 |
| --- | --- | --- |
| update:expanded | 펼친 상태 변화(제어형 되돌려 쓰기) | `expanded: boolean` |
| change | 펼친 상태 변화(action 클릭) | `expanded: boolean` |
| clickAction | action이 클릭됨(change와 동시) | — |

### 접근성

action은 독립적인 포커스 가능 요소입니다(`role="button"` + `tabindex="0"`,
Enter / Space로 트리거). `aria-expanded`가 펼친 상태와 동기화됩니다. 루트 노드의
`aria-label`은 `ellipsisLabel` 또는 내용 요약을 사용합니다.

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui는 크로스 플랫폼 컴포넌트 라이브러리 패밀리, 두 혈통 아키텍처, 8개 저장소 동시 전개, 문서 사이트 10개 사이트가 모두 갖춰져 있고, 안팎으로 모두 10개 저장소입니다.'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
