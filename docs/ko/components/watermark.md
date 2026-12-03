# Watermark 워터마크

워터마크: 단위 tile은 canvas 오프스크린에서 dataURL을 생성한 뒤 배경
이미지로 바둑판식 채우기를 하고, 보호 대상 콘텐츠 위에 겹쳐 입힙니다
(`pointer-events:none` + 선택 방지). 텍스트와 이미지 두 가지 모드가
있으며, H5 플랫폼은 MutationObserver로 변조 방지 자가 복구를
제공합니다. tile 바둑판식 채우기 환산(`computeWatermarkTile`)과 렌더링
판정은 모두 `@lh-ui/share/core/watermark` 순수 로직을 소비합니다.

## 기본 사용법

<DemoBlock title="텍스트 워터마크(여러 줄은 \\n으로 구분)">
<div class="demo-row">
  <LhWatermark content="lh-ui 패밀리\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>보호되는 콘텐츠: 이미지, 텍스트 또는 어떤 비즈니스 블록이든 넣을 수 있습니다.</p>
      <p class="demo-note">워터마크가 이 영역 위에 겹쳐 있으며 상호작용을 차단하지 않습니다.</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="lh-ui 패밀리" :font-size="16" :gap-x="120">
    <div>보호되는 콘텐츠</div>
  </LhWatermark>
</script>
```

## 이미지 워터마크와 전체 화면

`image`가 `content`보다 우선합니다. `fullscreen`은 뷰포트를 덮습니다
(fixed 위치):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## API

### Watermark Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 워터마크 텍스트(여러 줄은 `\n`으로 구분); image를 전달하지 않았을 때 적용 | `string` | — |
| image | 워터마크 이미지 주소; 전달 시 content보다 우선 | `string` | — |
| opacity | 전체 불투명도(0-1) | `number` | `0.15` |
| rotate | 단위 tile 회전 각도 | `number` | `-22` |
| gapX | 수평 간격 px | `number` | `100` |
| gapY | 수직 간격 px(미전달 시 gapX 사용) | `number` | — |
| fontSize | 텍스트 글자 크기 px(미전달 시 watermark.fontSize 토큰 사용) | `number` | `14` |
| fontColor | 텍스트 색상(미전달 시 color.text.primary 토큰 사용) | `string` | — |
| zIndex | 워터마크 층의 쌓임 순서(미전달 시 zIndex.normal 사용) | `number` | `100` |
| fullscreen | true면 전체 화면 덮기; false면 가장 가까운 위치 지정 조상에 절대 위치 | `boolean` | `false` |
| disabled | 워터마크 끄기(워터마크 층을 렌더링하지 않음) | `boolean` | `false` |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Watermark Slots

| 슬롯 | 설명 |
| --- | --- |
| default | 보호되는 콘텐츠(워터마크가 그 위에 겹쳐짐) |

### 접근성

워터마크 층은 `aria-hidden="true"`입니다. 루트 노드의
`aria-label="워터마크"`.

<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<style scoped>
.watermark-demo-content {
  min-height: 140px;
  padding: 16px;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
  background: #fff;
}
</style>
