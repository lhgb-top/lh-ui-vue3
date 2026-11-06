# Input 입력 상자

입력 상자 컴포넌트로, 텍스트 입력, 비밀번호, 글자 수 세기 등의 기능을 지원합니다.

## 기본 사용법

<DemoBlock title="기본 사용법">
  <LhInput v-model="demoInput1" placeholder="내용을 입력하세요" style="width: 100%; max-width: 300px" />
  <div style="margin-top: 8px; color: var(--vp-c-text-2); font-size: 14px;">
    현재 값: {{ demoInput1 }}
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- 기본 입력 상자 -->
  <LhInput v-model="value" placeholder="내용을 입력하세요" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- 기본 입력 상자 -->
  <LhInput v-model="value" placeholder="내용을 입력하세요" />
</template>
```

## 다양한 유형

<DemoBlock title="다양한 유형">
  <div class="demo-row">
    <LhInput v-model="demoInput2" placeholder="텍스트 입력" style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput3" type="password" placeholder="비밀번호 입력" show-password style="width: 100%; max-width: 300px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInput4" placeholder="지우기 가능 입력" clearable style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')
const password = ref('')
const clearable = ref('미리 채워진 값')
</script>

<template>
  <LhInput v-model="text" placeholder="텍스트 입력" />
  <LhInput v-model="password" type="password" placeholder="비밀번호 입력" show-password />
  <LhInput v-model="clearable" placeholder="지우기 가능 입력" clearable />
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      text: '',
      password: '',
      clearable: '미리 채워진 값',
    }
  },
}
</script>

<template>
  <LhInput v-model="text" placeholder="텍스트 입력" />
  <LhInput v-model="password" type="password" placeholder="비밀번호 입력" show-password />
  <LhInput v-model="clearable" placeholder="지우기 가능 입력" clearable />
</template>
```

## 비활성화 상태

<DemoBlock title="비활성화 상태">
  <LhInput v-model="demoInput5" disabled placeholder="비활성화된 입력 상자" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" disabled placeholder="비활성화된 입력 상자" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" disabled placeholder="비활성화된 입력 상자" />
</template>
```

## 글자 수 세기

<DemoBlock title="글자 수 세기">
  <LhInput v-model="demoInput6" :maxlength="10" show-word-limit placeholder="최대 10글자" style="width: 100%; max-width: 300px" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="최대 10글자" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" :maxlength="10" show-word-limit placeholder="최대 10글자" />
</template>
```

## 슬롯

<DemoBlock title="접두·접미 슬롯">
  <div class="demo-row">
    <LhInput v-model="demoInput7" style="flex: 1 1 180px; max-width: 260px">
      <template #prefix>🔍</template>
    </LhInput>
    <LhInput v-model="demoInput8" style="flex: 1 1 180px; max-width: 260px">
      <template #suffix>단위</template>
    </LhInput>
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const value = ref('')
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>단위</template>
  </LhInput>
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value">
    <template #prefix>🔍</template>
  </LhInput>
  <LhInput v-model="value">
    <template #suffix>단위</template>
  </LhInput>
</template>
```

## 커스텀 테마

<DemoBlock title="커스텀 테마">
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="청화자 입력 상자" />
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

const cerblueTheme = {
  'primary-color': '#2B4C7C',
  'primary-color-hover': '#3D649E',
  'primary-color-bg': '#E8EDF3',
  'bg-color': '#F0F4F8',
}
</script>

<template>
  <!-- theme-vars로 테마 변수 커스터마이징 -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="청화자 입력 상자" />
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput } from '@lh-ui/vue3'

export default {
  data() {
    return {
      cerblueTheme: {
        'primary-color': '#2B4C7C',
        'primary-color-hover': '#3D649E',
        'primary-color-bg': '#E8EDF3',
        'bg-color': '#F0F4F8',
      },
    }
  },
}
</script>

<template>
  <!-- theme-vars로 테마 변수 커스터마이징 -->
  <LhConfigProvider :theme-vars="cerblueTheme">
    <LhInput placeholder="청화자 입력 상자" />
  </LhConfigProvider>
</template>
```

