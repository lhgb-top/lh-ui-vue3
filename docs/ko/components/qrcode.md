# Qrcode QR 코드

QR 코드 컴포넌트(web 플랫폼 SVG 형태): 텍스트는 `@lh-ui/share/core/qrcode`의
자체 개발 순수 JS 인코더로 모듈 매트릭스를 생성하고(`encodeQrcode`),
`qrcodeToSvgPath`가 어두운 모듈 path 문자열로 변환해 `<svg>`에 렌더링합니다.
**인코더는 자체 개발 순수 JS로 서드파티 의존성이 없으며 v1-40을 모두
지원합니다**(바이트 모드, UTF-8 한국어 / 중국어, 4단계 오류 정정, 자동
마스크 최적 선택). 오류 정정 레벨, 버전, 여백 구간을 전달할 수 있고 색상 /
크기를 커스터마이징할 수 있습니다. 빈 `value`와 용량 초과 텍스트는 빈
상태로 degrade되어(svg를 렌더링하지 않고 `console.warn`으로 기록),
인코딩 오류가 렌더링 계층까지 전파되지 않습니다.

`Watermark`와의 경계: `Watermark`는 페이지에 워터마크를 찍는 컴포넌트이며
(qr 워터마크는 그 하위 기능), `Qrcode`는 독립적인 순수 표시 QR 코드
컴포넌트로 이벤트와 슬롯 없이 props만 소비합니다.

## 기본 사용법

`value`는 인코딩할 텍스트입니다(UTF-8, 한국어 / 중국어 지원). `size`는
렌더링 픽셀 크기를 제어합니다(기본 120. viewBox는 모듈 수 + 여백 구간을
따라 등비율로 스케일하여 어떤 크기에서도 왜곡되지 않습니다):

<DemoBlock title="기본 사용법">
<div class="demo-row">
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
</script>

<template>
  <LhQrcode :value="text" />
  <LhQrcode :value="text" :size="160" />
</template>
```

## 오류 정정 레벨

`level`은 4단계(`L` 7% / `M` 15% / `Q` 25% / `H` 30% 내결함성)이며,
레벨이 높을수록 같은 텍스트의 매트릭스가 더 빽빽해집니다. 스캔 시나리오에서는
`M`(기본)을 권장하고, 포스터 / 패키징 등 쉽게 더러워지는 환경에서는 `H`를
권장합니다:

<DemoBlock title="오류 정정 레벨">
<div class="demo-row">
  <LhQrcode :value="text" level="L" />
  <LhQrcode :value="text" level="M" />
  <LhQrcode :value="text" level="Q" />
  <LhQrcode :value="text" level="H" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" level="H" />
```

`version`(1-40, 기본 0 = 수용 가능한 가장 작은 버전을 자동 선택)과
`margin`(여백 구간의 모듈 수, 기본 4, 스캔 인식의 하한선)은 인코더에 직접
전달할 수 있습니다. 둘러싸는 레이아웃에서는 4 이상을 유지하는 것을 권장합니다.

## 커스텀 색상과 크기

`color`가 모듈 전경색을 덮어씁니다(미전달 시 `--lh-text-primary` 토큰 /
기본 어두운 색). `bgColor`는 배경 rect를 그립니다(미전달 시 투명,
스타일시트 `--lh-bg-color` 토큰 사용):

<DemoBlock title="색상과 크기">
<div class="demo-row">
  <LhQrcode :value="text" color="#2B4C7C" :size="140" />
  <LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
  <LhQrcode :value="text" :size="140" :margin="2" />
</div>
</DemoBlock>

```vue
<LhQrcode :value="text" color="#2B4C7C" :size="140" />
<LhQrcode :value="text" color="#D9393B" bg-color="#FFF7E8" :size="140" />
```

## API

### Qrcode Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| value | 인코딩 텍스트(UTF-8로 한국어 / 중국어 지원; 빈 값이면 빈 상태 렌더링) | `string` | `''` |
| level | 오류 정정 레벨(L 7% / M 15% / Q 25% / H 30% 내결함성) | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | 버전 1-40; 0 = 수용 가능한 가장 작은 버전을 자동 선택 | `number` | `0` |
| margin | 여백 구간 모듈 수(기본 4, spec 최솟값) | `number` | `4` |
| color | 모듈 전경색(미전달 시 lh-qrcode 토큰 / 기본 어두운 색) | `string` | — |
| bgColor | 배경색(미전달 시 배경 rect를 그리지 않고 스타일시트 토큰 사용) | `string` | — |
| size | 렌더링 픽셀 크기 | `number` | `120` |
| label | 접근성 이름 | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### 접근성

- 루트 노드는 `role="img"`이며, 접근성 이름은 기본적으로 'QR 코드',
  `label`로 덮어쓸 수 있습니다
- 빈 상태(빈 `value` / 용량 초과 degrade)는 svg를 렌더링하지 않아 DOM에
  노드가 남지 않습니다
- 인코딩 실패 시 `console.warn`으로 기록하고 빈 상태로 degrade되며,
  오류를 throw하지 않습니다

**인코더는 자체 개발 순수 JS로 서드파티 의존성이 없으며 v1-40을 모두
지원합니다.**

<script setup lang="ts">
import { ref } from 'vue'
import { LhQrcode } from '@lh-ui/vue3'

const text = ref('https://www.lhgb.top/lhui/plus/')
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
