# معاينة الصورة ImagePreview

مكوّن معاينة الصورة ملء الشاشة (شكل مرسوم ذاتيًا للويب): عنصر جذري`Teleport` إلى قناع ظلّ في
`body`، ويُدار الفهرس عبر `v-model` مُتحكَّم به (`-1` / عدم التمرير = مغلق)، ويدعم التنقّل
الحلقي بين الصفحات، ومؤشّر الفهرس، والتكبير بعجلة الفأرة، والسحب للانزياح في حالة التكبير،
والتنقّل بالانزلاق الأفقي في الحجم الأصلي، والتشغيل بلوحة المفاتيح. تتمّ حسابات الفهرس،
وتثبيت التكبير، وحدود الانزياح، والنصوص ووسوم إمكانية الوصول بالكامل بواسطة المنطق النقي
في `@lh-ui/share/core/image-preview`
(`resolveImagePreviewIndex` / `clampScale` / `clampPan` / `getImagePreviewIndexText`)،
ولا يكتب هذا المكوّن سوى الغراء التفاعلي وربط الإيماءات.

الحد الفاصل مع عارض `Image` المدمج: `preview` + `preview-src-list` لدى `Image` هي صيغة
مدمجة خفيفة لـ «انقر الصورة لتشاهد» (تكبير / تدوير عبر أزرار شريط الأدوات، دون فهرس `v-model`)؛
بينما `ImagePreview` طبقة معاينة مستقلة مُتحكَّم بها تحتفظ بقائمة الصور والفهرس الحالي بنفسها،
وتناسب السيناريوهات التي «لا تُصوَّر فيها الصورة على الصفحة» كالقوائم والشلالات.
لا يعتمد أيٌّ منهما على الآخر، فيُختار بحسب السيناريو، ويمكن أيضًا استبدال مدخل المعاينة في
`Image` بـ `ImagePreview` (مع تولّيك `@click` و`images`).

## الاستخدام الأساسي

صيغتان للتشغيل: ربط `v-model` بالفهرس (حالة خارجية تتحكم بالفتح والإغلاق)، أو استدعاء
`open()` / `close()` عبر `ref` (حالة داخلية للمكوّن كحل احتياطي، وتعمل أيضًا عند عدم الربط).

<DemoBlock title="فهرس مُتحكَّم به">
<div class="demo-row">
  <LhButton size="small" @click="index = 0">فتح الصورة الأولى</LhButton>
  <LhButton size="small" @click="index = 2">فتح الصورة الثالثة</LhButton>
</div>
<LhImagePreview v-model="index" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

// -1 / عدم التمرير = مغلق؛ >= 0 هو الفهرس الحالي
const index = ref(-1)
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="index = 0">فتح الصورة الأولى</LhButton>
  <LhImagePreview v-model="index" :images="images" />
</template>
```

<DemoBlock title="استدعاء الطرق">
<div class="demo-row">
  <LhButton size="small" @click="preview?.open(0)">الطريقة open(0)</LhButton>
  <LhButton size="small" @click="preview?.open(2)">الطريقة open(2)</LhButton>
</div>
<LhImagePreview ref="preview" :images="images" />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<template>
  <LhButton size="small" @click="preview?.open(0)">الطريقة open(0)</LhButton>
  <LhImagePreview ref="preview" :images="images" />
</template>
```

## الإيماءات ولوحة المفاتيح

- **التكبير بعجلة الفأرة**: تمرير العجلة فوق الصورة يكبّرها (دون الحاجة إلى مفتاح Ctrl)،
  ضمن النطاق `minZoom`–`maxZoom` (الافتراضي 1–3)، مع التثبيت بواسطة `clampScale`
- **الانزياح بالسحب**: عندما يكون `scale > 1` يُسحب ويُزاح المنظر، ويتكفّل `clampPan` بحدود
  الانزياح (دون ظهور حواف سوداء)؛ وبعد الإفلات يرتد وفق `swipeDuration`
- **التنقّل بالانزلاق الأفقي**: عندما يكون `scale == 1` يؤدي الانزلاق الأفقي لأكثر من 50px
  إلى التبديل إلى الصورة السابقة / التالية، وتُخفى أزرار التنقّل تلقائيًا على الشاشات الضيقة
  (≤768px) لتتولّى الإيماءات
