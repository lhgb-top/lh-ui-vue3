# بحث Search

صندوق البحث: غلاف بدلالة البحث لمُدخل input (الشكل + مفتاح البحث + الإلغاء). تشغيل
مُخفَّض (تُدمج الإدخالات المتعددة داخل النافذة في `update:modelValue` واحدة)، وحكم مفتاح
البحث (Enter / confirm-type في التطبيقات المصغّرة)، وأسماء الأصوات وإظهار/إخفاء مسح
تُستهلك بالكامل من المنطق النقي في `@lh-ui/share/core/search`؛ ويعيد زر المسح استخدام
النمط البصري `__clear` لمكوّن input.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي (كتابة مُخفَّضة + إرسال Enter)">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value" placeholder="يرجى إدخال كلمة مفتاحية" :aria-label="'البحث عن منتجات'" @search="onSearch" @clear="onClear">
    </LhSearch>
  </div>
  <p class="demo-note">القيمة الحالية: {{ value }}، تم الإرسال {{ times }} مرة ({{ last || 'لم يُرسَل بعد' }})</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const times = ref(0)
const last = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `أُرسل «${v}»`
}
function onClear() {
  last.value = 'تم المسح'
}
</script>

<template>
  <LhSearch v-model="value" placeholder="يرجى إدخال كلمة مفتاحية" @search="onSearch" @clear="onClear" />
</template>
```

## الشكل وزر الإلغاء

يستخدم `shape="square"` زوايا مربعة؛ ولا يُصوَّر زر الإلغاء إلا عند تمرير سلسلة غير فارغة
في `cancelText` (يُطلق النقر حدث `cancel`، وغالبًا ما يُقرَن في جانب الأعمال بإزالة التركيز
لطيّ لوحة المفاتيح).

<DemoBlock title="زوايا مربعة + زر إلغاء">
<div class="demo-row">
  <div class="search-demo-wrap">
    <LhSearch v-model="value2" shape="square" cancel-text="إلغاء" @cancel="onCancel">
    </LhSearch>
  </div>
  <p class="demo-note">{{ cancelTip }}</p>
</div>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value2 = ref('أحمر شفاه')
const cancelTip = ref('')
function onCancel() {
  cancelTip.value = 'تم النقر على إلغاء'
}
</script>
```

## التعطيل والقراءة فقط

لا يمكن التفاعل مع المعطَّل أو تركيزه؛ أما للقراءة فقط فيمكن تركيزه دون إدخال (ولا يُظهر
زر المسح في كلتا الحالتين).

```vue
<LhSearch model-value="كلمة ثابتة" disabled />
<LhSearch model-value="كلمة للقراءة فقط" readonly />
```

## الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| modelValue | كلمة البحث (مُتحكَّم بها، v-model) | `string` | `''` |
| placeholder | نص العنصر النائب | `string` | `''` |
| shape | الشكل | `"round" \| "square"` | `'round'` |
| clearable | إظهار زر المسح عند وجود قيمة | `boolean` | `true` |
| disabled | تعطيل | `boolean` | `false` |
| readonly | للقراءة فقط (قابل للتركيز دون إدخال) | `boolean` | `false` |
| maxLength | أقصى طول للإدخال | `number` | — |
| cancelText | نص زر الإلغاء (عدم التمرير / سلسلة فارغة = لا يُصوَّر) | `string` | — |
| ariaLabel | اسم إمكانية الوصول (عند عدم تمريره يُلجأ إلى placeholder / القيمة) | `string` | — |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

## الأحداث

| الحدث | الوصف | الحِمْل |
| --- | --- | --- |
| update:modelValue | تغيّر كلمة البحث (استدعاء بعد الدمج المُخفَّض؛ مسار كتابة v-model) | `value: string` |
| search | إرسال البحث (مفتاح Enter / مفتاح البحث في التطبيقات المصغّرة) | `value: string` |
| cancel | النقر على زر الإلغاء | — |
| clear | النقر على زر المسح (يُكتَب بعدها سلسلة فارغة) | — |
| focus | التركيز | — |
| blur | إزالة التركيز (يُدفَع قبله أي pending debounced value) | — |

## الفتحات

| الاسم | الوصف |
| --- | --- |
| prefix | منطقة البادئة (أيقونة البحث الافتراضية ⌕) |

## إمكانية الوصول

عند عدم تمرير `aria-label` للعنصر الجذري يُلجأ بالترتيب إلى `ariaLabel > placeholder > القيمة`؛
ويحمل زر المسح `aria-label="مسح"` مستقلًا؛ ولا يُكرَّر تصريح الاسم على عنصر الإدخال نفسه.

## الفروق بين الأطراف

- أطراف الويب الثلاثة: إرسال Enter + كتابة مُخفَّضة؛ ويستخدم uniapp / wxapp / alipay
  `confirm-type="search"` لمُدخل input الأصلي مع تعيين `bindconfirm` إلى حدث `search`
- ولا يُظهر زر المسح في التطبيقات المصغّرة الثلاثة في حالة القراءة فقط / التعطيل كذلك
  (اشتقاق متّسق عبر دالة نقية)

<script setup lang="ts">
import { ref } from 'vue'
import { LhSearch } from '@lh-ui/vue3'

const value = ref('')
const value2 = ref('أحمر شفاه')
const times = ref(0)
const last = ref('')
const cancelTip = ref('')

function onSearch(v: string) {
  times.value += 1
  last.value = `أُرسل «${v}»`
}
function onClear() {
  last.value = 'تم المسح'
}
function onCancel() {
  cancelTip.value = 'تم النقر على إلغاء'
}
</script>

