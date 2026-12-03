# توقيع Signature

مكوّن لوحة التوقيع اليدوي: صيغة موحَّدة عبر جميع الأطراف بـ canvas 2d، وتُمرَّر أحداث
pointer/touch عبر `toSignaturePoint` في `@lh-ui/share/core/signature` لتُطبَّع كإحداثيات
لوحة، ثم تُرسَم تزايريًا بواسطة `drawSmoothSegment` (استيفاء نقطة منتصف بمنحنى بيزير
التربيعي بين كل ثلاث نقاط متجاورة)، فلا تظهر كسور في الرسم. ويأخذ التراجع (undo)
لقطات الخطوط (`LhSignatureStroke[]`) كومةً، وبعد الإخراج تُعاد رسمة اللقطة عبر
`redrawSnapshot`. يدعم الممحاة، وخط الإرشاد الأساسي، ولون الخلفية، وحالة التعطيل،
وتلميح الحالة الفارغة.

## الاستخدام الأساسي

<DemoBlock title="توقيع أساسي">
<LhSignature />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSignature } from '@lh-ui/vue3'

const signatureRef = ref<InstanceType<typeof LhSignature>>()

function handleExport() {
  const dataUrl = signatureRef.value?.toDataURL('image/png')
  console.log(dataUrl)
}
</script>

<template>
  <LhSignature ref="signatureRef" @end="handleExport" />
</template>
```

## لون الخط / عرض الخط / لون الخلفية / خط الإرشاد

عند عدم تمرير `penColor` يُلجأ إلى الرمز الاحتياطي الداكن (لا يستطيع canvas تحليل متغيرات
CSS، فيُؤخَذ اللون الاحتياطي `#1D2129` للرمز `--lh-text-primary`)؛ وعند ضبط `backgroundColor`
تُملأ اللوحة بهذا اللون ويحمل التصدير النقطي الخلفية؛ ويرسم `guideline` خطًا متقطّعًا
أساسيًا عند ثلثَي ارتفاع اللوحة (2/3):

<DemoBlock title="تخصيص المظهر">
<div class="demo-column">
  <LhSignature pen-color="#D9393B" :line-width="4" />
  <LhSignature background-color="#F5F5F5" guideline :height="160" />
</div>
</DemoBlock>

```vue
<LhSignature pen-color="#D9393B" :line-width="4" />
<LhSignature background-color="#F5F5F5" guideline :height="160" />
```

## الممحاة والتراجع

يُفعّل `eraser` وضع الممحاة: **عند عدم ضبط `backgroundColor` يُمحى فورًا بحالة التركيب
`destination-out`؛ وعند ضبط `backgroundColor` تُعاد الرسم بالتغطية بلون الخلفية**
(كلتا الطريقتين مُسجَّلة في اللقطة، فيُتراجَع عنها بإخراج undo من الكومة). ويعطّل
`disabled` الرسم (إضافة المُعدِّل `--disabled`، وقطع أحداث المؤشّر عبر جدول الأنماط):

<DemoBlock title="ممحاة / تراجع / تفريغ">
<div class="demo-column">
  <LhSignature eraser />
</div>
</DemoBlock>

```vue
<LhSignature eraser />
```

استدعاء الطرق (`defineExpose` على `ref`): يُصدِّر `toDataURL(type, quality)` صورة نقطية،
و`clear()` يُفرّغ، و`undo()` يتراجع عن آخر خط، و`isEmpty()` يختبر الفراغ
(لقطة فارغة أو جميع وحدات البكسل بلون الخلفية).

## واجهة برمجة تطبيقات Signature

### خصائص Signature

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| penColor | لون الخط (عند عدم تمريره يُلجأ إلى الرمز الاحتياطي الداكن) | `string` | — |
| lineWidth | عرض الخط px | `number` | `3` |
| backgroundColor | لون الخلفية (عند ضبطه تُملأ اللوحة به، وتعيد الممحاة الرسم بالتغطية بلون الخلفية) | `string` | — |
| disabled | تعطيل الرسم | `boolean` | `false` |
| guideline | خط الإرشاد (خط متقطّع أساسي عند 2/3 اللوحة) | `boolean` | `false` |
| height | ارتفاع اللوحة px | `number` | `200` |
| eraser | وضع الممحاة (إزالة بـ destination-out، وعند ضبط backgroundColor تُعاد الرسم بالتغطية بلون الخلفية) | `boolean` | `false` |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### أحداث Signature

| الحدث | الوصف | معاملات الاستدعاء |
| --- | --- | --- |
| start | بدء خط (pointerdown) | — |
| signing | أثناء الرسم (pointermove)، يحمل نقطة الخط المطبَّعة | `(point: LhSignaturePoint)` |
| end | انتهاء خط (pointerup / pointercancel) | — |

### طرق Signature (defineExpose)

| الطريقة | الوصف | المعاملات |
| --- | --- | --- |
| toDataURL | تصدير صورة اللوحة النقطية (غلاف canvas.toDataURL) | `(type?: string, quality?: number) => string` |
| clear | تفريغ اللقطة واللوحة (إعادة رسم الخلفية / خط الإرشاد معًا) | — |
| undo | التراجع عن آخر خط (إخراج اللقطة من الكومة + إعادة الرسم) | — |
| isEmpty | هل اللوحة فارغة (لقطة فارغة أو جميع وحدات البكسل بلون الخلفية) | `() => boolean` |

### إمكانية الوصول

العنصر الجذري هو `role="img"`، والاسم القابل للوصول ثابت «لوحة التوقيع»؛ وتلميح الحالة
الفارغة (`__placeholder`) يحمل `pointer-events: none` و`aria-hidden` فلا يتداخل مع الرسم.

<script setup lang="ts">
import { LhSignature } from '@lh-ui/vue3'
</script>

<style scoped>
.demo-column {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 480px;
}
</style>