## sx 빠른 레이아웃

`sx` 프로퍼티로 간격을 빠르게 설정할 수 있으며, 별도의 CSS를 작성할 필요가 없습니다.

<DemoBlock title="sx 빠른 레이아웃">
  <LhInput placeholder="위쪽 간격 2" :sx="{ mt: 2 }" />
  <LhInput placeholder="가로 간격 1, 아래쪽 간격 3" :sx="{ mx: 1, mb: 3 }" />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- 위쪽 간격 2 -->
  <LhInput placeholder="위쪽 간격 2" :sx="{ mt: 2 }" />
  <!-- 가로 간격 1, 아래쪽 간격 3 -->
  <LhInput placeholder="가로 간격 1, 아래쪽 간격 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- 위쪽 간격 2 -->
  <LhInput placeholder="위쪽 간격 2" :sx="{ mt: 2 }" />
  <!-- 가로 간격 1, 아래쪽 간격 3 -->
  <LhInput placeholder="가로 간격 1, 아래쪽 간격 3" :sx="{ mx: 1, mb: 3 }" />
</template>
```

> sx는 `8px` 기준을 따릅니다: `mt: 2` → `marginTop: 16px`. 전체 속성은 [sx 빠른 레이아웃](/ko/guide/theme-customization#sx-빠른-레이아웃)을 참고하세요.

## 다국어

<DemoBlock title="다국어">
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">언어 전환</LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref, computed } from 'vue'
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
const messages = computed(() => locale.value === 'zh-CN' ? zhCN : enUS)
</script>

<template>
  <!-- ConfigProvider로 언어 팩 주입 -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">언어 전환</LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhInput, LhButton, zhCN, enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhInput, LhButton },
  data() {
    return { locale: 'zh-CN' }
  },
  computed: {
    messages() {
      return this.locale === 'zh-CN' ? zhCN : enUS
    },
  },
  methods: {
    toggleLocale() {
      this.locale = this.locale === 'zh-CN' ? 'en-US' : 'zh-CN'
    },
  },
}
</script>

<template>
  <!-- ConfigProvider로 언어 팩 주입 -->
  <LhConfigProvider :locale="messages">
    <LhInput />
    <LhButton @click="toggleLocale">언어 전환</LhButton>
  </LhConfigProvider>
</template>
```

## 크기와 읽기 전용

<DemoBlock title="크기와 읽기 전용">
  <div class="demo-row">
    <LhInput v-model="demoInputSize1" size="small" placeholder="small" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize2" size="medium" placeholder="medium" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputSize3" size="large" placeholder="large" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputReadonly" readonly placeholder="읽기 전용 입력 상자" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="읽기 전용 입력 상자" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" size="small" placeholder="small" />
  <LhInput v-model="value" size="medium" placeholder="medium" />
  <LhInput v-model="value" size="large" placeholder="large" />
  <LhInput v-model="value" readonly placeholder="읽기 전용 입력 상자" />
</template>
```

## 접두·접미 아이콘

`prefix-icon` / `suffix-icon`으로 접두·접미 아이콘을 설정하며, 내장 `LhIcon` 아이콘 이름(예: `search`, `date`)을 사용합니다.

<DemoBlock title="접두·접미 아이콘">
  <div class="demo-row">
    <LhInput v-model="demoInputPrefix" prefix-icon="search" placeholder="접두 아이콘" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputSuffix" suffix-icon="date" placeholder="접미 아이콘" style="width: 100%; max-width: 260px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="접두 아이콘" />
  <LhInput v-model="value" suffix-icon="date" placeholder="접미 아이콘" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" prefix-icon="search" placeholder="접두 아이콘" />
  <LhInput v-model="value" suffix-icon="date" placeholder="접미 아이콘" />
</template>
```

## 네이티브 속성과 자동 높이 조정

