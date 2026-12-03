# Highlight تمييز النص

تمييز الكلمات المفتاحية: يُقطَع المحتوى وفق الكلمات المفتاحية إلى نص عادي وأجزاء مطابقة
(`splitByKeywords`)، ويُصوَّر الجزء المطابق كـ `<mark class="lh-highlight__mark">`؛
وتتمّ كلٌّ من المطابقة بعدمييز حجم الأحرف (افتراضيًا)، وأطول مطابقة للكلمات المتداخلة،
وهروب محارف التعبيرات النظامية (تُعامل الكلمة المفتاحية كنص حرفي) داخل المنطق النقي في
`@lh-ui/share/core/highlight` دون أي تفرّق بصري. عند عدم وجود أي مطابقة في النص بالكامل
يُضاف المُعدِّل `lh-highlight--plain` إلى العنصر الجذري.

## الاستخدام الأساسي

<DemoBlock title="تمييز بكلمة مفتاحية واحدة / كلمات متعددة">
<div class="demo-row">
  <LhHighlight :content="content" keywords="متعدد الأطراف" />
  <LhHighlight :content="content" :keywords="['سلالتان', 'ثمانية مستودعات']" />
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui عائلة مكتبات مكوّنات متعددة الأطراف، بمعمارية سلالتين، وثمانية مستودعات'
</script>

<template>
  <LhHighlight :content="content" keywords="متعدد الأطراف" />
  <LhHighlight :content="content" :keywords="['سلالتان', 'ثمانية مستودعات']" />
</template>
```

## حساسية حالة الأحرف

المطابلة الافتراضية لا تميّز حالة الأحرف (يُخرَج النص المطابق كما هو)؛ وعند تفعيل `caseSensitive`
تتم المطابقة الدقيقة فقط:

<DemoBlock title="حساسية حالة الأحرف">
<div class="demo-row">
  <LhHighlight content="LH-UI مكتبة مكوّنات متعددة الأطراف lh-ui" keywords="lh-ui" />
  <LhHighlight content="LH-UI مكتبة مكوّنات متعددة الأطراف lh-ui" keywords="lh-ui" case-sensitive />
</div>
</DemoBlock>

## اقتطاع المحتوى

عند `maxLength > 0` يُقتطَع المحتوى أولًا (مع إلحاق `…`) ثم يُقطَّع، فيبقى موضع علامة الحذف
ثابتًا ولا ينحرف مع توزيع الكلمات المفتاحية:

<DemoBlock title="اقتطاع maxLength">
<div class="demo-row">
  <LhHighlight :content="content" keywords="متعدد الأطراف" :max-length="10" />
</div>
</DemoBlock>

## نمط مخصّص للجزء المطابق

يُمرَّران `highlightClass` / `highlightStyle` إلى كل `mark`:

<DemoBlock title="اسم الصنف والنمط المضمَّن">
<div class="demo-row">
  <LhHighlight
    :content="content"
    keywords="متعدد الأطراف"
    highlight-class="custom-mark"
    highlight-style="text-decoration: underline;"
  />
</div>
</DemoBlock>

## فتحة النطاق

تتلقّى فتحة `highlight` المعاملات `{ keyword, index, segment }` لتصيير مخصّص
للجزء المطابق (بديلًا عن نص mark الافتراضي):

<DemoBlock title="فتحة نطاق highlight">
<div class="demo-row">
  <LhHighlight :content="content" :keywords="['سلالتان', 'ثمانية مستودعات']">
    <template #highlight="{ keyword, index }">
      <b class="custom-hit">[{{ index }}]{{ keyword }}</b>
    </template>
  </LhHighlight>
</div>
</DemoBlock>

```vue
<LhHighlight :content="content" keywords="متعدد الأطراف">
  <template #highlight="{ keyword, index, segment }">
    <b>{{ index }}: {{ keyword }} ({{ segment.text }})</b>
  </template>
</LhHighlight>
```

## واجهة برمجة تطبيقات Highlight

### خصائص Highlight

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | محتوى النص (مطلوب) | `string` | — |
| keywords | الكلمات المفتاحية للتمييز (واحدة أو أكثر؛ عند التداخل في الموضع نفسه تُختار الأطول) | `string \| string[]` | — |
| caseSensitive | حساسية حالة الأحرف (المطابقة الافتراضية لا تميّز) | `boolean` | `false` |
| highlightClass | اسم الصنف الملحق بـ mark | `string` | — |
| highlightStyle | سلسلة النمط المضمَّن لـ mark | `string` | — |
| maxLength | الطول الأقصى للمحتوى (>0 يقتطع ويلحق `…` ثم يُقطِّع) | `number` | — |
| highlightLabel | اسم إمكانية الوصول (عند عدم تمريره يُؤخَذ من ملخص أول 40 محرفًا) | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### فتحات Highlight

| الفتحة | الوصف | معاملات النطاق |
| --- | --- | --- |
| highlight | تصيير مخصّص للجزء المطابق (بديل عن نص mark الافتراضي) | `{ keyword: string, index: number, segment: LhHighlightSegment }` |

### إمكانية الوصول

يأخذ العنصر الجذري `aria-label` قيمة `highlightLabel` أو ملخص أول 40 محرفًا من المحتوى؛
والجزء المطابق هو عنصر `<mark>` دلالي.

<script setup lang="ts">
import { LhHighlight } from '@lh-ui/vue3'

const content = 'lh-ui عائلة مكتبات مكوّنات متعددة الأطراف، بمعمارية سلالتين، وثمانية مستودعات، وعشرة مواقع توثيق'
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
