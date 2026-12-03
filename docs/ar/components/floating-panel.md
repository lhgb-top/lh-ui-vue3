# لوحة عائمة FloatingPanel

لوحة عائمة سفلية ثابتة fixed: تدعم نقاط الإرساء (`anchors`) قيمًا عددية px وسلاسل `'نسبة مئوية'`
(محسوبة وفق ارتفاع منفذ العرض)، مع سحب متتبّع لإيماءة اليد في الرأس / منطقة المحتوى
(`contentDraggable`) (`computeDragHeight` + تعطيل الانتقال أثناء `--dragging`)، والالتقاط
عند أقرب نقطة إرساء عند الإفلات (`resolveSnapIndex`). يدعم فهرس الدرجة `modelValue` مُتحكَّمًا
به، وعند عدم التحكم يرجع إلى الحالة الداخلية.

## الاستخدام الأساسي

نقاط الإرساء الافتراضية `[60, '40%']` (تُحسب 40% وفق ارتفاع منفذ العرض)، ويلتقط مقبض السحب
بين أدنى درجة وأعلاها:

<DemoBlock title="لوحة عائمة أساسية">
<LhFloatingPanel>
  <div class="panel-body">محتوى اللوحة: اسحب للتوسيع حتى 40% من ارتفاع منفذ العرض</div>
</LhFloatingPanel>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhFloatingPanel } from '@lh-ui/vue3'

// غير مُتحكَّم به: تُدار الدرجة داخليًا، ويستقبل استدعاء change فهرس الدرجة
const anchorIndex = ref(0)
</script>

<template>
  <LhFloatingPanel @change="(i) => (anchorIndex = i)">
    <div>محتوى اللوحة</div>
  </LhFloatingPanel>
</template>
```

## درجة مُتحكَّم بها (v-model)

يمرير `modelValue` يعني التحكم الكامل: عند إفلات السحب لا يُطلق سوى `update:modelValue` / `change`،
وتتحكم الجهة المستخدمة في الدرجة؛ وإن لم تقم بالتحديث ترتد اللوحة إلى الدرجة الحالية:

<DemoBlock title="درجة مُتحكَّم بها">
<LhFloatingPanel :model-value="1">
  <div class="panel-body">الدرجة الثانية حاليًا (40% من ارتفاع منفذ العرض)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel v-model="anchorIndex" :anchors="[60, '40%']" />
```

## نقاط إرساء مخصّصة

يمكن خلط القيم العددية والنسب المئوية، مع التحويل والترتيب التصاعدي وإزالة التكرار تلقائيًا:

<DemoBlock title="نقاط إرساء مخصّصة">
<LhFloatingPanel :anchors="[80, '30%', '70%']">
  <div class="panel-body">ثلاث درجات إرساء: 80px / 30% / 70% من ارتفاع منفذ العرض</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :anchors="[80, '30%', '70%']" />
```

## فتحة الرأس وخيارات الضبط

تتجاوز فتحة `header` المقبض الافتراضي (ولا تزال إيماءة السحب فعّالة في الرأس)؛ وعند
`contentDraggable=false` يكون السحب من الرأس فقط بينما تتمرّر منطقة المحتوى بشكل طبيعي؛
ويعني `safeAreaInsetBottom=false` إزالة المساحة الآمنة السفلية؛
ويعطّل `disabled` السحب:

<DemoBlock title="رأس مخصّص">
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">اسحبني للتوسيع</div>
  </template>
  <div class="panel-body">السحب من الرأس فقط (content-draggable=false)</div>
</LhFloatingPanel>
</DemoBlock>

```vue
<LhFloatingPanel :content-draggable="false">
  <template #header>
    <div class="custom-handle">اسحبني للتوسيع</div>
  </template>
  <div>المحتوى</div>
</LhFloatingPanel>
```

## واجهة برمجة تطبيقات FloatingPanel

### خصائص FloatingPanel

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| anchors | مصفوفة ارتفاعات الالتقاط (قيمة عددية px أو سلسلة 'نسبة مئوية'، مع التحويل والترتيب التصاعدي وإزالة التكرار تلقائيًا) | `(number \| string)[]` | `[60, '40%']` |
| modelValue | فهرس درجة الالتقاط الحالية (مُتحكَّم به؛ عند عدم تمريره يُلجأ إلى الحالة الداخلية) | `number` | — |
| contentDraggable | إمكانية سحب منطقة المحتوى (عند false يكون السحب من الرأس فقط) | `boolean` | `true` |
| safeAreaInsetBottom | المساحة الآمنة السفلية (إضافة المُعدِّل `--safe-area`) | `boolean` | `true` |
| disabled | تعطيل السحب | `boolean` | `false` |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### أحداث FloatingPanel

| الحدث | الوصف | معاملات الاستدعاء |
| --- | --- | --- |
| update:modelValue | تغيّر درجة الالتقاط (مرتبطة بـ v-model) | `(index: number)` |
| change | تغيّر الدرجة بعد الالتقاط عند الإفلات | `(anchorIndex: number)` |
| heightChange | تغيّر ارتفاع اللوحة (كلٌّ من تتبّع السحب والالتقاط) | `(height: number)` |

### فتحات FloatingPanel

| الفتحة | الوصف | معاملات النطاق |
| --- | --- | --- |
| header | منطقة مقبض السحب (تُصوِّر افتراضيًا شريط مؤشّر `__handle`، وإيماءة السحب مرتبطة دائمًا بالرأس) | — |
| default | محتوى اللوحة | — |

### إمكانية الوصول

يُولَّد `aria-label` للعنصر الجذري بواسطة `getFloatingPanelAria` (مع تفضيل القيمة المخصّصة، وإلا
«لوحة عائمة الدرجة i / N»)؛ وعند `disabled` يُضاف المُعدِّل `--disabled` لقطع أحداث المؤشّر.

<script setup lang="ts">
import { LhFloatingPanel } from '@lh-ui/vue3'
</script>

<style scoped>
.panel-body {
  padding: 12px 16px;
  color: var(--lh-text-primary, #1D2129);
}
.custom-handle {
  padding: 8px 16px;
  font-size: 13px;
  color: var(--lh-text-secondary, #4E5969);
}
</style>