`autocomplete`, `native-type`, `autofocus`, `minlength` 등 네이티브 속성은 내부 입력 상자로 전달됩니다; `autosize`는 textarea가 내용에 따라 높이를 자동으로 조정하게 합니다.

<DemoBlock title="네이티브 속성과 자동 높이 조정">
  <div class="demo-row">
    <LhInput v-model="demoInputNative" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" style="width: 100%; max-width: 260px" />
    <LhInput v-model="demoInputFocus" autofocus placeholder="자동 포커스" style="width: 100%; max-width: 260px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputAutosize" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="자동 높이 조정" style="width: 100%; max-width: 300px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="자동 포커스" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="자동 높이 조정" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <LhInput v-model="value" autocomplete="off" native-type="text" :minlength="3" placeholder="autocomplete off" />
  <LhInput v-model="value" autofocus placeholder="자동 포커스" />
  <LhInput v-model="value" type="textarea" :autosize="{ minRows: 2, maxRows: 4 }" placeholder="자동 높이 조정" />
</template>
```

## 라벨과 플로팅 라벨

`label`로 컨트롤 라벨을 제공하고, `labelPosition`으로 라벨 위치를 지정합니다. 다섯 가지 위치가 있습니다(기본값 `float`):

- `float`(기본값): 플로팅 라벨. 라벨은 필드 안에 placeholder처럼 표시되며(placeholder와 상호 배타적), 포커스되거나 값이 있으면 좌상단 홈으로 떠오르며 작아집니다. 값이 있는 상태로 포커스가 빠져나가도 내려오지 않고, 값이 비어 있을 때만 내려옵니다
- `top` / `bottom`: 라벨을 컨트롤 위 / 아래에 정적으로 배치합니다 (떠오르거나 축소되지 않음)
- `left` / `right`: 라벨을 컨트롤과 같은 행에 인라인으로 배치하여 컨트롤 왼쪽 / 오른쪽에 놓습니다. `labelWidth`로 라벨 폭을 고정할 수 있습니다 (이 두 위치에서만 유효, 숫자는 px, 문자열은 그대로 사용)

<DemoBlock title="라벨 위치">
  <div class="demo-row">
    <LhInput v-model="demoInputLabelFloat" label="이름" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelTop" label="이름" label-position="top" style="width: 100%; max-width: 220px" />
    <LhInput v-model="demoInputLabelBottom" label="이름" label-position="bottom" style="width: 100%; max-width: 220px" />
  </div>
  <div class="demo-row">
    <LhInput v-model="demoInputLabelLeft" label="이름" label-position="left" label-width="64px" style="width: 100%; max-width: 280px" />
    <LhInput v-model="demoInputLabelRight" label="이름" label-position="right" style="width: 100%; max-width: 280px" />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'

const value = ref('')
</script>

<template>
  <!-- 플로팅 라벨 (기본값 float): 포커스하거나 값이 있으면 좌상단 홈으로 떠오름 -->
  <LhInput v-model="value" label="이름" />
  <!-- 라벨을 위 / 아래에 배치 -->
  <LhInput v-model="value" label="이름" label-position="top" />
  <LhInput v-model="value" label="이름" label-position="bottom" />
  <!-- 라벨을 컨트롤 왼쪽 / 오른쪽에 배치. label-width 고정 폭은 left / right에서만 유효 -->
  <LhInput v-model="value" label="이름" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="이름" label-position="right" />
</template>
```

```vue options
<script>
export default {
  data() {
    return { value: '' }
  },
}
</script>

<template>
  <!-- 플로팅 라벨 (기본값 float): 포커스하거나 값이 있으면 좌상단 홈으로 떠오름 -->
  <LhInput v-model="value" label="이름" />
  <!-- 라벨을 위 / 아래에 배치 -->
  <LhInput v-model="value" label="이름" label-position="top" />
  <LhInput v-model="value" label="이름" label-position="bottom" />
  <!-- 라벨을 컨트롤 왼쪽 / 오른쪽에 배치. label-width 고정 폭은 left / right에서만 유효 -->
  <LhInput v-model="value" label="이름" label-position="left" label-width="64px" />
  <LhInput v-model="value" label="이름" label-position="right" />
</template>
```

