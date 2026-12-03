# List 리스트

스크롤 목록 바닥 닿기 로딩: 바닥 닿음 판정과 상태 머신(idle → loading →
finished / error)은 모두 `@lh-ui/share/core/list`를 소비합니다. 스크롤
컨테이너를 자동으로 탐지하고(가장 가까운 스크롤 가능한 조상, 없으면
window), rAF 쓰로틀링으로 매 프레임 검사합니다. loading 표시는 spinner
컴포넌트를 재사용합니다.

## 기본 사용법

<DemoBlock title="기본 사용법(바닥 닿기 로딩 + 더 이상 없음)">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
      <div v-for="item in items" :key="item" class="list-demo-item">주문 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">{{ items.length }}개 로드됨, 바닥에 닿으면 load 트리거(페이지당 8개, 총 20개)</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) {
      items.value.push(items.value.length + 1)
    }
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">주문 {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { items: [], loading: false, finished: false, error: false }
  },
  methods: {
    onLoad() {
      this.loading = true
      setTimeout(() => {
        for (let i = 0; i < 8; i += 1) this.items.push(this.items.length + 1)
        this.loading = false
        if (this.items.length >= 20) this.finished = true
      }, 600)
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList v-model:error="error" :loading="loading" :finished="finished" @load="onLoad">
    <div v-for="item in items" :key="item" class="list-demo-item">주문 {{ item }}</div>
  </LhList>
</div>
</template>
```

## 오류와 빈 상태

<DemoBlock title="로딩 실패(클릭하여 재시도)와 빈 상태 문구">
<div class="demo-row">
  <div class="list-demo-scroll">
    <LhList :error="failError" :finished="failFinished" empty-text="주문이 없습니다" @update:error="failError = $event" @load="onFailLoad">
      <div v-for="item in failItems" :key="item" class="list-demo-item">주문 {{ item }}</div>
    </LhList>
  </div>
</div>
<p class="demo-note">첫 번째 바닥 닿음에서 실패를 시뮬레이션합니다('클릭하여 재시도'로 복구). 데이터가 비면 emptyText를 표시합니다</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)
const attempts = ref(0)

function onFailLoad() {
  attempts.value += 1
  if (attempts.value === 1) {
    failError.value = true
    return
  }
  failFinished.value = true
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="주문이 없습니다" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">주문 {{ item }}</div>
  </LhList>
</div>
</template>
```

```vue options
<script>
import { LhList } from '@lh-ui/vue3'

export default {
  components: { LhList },
  data() {
    return { failItems: [], failError: false, failFinished: false, attempts: 0 }
  },
  methods: {
    onFailLoad() {
      this.attempts += 1
      if (this.attempts === 1) {
        this.failError = true
        return
      }
      this.failFinished = true
    },
  },
}
</script>

<template>
<div class="list-demo-scroll">
  <LhList :error="failError" :finished="failFinished" empty-text="주문이 없습니다" @update:error="failError = $event" @load="onFailLoad">
    <div v-for="item in failItems" :key="item" class="list-demo-item">주문 {{ item }}</div>
  </LhList>
</div>
</template>
```

## List API

### Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| loading | 로딩 중(데이터를 가져오기 전 true, 완료 후 false) | `boolean` | `false` |
| finished | 더 이상 없음(하단에 언어 팩 문구 또는 finished 슬롯 렌더링) | `boolean` | `false` |
| error | 로딩 실패(하단에 재시도 진입점 렌더링) | `boolean` | `false` |
| offset | 바닥 닿음 미리 감지 여유 px | `number` | `100` |
| immediateCheck | 마운트 후 즉시 바닥 닿음 검사 한 번 실행 | `boolean` | `true` |
| emptyText | 빈 상태 문구(finished이고 내용이 없을 때 렌더링) | `string` | — |
| ariaLabel | 접근성 이름 | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Events

| 속성 | 설명 | 타입 |
| --- | --- | --- |
| load | 바닥 닿음(사용자 측이 데이터를 가져온 뒤 loading / finished를 변경) | `[]` |
| update:error | 재시도 클릭 되돌려 쓰기(error 제어형 초기화) | `(value: boolean)` |

### Slots

| 속성 | 설명 |
| --- | --- |
| default | 목록 내용 |
| loading | 로딩 중 표시(기본 spinner) |
| finished | '더 이상 없음' 문구(기본은 언어 팩 `list.finished` 사용) |
| error | 오류 영역(기본 '로딩 실패, 클릭하여 재시도' 재시도 진입점) |
| empty | 빈 상태(기본적으로 emptyText 렌더링) |

### 접근성

- 루트 요소의 `aria-busy`가 로딩 중을 반영합니다. 접근성 이름은 `ariaLabel`을 사용합니다

<script setup lang="ts">
import { ref } from 'vue'
import { LhList } from '@lh-ui/vue3'

const items = ref<number[]>([])
const loading = ref(false)
const finished = ref(false)
const error = ref(false)

function onLoad() {
  loading.value = true
  setTimeout(() => {
    for (let i = 0; i < 8; i += 1) items.value.push(items.value.length + 1)
    loading.value = false
    if (items.value.length >= 20) finished.value = true
  }, 600)
}

const failItems = ref<number[]>([])
const failError = ref(false)
const failFinished = ref(false)

function onFailLoad() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
    if (!failError.value && !failFinished.value) {
      // 첫 번째는 실패를 시뮬레이션, 재시도 후 빈 데이터로 마무리
      failError.value = true
    } else if (!failFinished.value) {
      failError.value = false
      failFinished.value = true
    }
  }, 500)
}
</script>

<style scoped>
.list-demo-scroll {
  max-height: 240px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  padding: 0 12px;
}

.list-demo-item {
  padding: 10px 0;
  border-bottom: 1px dashed var(--lh-border-color, #E5E0D5);
}
</style>
