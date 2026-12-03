# Ellipsis اقتطاع النص

اقتطاع النص: أولوية لـ `line-clamp` في CSS متعدد الأسطر (عدد الأسطر مدفوع بمتغير CSS
`--lh-ellipsis-rows`)، بينما يمرّ اقتطاع `middle` من المنتصف عبر JS (`truncateMiddle`،
موحَّد عبر جميع الأطراف)؛ يخدم سيناريوهات «قابل للتوسعة / قابلة للطي، اقتطاع من المنتصف،
action مخصّص» (لا يزال الاقتطاع البحت يستخدم ellipsis لدى مكوّن Text).
يستهلك الاقتطاع وحسابات الحالة بالكامل المنطق النقي في `@lh-ui/share/core/ellipsis`.

## الاستخدام الأساسي

<DemoBlock title="اقتطاع سطر واحد / أسطر متعددة (CSS line-clamp)">
<div class="demo-row">
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui عائلة مكتبات مكوّنات متعددة الأطراف، بمعمارية سلالتين، وثمانية مستودعات'
</script>

<template>
  <LhEllipsis :content="longText" />
  <LhEllipsis :content="longText" :rows="2" />
</template>
```

## اقتطاع من المنتصف (middle)

يعمل `position="middle"` في سطر واحد فقط، ويمرّ عبر JS قاطعًا مع إبقاء طرفَي النص:

<DemoBlock title="اقتطاع من المنتصف">
<div class="demo-row">
  <LhEllipsis :content="longText" position="middle" />
</div>
</DemoBlock>

## قابل للتوسعة / قابل للطي

يُصوِّر `expandable` زر action؛ ويعني تمرير `expanded` أنه مُتحكَّم به (v-model)، ويُطلق النقر
كلاً من `change` / `clickAction` / `update:expanded`:

<DemoBlock title="توسعة وطي (غير مُتحكَّم به + نص action من حزمة اللغة)">
<div class="demo-row" style="max-width: 360px;">
  <LhEllipsis :content="longText" :rows="2" expandable />
</div>
</DemoBlock>

```vue
<LhEllipsis v-model:expanded="open" :content="longText" :rows="2" expandable @change="onChange" />
```

## واجهة برمجة تطبيقات Ellipsis

### خصائص Ellipsis

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | محتوى النص | `string` | — |
| rows | عدد الأسطر الظاهرة في حالة الطي (≥1، والقيم غير الصالحة تُعاملة كـ 1) | `number` | `1` |
| expandable | هل يمكن التوسعة (يُصوِّر action) | `boolean` | `false` |
| expanded | حالة التوسعة (مُتحكَّم بها؛ عند عدم تمريرها يُدار داخليًا) | `boolean` | — |
| actionText | نص action (عند عدم تمريره يُلجأ إلى حزمة اللغة ellipsis.expand/collapse) | `string` | — |
| position | موضع الاقتطاع (`end` / `middle`؛ middle في سطر واحد فقط) | `'end' \| 'middle'` | `'end'` |
| ellipsisLabel | اسم إمكانية الوصول (عند عدم تمريره يُؤخَذ من ملخص أول 40 محرفًا من المحتوى) | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### أحداث Ellipsis

| الحدث | الوصف | معاملات الاستدعاء |
| --- | --- | --- |
| update:expanded | تغيّر حالة التوسعة (كتابة المُتحكَّم به) | `expanded: boolean` |
| change | تغيّر حالة التوسعة (نقر action) | `expanded: boolean` |
| clickAction | نُقر action (في الوقت نفسه مع change) | — |

### إمكانية الوصول

عنصر action مستقل قابل للتركيز (`role="button"` + `tabindex="0"`،
يُطلق بالضغط على Enter / Space)، ويتزامن `aria-expanded` مع حالة التوسعة؛ ويأخذ العنصر الجذري
`aria-label` قيمة `ellipsisLabel` أو ملخص المحتوى.

<script setup lang="ts">
import { LhEllipsis } from '@lh-ui/vue3'

const longText = 'lh-ui عائلة مكتبات مكوّنات متعددة الأطراف، بمعمارية سلالتين، وثمانية مستودعات، وعشرة مواقع توثيق، وعشرة مستودعات في المجمل.'
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 360px;
}
</style>
