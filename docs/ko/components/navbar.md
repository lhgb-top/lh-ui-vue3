# Navbar 내비게이션 바

앱 수준의 상단 내비게이션 바: 중앙 제목과 좌우 작업 영역(텍스트 /
아이콘 동시 표시 가능). `fixed`로 상단 고정, 플레이스홀더로 콘텐츠
무너짐을 방지합니다. 좌우 렌더링 여부, 클래스 이름, 접근성 라벨은 모두
`@lh-ui/share/core/navbar`의 순수 함수에서 옵니다. 왼쪽 버튼의 스크린
리더 라벨은 locales의 "뒤로"를 사용합니다.

`Menu`와의 경계: `Menu`는 페이지 내 내비게이션 메뉴(다단계 / 세로)이고,
`Navbar`는 모바일 앱식 상단 바(뒤로 + 제목 + 작업)입니다.

## 기본 사용법

`title`이 중앙 제목입니다(양쪽이 `flex: 1`으로 중앙 정렬, 긴 텍스트는
말줄임). `leftText` / `rightText`가 좌우 버튼을 제어하고 클릭 시 각각
`left-click` / `right-click`을 emit합니다:

<DemoBlock title="기본 사용법">
  <LhNavbar title="주문 상세" left-text="뒤로" right-text="더보기" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 기본 사용법 -->
  <LhNavbar title="주문 상세" left-text="뒤로" right-text="더보기" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 기본 사용법 -->
  <LhNavbar title="주문 상세" left-text="뒤로" right-text="더보기" />
</template>
```

## 아이콘 버튼

`leftIcon` / `rightIcon`에 `lh-icon` 이름을 전달합니다(텍스트와 동시
표시 가능, 버튼 간격은 스타일시트의 `--lh-spacing-xs`). 텍스트가 없으면
왼쪽 버튼의 스크린 리더 라벨은 locales의 "뒤로"로 대체됩니다:

<DemoBlock title="아이콘 버튼">
  <LhNavbar title="메시지" left-icon="arrow-left" right-icon="more" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 아이콘 버튼 -->
  <LhNavbar title="메시지" left-icon="arrow-left" right-icon="more" />
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 아이콘 버튼 -->
  <LhNavbar title="메시지" left-icon="arrow-left" right-icon="more" />
</template>
```

## 구분선 없음과 슬롯

`bordered`는 기본값 `true`(디자인 토큰의 하단 구분선)이며 `false`로
제거할 수 있습니다. `title` / `left` / `right` 슬롯이 props를
덮어씁니다:

<DemoBlock title="구분선 없음과 슬롯">
  <LhNavbar :bordered="false">
    <template #left>
      <span style="color: var(--lh-primary-color, #2B4C7C)">커스텀 왼쪽</span>
    </template>
    <template #title>커스텀 제목</template>
  </LhNavbar>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 구분선 없음과 슬롯 -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>커스텀 왼쪽</span>
    </template>
    <template #title>커스텀 제목</template>
  </LhNavbar>
</template>
```

```vue options
<script>
import { LhNavbar } from '@lh-ui/vue3'

export default {
  components: { LhNavbar },
}
</script>

<template>
  <!-- 구분선 없음과 슬롯 -->
  <LhNavbar :bordered="false">
    <template #left>
      <span>커스텀 왼쪽</span>
    </template>
    <template #title>커스텀 제목</template>
  </LhNavbar>
</template>
```

## 상단 고정

`fixed`로 뷰포트 상단에 고정합니다(z-index 1000, 오버레이 스택보다
아래). `placeholder`는 기본적으로 `fixed`를 따라 동일 높이의
플레이스홀더를 렌더링해 콘텐츠 무너짐을 막습니다:

```vue
<LhNavbar title="고정 내비" fixed />
<!-- 명시적 선언과 동등: fixed + placeholder -->
<LhNavbar title="고정 내비" fixed :placeholder="true" />
```

## API

### Navbar Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| title | 중앙 제목 | `string` | — |
| leftText | 왼쪽 버튼 텍스트(leftIcon과 동시 표시 가능) | `string` | — |
| leftIcon | 왼쪽 아이콘 이름 | `string` | — |
| rightText | 오른쪽 버튼 텍스트(rightIcon과 동시 표시 가능) | `string` | — |
| rightIcon | 오른쪽 아이콘 이름 | `string` | — |
| bordered | 하단 구분선 | `boolean` | `true` |
| fixed | 상단 고정 | `boolean` | `false` |
| placeholder | fixed 시 무너짐 방지(기본값은 fixed를 따름) | `boolean` | — |
| label | 접근성 이름(기본 "lh-navbar") | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Navbar Events

| 이벤트명 | 설명 | 콜백 |
| --- | --- | --- |
| left-click | 왼쪽 버튼 클릭(뒤로 semantics) | `(event: MouseEvent)` |
| right-click | 오른쪽 버튼 클릭(작업 semantics) | `(event: MouseEvent)` |

### Navbar Slots

| 슬롯명 | 설명 |
| --- | --- |
| title | 중앙 제목(title prop을 덮어씀) |
| left | 왼쪽 버튼 콘텐츠(존재하면 왼쪽 영역 렌더링, leftText/leftIcon을 덮어씀) |
| right | 오른쪽 버튼 콘텐츠(존재하면 오른쪽 영역 렌더링, rightText/rightIcon을 덮어씀) |

### 접근성

- 루트는 시맨틱 `<nav>`이며 `aria-label`은 고정 라벨이 기본, `label`로 덮어쓸 수 있습니다
- 좌우 버튼은 실제 `<button>`이고 왼쪽 읽기 라벨은 `leftText` 또는 locales의 "뒤로"입니다
- 높이는 네이티브 navbar 토큰(44px)에 맞추며 `focus-visible` 아웃라인을 제공합니다

<script setup lang="ts">
import { LhNavbar } from '@lh-ui/vue3'
</script>