## Input API

### Props

| 프로퍼티 | 설명 | 타입 | 기본값 |
|--------|------|------|--------|
| modelValue | 바인딩 값 | `string` | — |
| type | 입력 상자 유형 | `"number" \| "text" \| "textarea" \| "password" \| "email" \| "url" \| "tel" \| "date" \| "time"` | `'text'` |
| size | 크기 | `"small" \| "medium" \| "large" \| "mini" \| "x-large"` | `'medium'` |
| disabled | 비활성화 상태 | `boolean` | `false` |
| readonly | 읽기 전용 상태 | `boolean` | `false` |
| placeholder | 플레이스홀더 텍스트 | `string` | — |
| maxlength | 최대 입력 길이 | `number` | — |
| minlength | 최소 입력 길이 | `number` | — |
| showWordLimit | 글자 수 표시 여부 | `boolean` | `false` |
| clearable | 지우기 허용 여부 | `boolean` | `false` |
| prefixIcon | 접두 아이콘 이름(내장 LhIcon 아이콘) | `LhIconName` | — |
| suffixIcon | 접미 아이콘 이름(내장 LhIcon 아이콘) | `LhIconName` | — |
| autofocus | 마운트 시 자동 포커스 | `boolean` | `false` |
| autocomplete | 네이티브 autocomplete | `string` | — |
| nativeType | 네이티브 type | `string` | — |
| autosize | textarea 자동 높이 조정 | `boolean \| { minRows?: number; maxRows?: number; }` | `false` |
| resize | 크기 조정 핸들 방향 | `"none" \| "both" \| "horizontal" \| "vertical"` | `'vertical'` |
| name | 네이티브 폼 이름 | `string` | — |
| rows | textarea 행 수 | `number` | — |
| tabindex | 네이티브 tabindex | `string \| number` | — |
| form | 네이티브 form | `string` | — |
| inputStyle | 입력 요소 인라인 스타일 | `{ [x: string]: string; }` | — |
| label | 라벨 텍스트 (플로팅 라벨, placeholder와 상호 배타적) | `string` | — |
| labelPosition | 라벨 위치: float (기본값, 플로팅 라벨——포커스/값 입력 시 좌상단 홈으로 떠오르며 축소, 값이 있는 상태로 포커스가 빠져도 내려오지 않음) / top / bottom (정적으로 위/아래) / left / right (같은 행에 인라인) | `"float" \| "top" \| "left" \| "right" \| "bottom"` | `'float'` |
| labelWidth | 라벨 고정 폭, left / right 위치에서만 유효 (숫자는 px, 문자열은 그대로 사용) | `string \| number` | — |
| themeVars | 컴포넌트 수준 테마 변수, ConfigProvider 설정을 덮어씀 | `{ [x: string]: string; }` | — |
| bgPattern | 컴포넌트 수준 배경 문양, ConfigProvider 설정을 덮어씀 | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Events

| 이벤트 | 설명 | 콜백 매개변수 |
|--------|------|----------|
| update:modelValue | 값 업데이트 이벤트 | `(value: string)` |
| input | 입력 이벤트 | `(value: string)` |
| change | 값 변경 이벤트 | `(value: string)` |
| focus | 포커스 받을 때 이벤트 | `(event: FocusEvent)` |
| blur | 포커스 잃을 때 이벤트 | `(event: FocusEvent)` |
| clear | 지워질 때 이벤트 | — |
| keydown | 네이티브 keydown 이벤트 | `(event: KeyboardEvent)` |

### Slots

| 슬롯 | 설명 |
|--------|------|
| prefix | 입력 상자 앞부분 콘텐츠 |
| suffix | 입력 상자 뒷부분 콘텐츠 |

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## 타입 정의

