# NoticeBar 공지 표시줄

마퀴 공지 표시줄: 스크롤 지오메트리(줄 분할, 오버플로우 판정, 속도→시간
환산, 끊김 없는 루프 복제)는 모두 `@lh-ui/share/core/notice-bar`의
순수 함수가 담당합니다. web 렌더링 계층은 CSS animation(`@keyframes`로
-50% 평행 이동하는 끊김 없는 루프)을 우선하고, CSS animation을 쓸 수
없는 환경에서는 자동으로 rAF 구동으로 전환합니다.

## 기본 사용법

`text`에 공지 문구를 지정합니다(내용이 컨테이너를 넘칠 때만 스크롤하고,
그렇지 않으면 왼쪽에 정지). `mode="none"`은 강제 정지:

<DemoBlock title="기본 사용법">
  <LhNoticeBar text="설날 연휴(1월 28일 - 2월 4일) 동안 고객 지원은 9:00-18:00에 근무하며, 배송은 연휴 후 첫 영업일부터 순차 진행됩니다." />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 기본 사용법 -->
  <LhNoticeBar text="설날 연휴 동안 고객 지원은 9:00-18:00에 근무하며 배송은 연휴 후 진행됩니다." />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 기본 사용법 -->
  <LhNoticeBar text="설날 연휴 동안 고객 지원은 9:00-18:00에 근무하며 배송은 연휴 후 진행됩니다." />
</template>
```

## 여러 줄과 속도

문구를 `\n`으로 구분하면 여러 줄을 순서대로 재생합니다. 루프가 끝날
때마다 `replay`를 emit하고 다음 줄로 넘어갑니다(빈 줄은 자동 필터).
`speed`는 스크롤 속도(px/s, 기본 60), `delay`는 첫 재생 지연(ms,
기본 1000)입니다:

<DemoBlock title="여러 줄과 속도">
  <LhNoticeBar
    text="첫째: 멤버데이 전품목 20% 할인\n둘째: 첫 주문 30 할인\n셋째: 앱 주문 시 추가 포인트"
    :speed="80"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 여러 줄과 속도 -->
  <LhNoticeBar
    text="첫째: 멤버데이 전품목 20% 할인\n둘째: 첫 주문 30 할인\n셋째: 앱 주문 시 추가 포인트"
    :speed="80"
  />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 여러 줄과 속도 -->
  <LhNoticeBar
    text="첫째: 멤버데이 전품목 20% 할인\n둘째: 첫 주문 30 할인\n셋째: 앱 주문 시 추가 포인트"
    :speed="80"
  />
</template>
```

## 아이콘과 닫기

`leftIcon`에 `lh-icon` 이름을 전달합니다(공지 아이콘).
`closeable`은 오른쪽에 닫기 버튼을 렌더링하고 클릭 시 `close`를
emit하며 표시줄을 제거합니다(문구가 바뀌면 다시 표시):

<DemoBlock title="아이콘과 닫기">
  <LhNoticeBar text="이 사이트는 ICP 등록을 완료했습니다. 자세한 내용은 하단을 참고하세요." left-icon="notification" closeable />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>

<template>
  <!-- 아이콘과 닫기 -->
  <LhNoticeBar text="이 사이트는 ICP 등록을 완료했습니다. 자세한 내용은 하단을 참고하세요." left-icon="notification" closeable />
</template>
```

```vue options
<script>
import { LhNoticeBar } from '@lh-ui/vue3'

export default {
  components: { LhNoticeBar },
}
</script>

<template>
  <!-- 아이콘과 닫기 -->
  <LhNoticeBar text="이 사이트는 ICP 등록을 완료했습니다. 자세한 내용은 하단을 참고하세요." left-icon="notification" closeable />
</template>
```

## API

### NoticeBar Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| text | 공지 문구(`\n`으로 여러 줄을 순서대로 재생) | `string` | — |
| mode | 재생 모드(`roll` 마퀴 / `none` 정지) | `'roll' \| 'none'` | `'roll'` |
| speed | 스크롤 속도(px/s) | `number` | `60` |
| delay | 첫 재생 지연(ms) | `number` | `1000` |
| closeable | 오른쪽 닫기 버튼 | `boolean` | `false` |
| leftIcon | 왼쪽 공지 아이콘 이름 | `string` | — |
| label | 접근성 이름(기본 "lh-notice-bar") | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### NoticeBar Events

| 이벤트명 | 설명 | 콜백 |
| --- | --- | --- |
| close | 닫기 버튼 클릭(표시줄이 스스로 숨김) | — |
| replay | 스크롤 루프가 끝날 때마다 발생. 여러 줄에서는 다음 줄로 전환 | — |

### 접근성

- 루트의 `aria-label`은 고정 라벨이 기본이고 `label`로 덮어쓸 수 있습니다. 공지 문구 자체가 스크린 리더의 읽기 내용입니다
- 닫기 버튼은 실제 `<button>`이며 `aria-label`은 locales의 "닫기"입니다
- 내용이 넘치지 않으면 스크롤하지 않고 무의미한 애니메이션을 피합니다

<script setup lang="ts">
import { LhNoticeBar } from '@lh-ui/vue3'
</script>
