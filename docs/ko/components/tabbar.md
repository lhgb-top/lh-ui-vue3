# Tabbar 탭 바

앱 수준의 하단 내비게이션: 활성 항목 인덱스(제어형 `modelValue`,
미지정 시 내부 상태로 대체), 아이콘 / 활성 아이콘, 배지(숫자 오버플로우
`99+` / 점). 라우팅은 의도적으로 통합하지 않습니다(select +
`update:modelValue`만 emit하고 내비게이션은 사용자가 연결합니다).

활성 상태 환산(범위 외 클램프), 배지 포맷, 클래스 이름과 접근성 라벨은
모두 `@lh-ui/share/core/tabbar`의 순수 함수에서 옵니다.

## 기본 사용법

`items`에 탭 항목을 지정합니다(`text` 필수, `icon` / `activeIcon`은
선택). 데모는 인라인 표시를 위해 `:fixed="false"`를 사용했고, 실제 앱에서는
`fixed`가 뷰포트 하단에 고정합니다:

<DemoBlock title="기본 사용법">
  <LhTabbar :fixed="false" :items="baseItems" v-model="baseActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: '홈', icon: 'home' },
  { text: '탐색', icon: 'search' },
  { text: '내정보', icon: 'user' },
]
</script>

<template>
  <!-- 기본 사용법 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: '홈', icon: 'home' },
        { text: '탐색', icon: 'search' },
        { text: '내정보', icon: 'user' },
      ],
    }
  },
}
</script>

<template>
  <!-- 기본 사용법 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

전환 시 `update:modelValue`(새 인덱스)와 `select`(활성 항목 인덱스,
5개 플랫폼 계약과 일치)를 emit합니다. `v-model`을 바인딩하면 제어형이 되고,
바인딩하지 않으면 내부 상태를 사용합니다:

```vue
<LhTabbar :items="items" @select="(index) => router.push(items[index].path)" />
```

## 배지와 비활성화

`badge`는 숫자(`>99`면 `99+`) 또는 `true`(점)이고, `dot`은 점 힌트로
`badge`와 함께 쓰면 `badge`가 우선합니다. `disabled`는 항목을
회색 처리하고 클릭을 막습니다:

<DemoBlock title="배지와 비활성화">
  <LhTabbar :fixed="false" :items="badgeItems" v-model="badgeActive" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const active = ref(0)
const items = [
  { text: '메시지', icon: 'message', badge: 5 },
  { text: '할 일', icon: 'task', badge: 120 },
  { text: '소식', icon: 'star', dot: true },
  { text: '내정보', icon: 'user', disabled: true },
]
</script>

<template>
  <!-- 배지와 비활성화 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

```vue options
<script>
import { LhTabbar } from '@lh-ui/vue3'

export default {
  components: { LhTabbar },
  data() {
    return {
      active: 0,
      items: [
        { text: '메시지', icon: 'message', badge: 5 },
        { text: '할 일', icon: 'task', badge: 120 },
        { text: '소식', icon: 'star', dot: true },
        { text: '내정보', icon: 'user', disabled: true },
      ],
    }
  },
}
</script>

<template>
  <!-- 배지와 비활성화 -->
  <LhTabbar v-model="active" :items="items" :fixed="false" />
</template>
```

## 하단 고정과 안전 영역

`fixed`(기본값 `true`)가 뷰포트 하단에 고정합니다(z-index 1050,
navbar보다 위, 오버레이 스택보다 아래). `placeholder`(기본값 `true`)는
동일 높이의 플레이스홀더를 렌더링해 콘텐츠 무너짐을 막고,
`safeAreaInsetBottom`(기본값 `true`)은 노치 화면에서 하단 안전 영역을
확보합니다:

```vue
<LhTabbar :items="items" v-model="active" />
<!-- 기본값과 동등: fixed + placeholder + safe-area-inset-bottom 모두 켜짐 -->
```

## API

### Tabbar Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| modelValue | 활성 항목 인덱스(제어형, 미지정 시 내부 상태) | `number` | — |
| items | 탭 항목 목록 | `LhTabbarItem[]` | `() => []` |
| fixed | 하단 고정 | `boolean` | `true` |
| placeholder | fixed 시 무너짐 방지 | `boolean` | `true` |
| safeAreaInsetBottom | 하단 안전 영역 여백 | `boolean` | `true` |
| label | 접근성 이름(기본 "lh-tabbar") | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Tabbar Items

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| text | 탭 라벨 | `string` | — |
| icon | 아이콘 이름 | `string` | — |
| activeIcon | 활성 상태 아이콘 이름(미지정 시 icon으로 대체) | `string` | — |
| dot | 점 힌트(badge와 배타적: badge가 우선) | `boolean` | `false` |
| badge | 숫자 배지(>99면 99+, true는 점) | `number \| true` | — |
| disabled | 항목 비활성화 | `boolean` | `false` |

### Tabbar Events

| 이벤트명 | 설명 | 콜백 |
| --- | --- | --- |
| update:modelValue | 활성 인덱스 변화 | `(index: number)` |
| select | 비활성화되지 않은 항목 클릭 시 발생 | `(index: number)` |

### 접근성

- 각 항목은 실제 `<button>`이며 `aria-label`은 기본으로 "{text}, {n}번째 항목", 활성 항목에는 "현재"가 붙습니다
- 활성 항목은 `aria-current="true"`를 가지고 비활성화 항목은 `disabled` 속성으로 클릭을 차단합니다
- 범위를 벗어난 `modelValue`는 유효한 인덱스로 클램프됩니다(core의 clampTabbarIndex)

<script setup lang="ts">
import { ref } from 'vue'
import { LhTabbar } from '@lh-ui/vue3'

const baseActive = ref(0)
const baseItems = [
  { text: '홈', icon: 'home' },
  { text: '탐색', icon: 'search' },
  { text: '내정보', icon: 'user' },
]
const badgeActive = ref(0)
const badgeItems = [
  { text: '메시지', icon: 'message', badge: 5 },
  { text: '할 일', icon: 'task', badge: 120 },
  { text: '소식', icon: 'star', dot: true },
  { text: '내정보', icon: 'user', disabled: true },
]
</script>