이 컴포넌트가 외부로 노출하는 TypeScript 타입 구조는 다음과 같습니다(`packages/components/input/src/types.ts`와 `@lh-ui/share/core/*` 소스에서 자동 추출, 각 항목을 클릭하여 전체 정의를 펼쳐 볼 수 있습니다; 프로퍼티 설명은 위쪽 Props 표를 참고하세요):

<details id="type-LhInputType">
<summary><code>LhInputType</code></summary>

```ts
export type LhInputType = typeof LH_INPUT_TYPE_CONST[keyof typeof LH_INPUT_TYPE_CONST]
```

</details>

<details id="type-LhInputSize">
<summary><code>LhInputSize</code></summary>

```ts
/**
 * Input 크기
 */
export type LhInputSize = typeof LH_SIZE_CONST[keyof typeof LH_SIZE_CONST]
```

</details>

<details id="type-LhInputState">
<summary><code>LhInputState</code></summary>

```ts
export type LhInputState = typeof LH_INPUT_STATE_CONST[keyof typeof LH_INPUT_STATE_CONST]
```

</details>

<details id="type-LhInputProps">
<summary><code>LhInputProps</code></summary>

```ts
/**
 * Input Props 인터페이스
 */
export interface LhInputProps {
  modelValue?: string
  type?: LhInputType
  size?: LhInputSize
  disabled?: boolean
  readonly?: boolean
  placeholder?: string
  maxlength?: number
  minlength?: number
  showWordLimit?: boolean
  clearable?: boolean
  /** 접두 아이콘 이름(내장 LhIcon 아이콘, 예: `search`) */
  prefixIcon?: LhIconName
  /** 접미 아이콘 이름(내장 LhIcon 아이콘, 예: `date`) */
  suffixIcon?: LhIconName
  autofocus?: boolean
  autocomplete?: string
  nativeType?: string
  autosize?: boolean | { minRows?: number; maxRows?: number }
  resize?: 'none' | 'both' | 'horizontal' | 'vertical'
  name?: string
  rows?: number
  tabindex?: number | string
  form?: string
  inputStyle?: Record<string, string>
  label?: string
  /** 컴포넌트 수준 테마 변수, ConfigProvider 설정을 덮어씀 */
  themeVars?: Record<string, string>
  /** 컴포넌트 수준 배경 문양, ConfigProvider 설정을 덮어씀 */
  bgPattern?: string
  /** 빠른 레이아웃 속성 */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhIconName">
<summary><code>LhIconName</code> <sub>(출처: @lh-ui/share/core/icon (svgs.ts))</sub></summary>

```ts
export type LhIconName = keyof typeof LH_ICON_SVGS_CONST
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'
const demoInput1 = ref('')
const demoInput2 = ref('')
const demoInput3 = ref('')
const demoInput4 = ref('')
const demoInput5 = ref('비활성화 상태')
const demoInput6 = ref('')
const demoInput7 = ref('')
const demoInput8 = ref('')
const demoInputSize1 = ref('')
const demoInputSize2 = ref('')
const demoInputSize3 = ref('')
const demoInputReadonly = ref('')
const demoInputPrefix = ref('')
const demoInputSuffix = ref('')
const demoInputNative = ref('')
const demoInputFocus = ref('')
const demoInputAutosize = ref('')
const demoInputLabelFloat = ref('')
const demoInputLabelTop = ref('')
const demoInputLabelBottom = ref('')
const demoInputLabelLeft = ref('')
const demoInputLabelRight = ref('')
</script>

<style scoped>
.demo-row {
  /* 호스트 .demo-block__content는 가로 flex이며 자식 항목은 기본적으로
     max-content 너비를 갖습니다. demo-row에 확정된 너비가 없으면 그 안의
     고정 너비 입력 상자가 행을 300px까지 늘려서, 305px급 좁은 화면에서는
     콘텐츠 영역을 넘치게 합니다. 행 너비를 꽉 채우고 줄바꿈을 허용하면
     입력 상자가 컨테이너에 맞춰 줄어들고, 공간이 부족하면 자동으로
     줄이 바뀝니다 */
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  width: 100%;
  margin-bottom: 8px;
}
</style>
