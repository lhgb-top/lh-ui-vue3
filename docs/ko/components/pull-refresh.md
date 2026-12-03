# PullRefresh 당겨서 새로고침

당겨서 새로고침: 제스처 상태 머신 pulling → loosing → loading → success,
이동량 감쇠 환산(`dampenPull`)과 당기기 가능 판정(`canPull`)은 모두
`@lh-ui/share/core/pull-refresh` 순수 로직을 소비합니다. web 3개 플랫폼은
touch 제스처를 직접 구현하고, uniapp / wxapp은 scroll-view refresher
이벤트로 매핑하며, alipay는 페이지 수준 onPullDownRefresh를 사용합니다
(페이지 수준 사용법은 별도 등록).

## 기본 사용법

<DemoBlock title="당겨서 새로고침(손을 떼면 트리거 + 성공 알림)">
<div class="demo-row">
  <div class="pull-demo-scroll">
    <LhPullRefresh v-model="refreshing" :head-height="50" @refresh="onRefresh">
      <div v-for="item in items" :key="item" class="pull-demo-item">항목 {{ item }}</div>
    </LhPullRefresh>
  </div>
</div>
<p class="demo-note">{{ items.length }}개 · {{ times }}번 새로고침됨</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false // 가져온 뒤 false로 설정, 성공 알림 후 자동으로 복원
  }, 800)
}
</script>

<template>
  <LhPullRefresh v-model="refreshing" @refresh="onRefresh">
    <div v-for="item in items" :key="item">항목 {{ item }}</div>
  </LhPullRefresh>
</template>
```

## 커스텀 헤더

`head` 이름이 지정된 슬롯이 기본 문구 알림을 대체합니다(범위 매개변수
`{ state }`):

```vue
<LhPullRefresh v-model="refreshing">
  <template #head="{ state }">
    <span v-if="state === 'loading'">로딩 중…</span>
    <span v-else>{{ state === 'loosing' ? '놓으면 새로고침' : '당겨서 새로고침' }}</span>
  </template>
  <div>내용</div>
</LhPullRefresh>
```

## 비활성화

```vue
<LhPullRefresh :model-value="false" disabled />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| modelValue | 새로고침 중(제어형, v-model; 사용자 측이 데이터를 가져온 뒤 false로 설정) | `boolean` | `false` |
| headHeight | 헤더 높이 / 트리거 임계값 px | `number` | `50` |
| pullingText | 당기기 알림(미전달 시 언어 팩 pullRefresh.pulling 사용) | `string` | — |
| loosingText | 놓기 알림(미전달 시 언어 팩 pullRefresh.loosing 사용) | `string` | — |
| loadingText | 새로고침 중 알림(미전달 시 언어 팩 pullRefresh.loading 사용) | `string` | — |
| successText | 성공 알림(미전달 시 언어 팩 pullRefresh.success 사용) | `string` | — |
| disabled | 당겨서 새로고침 비활성화 | `boolean` | `false` |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

## Events

| 이벤트 | 설명 | 페이로드 |
| --- | --- | --- |
| update:modelValue | 새로고침 상태 변화(새로고침 트리거 / 종료 되돌려 쓰기, v-model 경로) | `value: boolean` |
| refresh | 최상단에서 임계값을 넘겨 놓았을 때: 사용자 측이 데이터를 가져온 뒤 modelValue=false로 설정 | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 페이지 내용 |
| head | 커스텀 헤더(범위 매개변수 `{ state }`) |

## 접근성

루트 요소의 `aria-busy`가 새로고침 중을 반영합니다.

## 플랫폼 간 차이

- web 3개 플랫폼: touch 제스처(가장 가까운 스크롤 가능한 조상을 자동 탐지,
  scrollTop이 0이 아닐 때는 스크롤에 양보). 데스크톱 마우스 드래그는
  지원하지 않으며, 명령형으로 트리거하려면 `modelValue=true`를 직접
  설정하세요
- uniapp / wxapp: scroll-view의 `refresher-enabled` /
  `refresher-triggered` 이벤트 매핑(제스처 직접 구현 없음)
- alipay: scroll-view refresher가 없으므로 페이지 수준
  `onPullDownRefresh` 사용(페이지 수준 사용법으로 등록)

<script setup lang="ts">
import { ref } from 'vue'
import { LhPullRefresh } from '@lh-ui/vue3'

const refreshing = ref(false)
const items = ref<number[]>([1, 2, 3])
const times = ref(0)

function onRefresh() {
  setTimeout(() => {
    times.value += 1
    items.value = [1, 2, 3].map((i) => i + times.value * 3)
    refreshing.value = false
  }, 800)
}
</script>

<style scoped>
.pull-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.pull-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
