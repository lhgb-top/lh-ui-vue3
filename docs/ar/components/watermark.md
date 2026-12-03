# علامة مائية Watermark

علامة مائية: تُولَّد الوحدة (tile) كـ dataURL مُنتَج عبر canvas خارج الشاشة ثم تُبلَّط
كصورة خلفية فوق المحتوى المحمي (`pointer-events:none` + منع التحديد). صيغتان: نصّية
ومصوّرة؛ ويحمل طرف H5 أداة MutationObserver لمنع العبث ذاتيّ الاستشفاء. حسابات تبليل
الوحدة (`computeWatermarkTile`) وأحكام التصيير تُستهلك بالكامل من المنطق النقي في
`@lh-ui/share/core/watermark`.

## الاستخدام الأساسي

<DemoBlock title="علامة مائية نصية (أسطر متعددة مفصولة بـ \\n)">
<div class="demo-row">
  <LhWatermark content="عائلة lh-ui\n2026-11-14" :font-size="16" :gap-x="120">
    <div class="watermark-demo-content">
      <p>محتوى محمي: أدرج صورًا أو نصوصًا أو أي كتلة عمل.</p>
      <p class="demo-note">تُتراكب العلامة المائية فوق هذه المنطقة دون إعاقة التفاعل.</p>
    </div>
  </LhWatermark>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhWatermark } from '@lh-ui/vue3'
</script>

<template>
  <LhWatermark content="عائلة lh-ui" :font-size="16" :gap-x="120">
    <div>محتوى محمي</div>
  </LhWatermark>
</script>
```

## علامة مائية مصوّرة وملء الشاشة

تتقدّم `image` على `content`؛ وتُغطي `fullscreen` منفذ العرض (تموضع ثابت fixed):

```vue
<LhWatermark image="/logo.png" :opacity="0.2" fullscreen />
```

## واجهة برمجة تطبيقات Watermark

### خصائص Watermark

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | نص العلامة المائية (أسطر متعددة مفصولة بـ `\n`)؛ يعمل عند عدم تمرير image | `string` | — |
| image | عنوان صورة العلامة المائية؛ عند تمريرها تتقدّم على content | `string` | — |
| opacity | عدم الشفافية الإجمالية (0-1) | `number` | `0.15` |
| rotate | زاوية دوران الوحدة tile | `number` | `-22` |
| gapX | التباعد الأفقي px | `number` | `100` |
| gapY | التباعد العمودي px (عند عدم تمريره يُلجأ إلى gapX) | `number` | — |
| fontSize | حجم خط النص px (عند عدم تمريره يُلجأ إلى رمز watermark.fontSize) | `number` | `14` |
| fontColor | لون النص (عند عدم تمريره يُلجأ إلى رمز color.text.primary) | `string` | — |
| zIndex | طبقة العلامة المائية z-index (عند عدم تمريره يُلجأ إلى zIndex.normal) | `number` | `100` |
| fullscreen | true تغطية ملء الشاشة؛ false تموضع مطلق بالنسبة لأقرب أب موضوع | `boolean` | `false` |
| disabled | إيقاف العلامة المائية (عدم تصيير طبقة العلامة المائية) | `boolean` | `false` |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### فتحات Watermark

| الاسم | الوصف |
| --- | --- |
| default | المحتوى المحمي (تتراكب العلامة المائية فوقه) |

### إمكانية الوصول

طبقة العلامة المائية `aria-hidden="true"`؛ والعنصر الجذري `aria-label="علامة مائية"`.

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
