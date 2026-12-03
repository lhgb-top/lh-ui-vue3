# Barcode 바코드

바코드 컴포넌트(web SVG 형태): 텍스트는 `@lh-ui/share/core/barcode`의
자체 제작한 순수 JS 인코더로 모듈 비트 배열(`encodeBarcode`)을 만들고,
`barcodeToSvgPath`가 막대 모듈 path 문자열로 변환해 `<svg>`에
그립니다(qrcode 컴포넌트와 동일한 형태). **인코더는 자체 제작 순수 JS로
서드파티 의존성이 없습니다**: CODE128(A/B/C 하위 집합 자동 선택 +
mod 103 체크 디지트)과 EAN-13(12자리 입력에 체크 디지트 보완 /
13자리 입력 검증).

막대 높이, 콰이어트 존, 전경 / 배경색, 판독용 숫자를 지원합니다.
빈 `value`나 인코딩 불가능한 입력(CODE128의 비 ASCII, EAN13 체크
디지트 불일치)은 빈 상태로 다운그레이드됩니다(svg를 그리지 않고
`console.warn`에 기록). 인코딩 오류가 렌더링 계층에 전파되지
않습니다.

## 기본 사용법

`value`가 인코딩 대상, `type`이 심볼 체계(기본 `CODE128`)입니다:

<DemoBlock title="기본 사용법">
  <div class="demo-row">
    <LhBarcode value="LH-UI-2026" show-text />
    <LhBarcode value="690123456789" type="EAN13" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 기본 사용법 -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 기본 사용법 -->
  <LhBarcode value="LH-UI-2026" show-text />
  <LhBarcode value="690123456789" type="EAN13" show-text />
</template>
```

EAN-13: 12자리 입력에는 체크 디지트가 자동으로 보완됩니다
(예: `690123456789` → `6901234567892`). 13자리 입력의 체크 디지트가
일치하지 않으면 오류를 던지고 빈 상태로 다운그레이드됩니다.

## 높이와 콰이어트 존

`height`는 막대 높이(px, 기본 64), `margin`은 좌우 콰이어트 존
(모듈 수, 기본 10, 스캔 인식의 하한선), `showText`는 막대 아래에
등록 폰트의 판독용 숫자를 그립니다:

<DemoBlock title="높이와 콰이어트 존">
  <div class="demo-row">
    <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
    <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 높이와 콰이어트 존 -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 높이와 콰이어트 존 -->
  <LhBarcode value="ABC-12345" :height="48" :margin="4" show-text />
  <LhBarcode value="ABC-12345" :height="80" :margin="16" show-text />
</template>
```

## 커스텀 색상

`color`는 막대 전경색을 덮어씁니다(미지정 시 `--lh-text-primary`
토큰). `bgColor`는 배경 rect를 그립니다(미지정 시 투명,
스타일시트 토큰 사용):

<DemoBlock title="색상">
  <div class="demo-row">
    <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
    <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
  </div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<template>
  <!-- 색상 -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

```vue options
<script>
import { LhBarcode } from '@lh-ui/vue3'

export default {
  components: { LhBarcode },
}
</script>

<template>
  <!-- 색상 -->
  <LhBarcode value="8866-2026" color="#2B4C7C" show-text />
  <LhBarcode value="8866-2026" color="#D9393B" bg-color="#FFF7E8" show-text />
</template>
```

## API

### Barcode Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 인코딩 내용(EAN13은 12자리 또는 13자리 숫자) | `string` | `''` |
| type | 심볼 체계 | `'CODE128' \| 'EAN13'` | `'CODE128'` |
| height | 막대 높이(px) | `number` | `64` |
| margin | 좌우 콰이어트 존(모듈 수) | `number` | `10` |
| color | 전경색(막대) | `string` | — |
| bgColor | 배경색(여백) | `string` | — |
| showText | 막대 아래 판독용 숫자 | `boolean` | `false` |
| label | 접근성 이름(기본 "바코드") | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### 접근성

- 루트는 `role="img"`이며 접근성 이름은 기본 "바코드", `label`로 덮어쓸 수 있습니다
- 빈 상태(빈 `value` / 인코딩 실패 다운그레이드)는 svg를 그리지 않고 DOM에 잔여 노드를 남기지 않습니다
- 인코딩 실패는 `console.warn`에 기록되고 빈 상태로 다운그레이드되며 예외를 던지지 않습니다

**인코더는 자체 제작 순수 JS(CODE128 / EAN-13 표준 데이터)이며 서드파티 의존성이 없습니다.**

<script setup lang="ts">
import { LhBarcode } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  max-width: 640px;
}
</style>
