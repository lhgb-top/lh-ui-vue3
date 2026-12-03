# Search 검색

검색 상자: input의 검색 시맨틱 셸(모양 + 검색 키 + 취소). 디바운스 트리거
(창 내 여러 번 입력을 한 번의 `update:modelValue`로 병합), 검색 키 판정
(Enter / 미니프로그램 confirm-type), 클래스명과 지우기 표시 여부는 모두
`@lh-ui/share/core/search` 순수 로직을 소비하며, 지우기 버튼은 input의
`__clear` 시각 기준을 재사용합니다.

## 기본 사용법

<DemoBlock title="기본 사용법(디바운스 되돌려 쓰기 + Enter 제출)">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value" placeholder="키워드를 입력하세요" :aria-label="'상품 검색'" @search="onSearch" @clear="onClear">
    </LhSearch>
  </div>
  <p class="demo-note">현재 값: {{ value }}, {{ times }}번 제출됨({{ last || '아직 제출하지 않음' }})</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const times = ref(0)
const last = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `'${v}'가 제출됨`
}
function onClear() {
  last.value = '지워짐'
}
</script>

<template>
  <LhSearch v-model="value" placeholder="키워드를 입력하세요" @search="onSearch" @clear="onClear" />
</template>
```

## 모양과 취소 버튼

`shape="square"`는 각진 모서리를 사용합니다. `cancelText`에 비어 있지 않은
문자열을 전달해야 취소 버튼을 렌더링합니다(클릭 시 `cancel` 이벤트를
트리거하며, 비즈니스 측에서 포커스를 잃게 해 키보드를 닫는 용도로 자주
사용합니다).

<DemoBlock title="각진 모서리 + 취소 버튼">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value2" shape="square" cancel-text="취소" @cancel="onCancel">
    </LhSearch>
  </div>
  <p class="demo-note">{{ cancelTip }}</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value2 = ref('립스틱')
const cancelTip = ref('')
function onCancel() {
  cancelTip.value = '취소가 클릭됨'
}
</script>
```

## 비활성화와 읽기 전용

비활성화하면 포커스와 상호작용이 불가능합니다. 읽기 전용은 포커스할 수
있지만 입력할 수 없으며(지우기 버튼은 두 형태 모두 표시되지 않습니다).

```vue
<LhSearch model-value="고정 단어" disabled />
<LhSearch model-value="읽기 전용 단어" readonly />
```

## Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| modelValue | 검색어(제어형, v-model) | `string` | `''` |
| placeholder | 자리표시자 문구 | `string` | `''` |
| shape | 모양 | `"round" \| "square"` | `'round'` |
| clearable | 값이 있을 때 지우기 버튼 표시 | `boolean` | `true` |
| disabled | 비활성화 | `boolean` | `false` |
| readonly | 읽기 전용(포커스 가능, 입력 불가) | `boolean` | `false` |
| maxLength | 최대 입력 길이 | `number` | — |
| cancelText | 취소 버튼 문구(미전달 / 빈 문자열 = 렌더링하지 않음) | `string` | — |
| ariaLabel | 접근성 이름(미전달 시 placeholder / 값으로 대체) | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

## Events

| 이벤트 | 설명 | 페이로드 |
| --- | --- | --- |
| update:modelValue | 검색어 변화(디바운스 병합 후 콜백; v-model 되돌려 쓰기 경로) | `value: string` |
| search | 검색 제출(Enter 키 / 미니프로그램 검색 키) | `value: string` |
| cancel | 취소 버튼 클릭 | — |
| clear | 지우기 버튼 클릭(지운 후 빈 문자열로 되돌려 씀) | — |
| focus | 포커스 | — |
| blur | 포커스 아웃(포커스를 잃기 전 대기 중인 디바운스 값을 flush) | — |

## Slots

| 슬롯 | 설명 |
| --- | --- |
| prefix | 접두부(기본 검색 아이콘 ⌕) |

## 접근성

루트 노드의 `aria-label`은 미전달 시 `ariaLabel > placeholder > 값` 순서로
대체됩니다. 지우기 버튼은 별도의 `aria-label="지우기"`를 가지며, 입력
요소 자체는 이름을 중복 선언하지 않습니다.

## 플랫폼 간 차이

- web 3개 플랫폼: Enter 제출 + 디바운스 되돌려 쓰기. uniapp / wxapp /
  alipay는 네이티브 input의 `confirm-type="search"` + `bindconfirm`을
  `search` 이벤트에 매핑합니다
- 읽기 전용 / 비활성화 상태에서 세 미니프로그램 플랫폼 모두 지우기
  버튼을 표시하지 않습니다(순수 함수 파생이 동일)

<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const value2 = ref('립스틱')
const times = ref(0)
const last = ref('')
const cancelTip = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `'${v}'가 제출됨`
}
function onClear() {
  last.value = '지워짐'
}
function onCancel() {
  cancelTip.value = '취소가 클릭됨'
}
</script>