- **لوحة المفاتيح**: أثناء الفتح ينتقل مفتاحا الأسهم بين الصفحات ويُغلق `Escape`
  (مراقبة على مستوى النافذة، ويعمل حتى لو لم يكن التركيز داخل المكوّن)
- يمكن إيقاف الإغلاق عند النقر على القناع عبر `closeOnPressOverlay`

<DemoBlock title="حلقي وغير حلقي">
<div class="demo-row">
  <LhButton size="small" @click="loopIndex = 0">فتح (حلقي)</LhButton>
  <LhButton size="small" @click="noloopIndex = 0">فتح (غير حلقي)</LhButton>
</div>
<LhImagePreview v-model="loopIndex" :images="images" />
<LhImagePreview v-model="noloopIndex" :images="images" :loop="false" />
</DemoBlock>

```vue
<LhImagePreview v-model="index" :images="images" :loop="false" :max-zoom="5" />
```

## واجهة برمجة تطبيقات ImagePreview

### خصائص ImagePreview

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| images | قائمة عناوين الصور (تُفلتر القيم الفارغة تلقائيًا) | `string[]` | — |
| modelValue | الفهرس الحالي (مُتحكَّم به؛ -1 أو عدم تمرير = مغلق) | `number` | — |
| loop | تنقّل حلقي (الافتراضي true) | `boolean` | `true` |
| showIndex | إظهار مؤشّر الفهرس (الافتراضي true) | `boolean` | `true` |
| swipeDuration | مدة حركة الانزلاق ms (الافتراضي 300) | `number` | `300` |
| closeOnPressOverlay | الإغلاق عند النقر على القناع (الافتراضي true) | `boolean` | `true` |
| showClose | إظهار زر الإغلاق على سطح المكتب (الافتراضي true) | `boolean` | `true` |
| minZoom | الحد الأدنى للتكبير (الافتراضي 1) | `number` | `1` |
| maxZoom | الحد الأقصى للتكبير (الافتراضي 3) | `number` | `3` |
| label | اسم إمكانية الوصول (الافتراضي «معاينة الصورة الصورة i / N») | `string` | — |

### أحداث ImagePreview

| الحدث | الوصف | معاملات الاستدعاء |
| --- | --- | --- |
| update:modelValue | كتابة الفهرس الحالي (شامل الحالة المغلقة `-1`) | `(index: number)` |
| change | يُطلق عند تبديل الفهرس بتفاعل المستخدم (فتح / سابقة / تالية / انزلاق / لوحة المفاتيح) | `(index: number)` |
| close | يُطلق عند الإغلاق | — |

### طرق ImagePreview

يمكن استدعاء الطرق المكشوفة بواسطة المكوّن عبر `ref`:

| الطريقة | الوصف | المعاملات |
| --- | --- | --- |
| open | فتح المعاينة (يُطبَّع الفهرس عبر core: التفاف حلقي بالنمط، وتثبيت عند الحدود لغير الحلقي؛ الافتراضي 0) | `(index?: number)` |
| close | إغلاق المعاينة (ضبط الفهرس على `-1` وإطلاق `close`) | — |

### إمكانية الوصول

- العنصر الجذري هو `role="dialog"` + `aria-modal="true"`، والاسم القابل للوصول الافتراضي
  «معاينة الصورة الصورة i / N»، ويمكن تجاوزه بـ `label`
- جميع أزرار الإغلاق والتنقّل تحمل `aria-label` (إغلاق / سابقة / تالية)
- قابلية الوصول بلوحة المفاتيح: الأسهم للتنقّل و`Escape` للإغلاق، دون الحاجة إلى تركيز داخل المكوّن
- لا تُصوَّر الصور في الحالة المغلقة (`v-if`)، فلا تبقى عقد وسائط في DOM

<script setup lang="ts">
import { ref } from 'vue'
import { LhImagePreview } from '@lh-ui/vue3'

const index = ref(-1)
const loopIndex = ref(-1)
const noloopIndex = ref(-1)
const preview = ref<InstanceType<typeof LhImagePreview>>()
const images = [
  'https://picsum.photos/900/600?random=1',
  'https://picsum.photos/900/600?random=2',
  'https://picsum.photos/900/600?random=3',
]
</script>

<style scoped>
.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  max-width: 480px;
  margin-bottom: 12px;
}
</style>
