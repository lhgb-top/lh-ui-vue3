# CircleProgress

Circular progress: the `viewBox` scales proportionally with `size` (no longer the fixed 100×100 canvas of the progress component's circle form). Radius, circumference and `stroke-dasharray` are all computed by pure logic in `@lh-ui/share/core/circle-progress` (`getCircleRadius` / `getCircleCircumference` / `getCircleDashArray`), with zero visual divergence. Supports gradient colors (`color` array), custom start angle (`startAngle`), counter-clockwise (`clockwise`), stroke linecap (`linecap`) and text formatting (`format`).

## Basic Usage

<DemoBlock title="Controlled percentage">
<div class="demo-row">
  <LhCircleProgress :model-value="70" />
  <LhCircleProgress :model-value="100" :size="80" :stroke-width="8" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhCircleProgress } from '@lh-ui/vue3'

// Fully controlled component: emits no events itself; the percentage is driven by external state
const percentage = ref(70)
</script>

<template>
  <LhCircleProgress :model-value="percentage" />
</template>
```

## Gradient colors

When `color` is an array (≥2 items), the component renders a single `linearGradient` inside `defs` (the id is based on the instance uid, so multiple instances never collide), with both ends aligned to the array endpoints:

<DemoBlock title="Gradient progress ring">
<div class="demo-row">
  <LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
  <LhCircleProgress :model-value="85" :color="['#2B4C7C', '#7A9CC6', '#D9393B']" />
</div>
</DemoBlock>

```vue
<LhCircleProgress :model-value="60" :color="['#2B4C7C', '#D9393B']" />
```

## Counter-clockwise and start angle

When `clockwise=false` the svg adds a `scaleX(-1)` mirror; `startAngle` treats the 12 o'clock direction as 0 degrees, with clockwise being positive (0 = top, 90 = 3 o'clock, 180 = bottom, 270 = 9 o'clock):

<DemoBlock title="Direction and start point">
<div class="demo-row">
  <LhCircleProgress :model-value="75" :clockwise="false" />
  <LhCircleProgress :model-value="75" :start-angle="180" />
  <LhCircleProgress :model-value="75" :start-angle="90" linecap="butt" />
</div>
</DemoBlock>

## Custom text and track color

`format` formats the default text; the default slot overrides the whole text; `trackColor` passes through the track stroke color (falls back to the `--lh-bg-color-disabled` token when not passed):

<DemoBlock title="Text and track">
<div class="demo-row">
  <LhCircleProgress :model-value="66" :format="(v) => `Completed ${v}%`" />
  <LhCircleProgress :model-value="42" track-color="#E4E7ED">
    <template #default="{ percentage }">Progress {{ percentage }}</template>
  </LhCircleProgress>
  <LhCircleProgress :model-value="55" :show-text="false" />
</div>
</DemoBlock>

## API

### CircleProgress Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| modelValue | Progress percentage 0-100 (controlled, defaults to 0, auto-clamped when out of range) | `number` | `0` |
| size | Ring size in px (diameter) | `number` | `120` |
| strokeWidth | Stroke width in px | `number` | `6` |
| color | Progress color: a single-color string or a gradient color array (an array of ≥2 items uses both ends as gradient endpoints) | `string \| string[]` | — |
| trackColor | Track color (falls back to the lh-circle-progress-track token when not passed) | `string` | — |
| clockwise | Clockwise (true by default) | `boolean` | `true` |
| startAngle | Start angle (degrees, 0 = 12 o'clock direction, clockwise being positive) | `number` | `0` |
| showText | Show the default percentage text | `boolean` | `true` |
| format | Text formatter (defaults to a rounded percentage sign) | `LhCircleProgressFormatter` | — |
| linecap | Stroke linecap shape (round by default) | `LhCircleProgressLinecap` | `'round'` |
| label | Accessible name | `string` | — |
| sx | sx quick-layout props | `LhSxProps` | — |

### CircleProgress Slots

| Slot | Description | Scoped props |
| --- | --- | --- |
| default | Overrides the default percentage text | `{ percentage: number }` |

### Accessibility

The root node is `role="progressbar"` with `aria-valuemin=0` / `aria-valuemax=100` / `aria-valuenow=<clamped percentage>`; `label` serves as the accessible name (recommended, and effectively required, when there is no visible text). The text container has `pointer-events: none` so it does not interfere with interaction.

<script setup lang="ts">
import { LhCircleProgress } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 24px;
  max-width: 480px;
}
</style>
