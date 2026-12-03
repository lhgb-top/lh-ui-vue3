# Carousel 캐러셀

가로 캐러셀: 터치 드래그(위치 / 속도 이중 임계값), 자동 재생(hover 및 드래그 중 일시 정지),
루프 되감기와 경계 클램프 두 가지 모드, dots 인디케이터(bottom 문서 흐름 / overlay 겹침)와
데스크톱 화살표를 지원합니다. 페이지 순서 계산은 모두 `@lh-ui/share/core/carousel`를 소비합니다.

## 기본 사용법

<DemoBlock title="기본 사용법(자동 재생 + loop)">
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">수묵</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">단청</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">공필</div>
  </LhCarousel>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhCarousel } from '@lh-ui/vue3'
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>수묵</div>
    <div>단청</div>
    <div>공필</div>
  </LhCarousel>
</div>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel :autoplay="3000" :height="160" style="max-width: 420px;">
    <div>수묵</div>
    <div>단청</div>
    <div>공필</div>
  </LhCarousel>
</div>
</template>
```

## 비루프 + 데스크톱 화살표 + 제어

<DemoBlock title="비루프(끝에서 정지) + 화살표 + v-model">
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" :autoplay="0" show-arrow :height="140" style="max-width: 420px;">
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">페이지 1</div>
    <div style="display: flex; align-items: center; justify-content: center; height: 100%;">페이지 2</div>
  </LhCarousel>
</div>
<p class="demo-note">현재 페이지: {{ page }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>페이지 1</div>
    <div>페이지 2</div>
  </LhCarousel>
</div>
<p>현재 페이지: {{ page }}</p>
</template>
```

```vue options
<script>
import { LhCarousel } from '@lh-ui/vue3'

export default {
  components: { LhCarousel },
  data() {
    return { page: 0 }
  },
}
</script>

<template>
<div class="demo-row">
  <LhCarousel v-model="page" :loop="false" show-arrow :height="140" style="max-width: 420px;">
    <div>페이지 1</div>
    <div>페이지 2</div>
  </LhCarousel>
</div>
<p>현재 페이지: {{ page }}</p>
</template>
```

## Carousel API

### Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| v-model / modelValue | 현재 페이지 인덱스(제어형; 전달하지 않으면 비제어형으로 자동 실행) | `number` | — |
| autoplay | 자동 재생 간격 ms(0 / 미전달 = 자동 재생 안 함) | `number` | `0` |
| loop | 루프 되감기 | `boolean` | `true` |
| indicator | 인디케이터 형태 | `"dots" \| "none"` | `'dots'` |
| indicatorPosition | 인디케이터 위치 | `"bottom" \| "overlay"` | `'bottom'` |
| height | 높이 px | `number` | `200` |
| showArrow | 좌우 화살표 표시(데스크톱) | `boolean` | `false` |
| disabled | 비활성화 | `boolean` | `false` |
| ariaLabel | 접근성 이름(미전달 시 페이지 번호 음성 안내 사용) | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Events

| 속성 | 설명 | 타입 |
| --- | --- | --- |
| update:modelValue | 제어형 페이지 인덱스 되돌려 쓰기 | `(value: number)` |
| change | 페이지 전환 | `(value: number)` |

### Slots

| 속성 | 설명 |
| --- | --- |
| default | 캐러셀 페이지 내용(각 직접 자식 노드가 한 페이지) |
| item | 이름이 지정된 페이징 슬롯 `{ index }`(default와 택일) |

### 메서드(ref)

| 메서드 | 설명 |
| --- | --- |
| prev() / next() | 이전 페이지 / 다음 페이지 |
| goTo(index) | 지정한 페이지로 이동 |

### 접근성

- 루트 요소 `role="region"` + `aria-roledescription="carousel"`, 접근성 이름은 `ariaLabel`
  또는 페이지 번호 안내 문구를 사용합니다. 방향키 ←/→로 페이지를 전환합니다. 비현재 페이지는 `aria-hidden`입니다.

<script setup lang="ts">
import { ref } from 'vue'
import { LhCarousel } from '@lh-ui/vue3'

const page = ref(0)
</script>

<style scoped>
</style>
