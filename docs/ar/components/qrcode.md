# رمز QR Qrcode

مكوّن رمز QR (بصيغة SVG للويب): يُولِّد النص مصفوفة الوحدات عبر مُرمِّز JS نقي مطوَّر ذاتيًا
في `@lh-ui/share/core/qrcode` (`encodeQrcode`)، ثم يحوّله `qrcodeToSvgPath` إلى سلسلة
مسارات الوحدات الداكنة تُصوَّر داخل `<svg>`. **المُرمِّز مطوَّر ذاتيًا كـ JS نقي، دون أي
تبعيات خارجية، ويدعم v1-40 بالكامل** (النمط البايتي، والصينية UTF-8، وأربع درجات لتصحيح
الخطأ، واختيار القناع الأمثل تلقائيًا). يدعم تمرير درجة تصحيح الخطأ والإصدار والمنطقة
الصامتة، وتخصيص اللون / الحجم؛ وتُتراجَع قيمة `value` الفارغة والنصوص التي تتجاوز السعة إلى
حالة فراغ (دون تصيير svg، مع تسجيل `console.warn`)، فلا تظهر أخطاء الترميز أبدًا في طبقة التصيير.

الحد الفاصل مع `Watermark`: `Watermark` يضع علامة مائية على الصفحة (والعلامة المائية QR
ه قدرته الفرعية)؛ بينما `Qrcode` مكوّن عرض رمز QR مستقل بحت، دون أحداث أو فتحات،
يستهلك الخصائص فقط.

## الاستخدام الأساسي

`value` هو النص المُرمَّز (UTF-8، يدعم الصينية)؛ ويتحكم `size` بحجم التصيير بالبكسل
(الافتراضي 120، ويتبع viewBox التكبير/التصغير وفق عدد الوحدات + المنطقة الصامتة بنفس
النسبة، فلا يتشوّه عند أي حجم):

<DemoBlock title="الاستخدام الأساسي">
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

## درجة تصحيح الخطأ

أربع درجات لـ `level` (`L` 7% / `M` 15% / `Q` 25% / `H` 30% تحمّل للأخطاء)، وكلما ارتفعت
الدرجة ازدادت كثافة المصفوفة للنص نفسه؛ ويُقترح `M` (الافتراضي) لسيناريوهات المسح،
و`H` للملصقات / التغليف عُرضة للتلف:

<DemoBlock title="درجة تصحيح الخطأ">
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

يمكن تمرير `version` (1-40، والافتراضي 0 = اختيار أصغر إصدار يتّسع تلقائيًا) و`margin`
(عدد وحدات المنطقة الصامتة، الافتراضي 4 وهو الحد الأدنى للتعرّف عند المسح) مباشرة إلى
المُرمِّز؛ ويُستحسن الإبقاء على 4 فأكثر في التخطيطات المحاطة.

## لون وحجم مخصّصان

يتجاوز `color` لون وحدات المقدمة (عند عدم تمريره يُلجأ إلى الرمز `--lh-text-primary` /
الداكن افتراضيًا)، ويرسم `bgColor` مستطيل الخلفية (عند عدم تمريره تكون شفافة وتتبع
رمز جدول الأنماط `--lh-bg-color`):

<DemoBlock title="اللون والحجم">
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

## واجهة برمجة تطبيقات Qrcode

### خصائص Qrcode

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | النص المُرمَّز (UTF-8 يدعم الصينية؛ والقيمة الفارغة تُصوَّر كحالة فراغ) | `string` | `''` |
| level | درجة تصحيح الخطأ (L 7% / M 15% / Q 25% / H 30% تحمّل للأخطاء) | `'L' \| 'M' \| 'Q' \| 'H'` | `'M'` |
| version | الإصدار 1-40؛ 0 = اختيار أصغر إصدار يتّسع تلقائيًا | `number` | `0` |
| margin | عدد وحدات المنطقة الصامتة (الافتراضي 4، أدنى قيمة في المواصفات) | `number` | `4` |
| color | لون وحدات المقدمة (عند عدم تمريره يُلجأ إلى رمز lh-qrcode / الداكن افتراضيًا) | `string` | — |
| bgColor | لون الخلفية (عند عدم تمريره لا يُرسم مستطيل خلفية، ويُتبع رمز جدول الأنماط) | `string` | — |
| size | حجم التصيير بالبكسل | `number` | `120` |
| label | اسم إمكانية الوصول | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### إمكانية الوصول

- العنصر الجذري هو `role="img"`، والاسم القابل للوصول الافتراضي «رمز QR»، ويمكن تجاوزه بـ `label`
- الحالة الفارغة (`value` فارغ / تجاوز السعة) لا تُصوِّر svg، فلا تبقى عقد في DOM
- عند فشل الترميز يُسجَّل `console.warn` وتُتَّخذ الحالة الفارغة كبديل، دون رمي خطأ

**المُرمِّز مطوَّر ذاتيًا كـ JS نقي، دون أي تبعيات خارجية، ويدعم v1-40 بالكامل.**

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
