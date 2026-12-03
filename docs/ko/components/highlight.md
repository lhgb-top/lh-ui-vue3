# Highlight 강조

키워드 강조: 콘텐츠를 키워드 기준으로 일반 텍스트와 히트 구간
(`splitByKeywords`)으로 나누고, 히트 구간은
`<mark class="lh-highlight__mark">`로 렌더링합니다. 대소문자 정규화 매칭(기본),
겹치는 키워드의 최장 매칭, 정규식 메타 문자 이스케이프(키워드는 리터럴 취급)가
모두 `@lh-ui/share/core/highlight` 순수 로직에서 처리되어 시각적 분기가
없습니다. 히트가 하나도 없으면 루트 노드에 `lh-highlight--plain` 수식어가
추가됩니다.

## 기본 사용법

<DemoBlock title="단일 키워드 / 다중 키워드 강조">
<div class="demo-row">
  <LhHighlight :content="content" keywords="크로스 플랫폼" />
  <LhHighlight :content="content" :keywords="['두 혈통', '8개 저장소 동시 전개']" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui는 크로스 플랫폼 컴포넌트 라이브러리 패밀리, 두 혈통 아키텍처, 8개 저장소 동시 전개'
</script>

<template>
  <LhHighlight :content="content" keywords="크로스 플랫폼" />
  <LhHighlight :content="content" :keywords="['두 혈통', '8개 저장소 동시 전개']" />
</template>
```

## 대소문자 구분

기본은 대소문자를 정규화하여 매칭합니다(히트한 텍스트는 원래 그대로 출력).
`caseSensitive`를 켜면 정확히 일치할 때만 강조합니다:

<DemoBlock title="대소문자 구분">
<div class="demo-row">
  <LhHighlight content="LH-UI 크로스 플랫폼 컴포넌트 라이브러리 lh-ui" keywords="lh-ui" />
  <LhHighlight content="LH-UI 크로스 플랫폼 컴포넌트 라이브러리 lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## 콘텐츠 잘라내기

`maxLength > 0`일 때 먼저 콘텐츠를 잘라내고(`…` 추가) 나눕니다. 말줄임표
위치가 안정적이고 키워드 분포에 따라 흔들리지 않습니다:

<DemoBlock title="maxLength 잘라내기">
<div class="demo-row">
  <LhHighlight :content="content" keywords="크로스 플랫폼" :max-length="10" />
</div>
</DemoBlock>

## 히트 구간 커스텀 스타일

`highlightClass` / `highlightStyle`가 각 `mark`에 전달됩니다:

<DemoBlock title="클래스명과 인라인 스타일">
<div class="demo-row">
  <LhHighlight
    :content="content"
    keywords="크로스 플랫폼"
    highlight-class="custom-mark"
    highlight-style="text-decoration: underline;"
  />
</div>
</DemoBlock>

## 범위 슬롯

`highlight` 슬롯은 `{ keyword, index, segment }`를 받아 히트 구간을 커스텀
렌더링합니다(기본 mark 텍스트를 대체):

<DemoBlock title="highlight 범위 슬롯">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['두 혈통', '8개 저장소 동시 전개']">
    <template #highlight="{ keyword, index }">
      <b class="custom-hit">[{{ index }}]{{ keyword }}</b>
    </template>
  </LhHighlight>
</div>
</DemoBlock>

```vue
<LhHighlight :content="content" keywords="크로스 플랫폼">
  <template #highlight="{ keyword, index, segment }">
    <b>{{ index }}: {{ keyword }} ({{ segment.text }})</b>
  </template>
</LhHighlight>
```

## API

### Highlight Props

| 속성 | 설명 | 타입 | 기본값 |
| --- | --- | --- | --- |
| content | 텍스트 내용(필수) | `string` | — |
| keywords | 강조 키워드(단일 또는 다중; 같은 위치에서 겹치면 가장 긴 것으로 매칭) | `string \| string[]` | — |
| caseSensitive | 대소문자 구분(기본은 대소문자 정규화 매칭) | `boolean` | `false` |
| highlightClass | mark에 추가할 클래스명 | `string` | — |
| highlightStyle | mark 인라인 스타일 문자열 | `string` | — |
| maxLength | 콘텐츠 최대 길이(0보다 크면 잘라내고 `…` 추가 후 나눔) | `number` | — |
| highlightLabel | 접근성 이름(미전달 시 내용 앞 40문자 요약 사용) | `string` | — |
| sx | sx 빠른 레이아웃 속성 | `LhSxProps` | — |

### Highlight Slots

| 슬롯 | 설명 | 범위 매개변수 |
| --- | --- | --- |
| highlight | 히트 구간 커스텀 렌더링(기본 mark 텍스트를 대체) | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### 접근성

루트 노드의 `aria-label`은 `highlightLabel` 또는 내용 앞 40문자 요약을
사용합니다. 히트 구간은 시맨틱 `<mark>` 요소입니다.

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui는 크로스 플랫폼 컴포넌트 라이브러리 패밀리, 두 혈통 아키텍처, 8개 저장소 동시 전개, 문서 사이트 10개 사이트가 모두 갖춰져 있습니다'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 480px;
}

.demo-row :deep(.custom-mark) {
  text-decoration: underline;
}

.demo-row :deep(.custom-hit) {
  color: var(--lh-danger-color, #D9393B);
}
</style>
