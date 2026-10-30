# قائمة الوصف Descriptions

يُستخدم `LhDescriptions` لعرض قائمة خصائص كائن ما، ويدعم عدد الأعمدة وامتداد الأعمدة ووضع الحدود.

## الاستخدام الأساسي

<DemoBlock title="عنوان + قائمة عناصر">
  <LhDescriptions
    title="سجل القطعة"
    :column="2"
    :items="[
      { label: 'الاسم', value: 'مزهرية الخزف الأزرق بنقش أغصان اللوتس' },
      { label: 'الحقبة', value: 'عهد يونغلي (سلالة مينغ)' },
      { label: 'الفئة', value: 'خزف' },
      { label: 'الدرجة', value: 'قطعة أثرية من الدرجة الأولى' },
    ]"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
import { LhDescriptions } from '@lh-ui/vue3'
</script>

<template>
  <LhDescriptions
    title="سجل القطعة"
    :column="2"
    :items="[
      { label: 'الاسم', value: 'مزهرية الخزف الأزرق بنقش أغصان اللوتس' },
      { label: 'الحقبة', value: 'عهد يونغلي (سلالة مينغ)' },
      { label: 'الفئة', value: 'خزف' },
      { label: 'الدرجة', value: 'قطعة أثرية من الدرجة الأولى' },
    ]"
  />
</template>
```

```vue options
<script>
import { LhDescriptions } from '@lh-ui/vue3'

export default {
  components: { LhDescriptions },
}
</script>

<template>
  <LhDescriptions
    title="سجل القطعة"
    :column="2"
    :items="[
      { label: 'الاسم', value: 'مزهرية الخزف الأزرق بنقش أغصان اللوتس' },
      { label: 'الحقبة', value: 'عهد يونغلي (سلالة مينغ)' },
      { label: 'الفئة', value: 'خزف' },
      { label: 'الدرجة', value: 'قطعة أثرية من الدرجة الأولى' },
    ]"
  />
</template>
```

## عدد الأعمدة وامتدادها

<DemoBlock title="يتحكم column بعدد الأعمدة في كل صف، ويتحكم span للعنصر في امتداده عبر الأعمدة">
  <LhDescriptions
    :column="3"
    :items="[
      { label: 'الاسم', value: 'لوحة ألف ميل من الجبال والأنهار', span: 2 },
      { label: 'الحقبة', value: 'سلالة سونغ الشمالية' },
      { label: 'المؤلف', value: 'وانغ شيمينغ' },
      { label: 'المادة', value: 'ألوان مائية على حرير' },
      { label: 'مكان الحفظ', value: 'متحف القصر ببكين' },
    ]"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhDescriptions
    :column="3"
    :items="[
      { label: 'الاسم', value: 'لوحة ألف ميل من الجبال والأنهار', span: 2 },
      { label: 'الحقبة', value: 'سلالة سونغ الشمالية' },
      { label: 'المؤلف', value: 'وانغ شيمينغ' },
      { label: 'المادة', value: 'ألوان مائية على حرير' },
      { label: 'مكان الحفظ', value: 'متحف القصر ببكين' },
    ]"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhDescriptions
    :column="3"
    :items="[
      { label: 'الاسم', value: 'لوحة ألف ميل من الجبال والأنهار', span: 2 },
      { label: 'الحقبة', value: 'سلالة سونغ الشمالية' },
      { label: 'المؤلف', value: 'وانغ شيمينغ' },
      { label: 'المادة', value: 'ألوان مائية على حرير' },
      { label: 'مكان الحفظ', value: 'متحف القصر ببكين' },
    ]"
  />
</template>
```

عندما يتجاوز span العرض المتبقي في الصف الحالي يُضبَط تلقائيًا؛ وإذا كان الصف الأخير غير مكتمل يُملَأ تلقائيًا.

## وضع الحدود

<DemoBlock title="يعرض border حدود الجدول">
  <LhDescriptions
    :column="2"
    border
    :items="[
      { label: 'الاسم', value: 'مقدمة جناح الأوركيد (لانتنغشو)' },
      { label: 'المؤلف', value: 'وانغ شيتشه' },
      { label: 'الحقبة', value: 'سلالة جين الشرقية' },
      { label: 'نمط الخط', value: 'خط الجري (شينغشو)' },
    ]"
  />
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhDescriptions
    :column="2"
    border
    :items="[
      { label: 'الاسم', value: 'مقدمة جناح الأوركيد (لانتنغشو)' },
      { label: 'المؤلف', value: 'وانغ شيتشه' },
      { label: 'الحقبة', value: 'سلالة جين الشرقية' },
      { label: 'نمط الخط', value: 'خط الجري (شينغشو)' },
    ]"
  />
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhDescriptions
    :column="2"
    border
    :items="[
      { label: 'الاسم', value: 'مقدمة جناح الأوركيد (لانتنغشو)' },
      { label: 'المؤلف', value: 'وانغ شيتشه' },
      { label: 'الحقبة', value: 'سلالة جين الشرقية' },
      { label: 'نمط الخط', value: 'خط الجري (شينغشو)' },
    ]"
  />
</template>
```

## محتوى مخصص

يمكن استبدال محتوى العنصر عبر الفتحة المُحدَّدة النطاق `item-<index>`.

<DemoBlock title="فتحة مُحدَّدة النطاق">
  <LhDescriptions
    :column="1"
    :items="[
      { label: 'الحالة', value: 'قيد التقدّم' },
      { label: 'التقدّم', value: '' },
    ]"
  >
    <template #item-1="{ item }">
      <LhProgress :percentage="66" />
    </template>
  </LhDescriptions>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <!-- استبدال عنصر «التقدّم» عبر الفتحة #item-1 -->
  <LhDescriptions
    :column="1"
    :items="[
      { label: 'الحالة', value: 'قيد التقدّم' },
      { label: 'التقدّم', value: '' },
    ]"
  >
    <template #item-1="{ item }">
      <LhProgress :percentage="66" />
    </template>
  </LhDescriptions>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <!-- استبدال عنصر «التقدّم» عبر الفتحة #item-1 -->
  <LhDescriptions
    :column="1"
    :items="[
      { label: 'الحالة', value: 'قيد التقدّم' },
      { label: 'التقدّم', value: '' },
    ]"
  >
    <template #item-1="{ item }">
      <LhProgress :percentage="66" />
    </template>
  </LhDescriptions>
</template>
```

## التدويل

يمكن تحقيق التدويل لعلامات عناصر القائمة ومضامينها عبر `LhConfigProvider` مع حزمة اللغة.

<DemoBlock title="التدويل">
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhDescriptions
      :title="locale === 'zh-CN' ? '藏品档案' : 'Collection Archive'"
      :column="2"
      :items="[
        { label: locale === 'zh-CN' ? '名称' : 'Name', value: 'مزهرية الخزف الأزرق بنقش أغصان اللوتس' },
        { label: locale === 'zh-CN' ? '年代' : 'Period', value: 'عهد يونغلي (سلالة مينغ)' },
      ]"
    />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhConfigProvider, LhDescriptions, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

const locale = ref('zh-CN')
</script>

<template>
  <!-- تبديل حزمة اللغة عبر ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhDescriptions
      :title="locale === 'zh-CN' ? '藏品档案' : 'Collection Archive'"
      :column="2"
      :items="[
        { label: locale === 'zh-CN' ? '名称' : 'Name', value: 'مزهرية الخزف الأزرق بنقش أغصان اللوتس' },
        { label: locale === 'zh-CN' ? '年代' : 'Period', value: 'عهد يونغلي (سلالة مينغ)' },
      ]"
    />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

```vue options
<script>
import { LhConfigProvider, LhDescriptions, LhButton } from '@lh-ui/vue3'
import { zhCN } from '@lh-ui/vue3'
import { enUS } from '@lh-ui/vue3'

export default {
  components: { LhConfigProvider, LhDescriptions, LhButton },
  data() {
    return {
      locale: 'zh-CN',
      zhCN: zhCN,
      enUS: enUS,
    }
  },
}
</script>

<template>
  <!-- تبديل حزمة اللغة عبر ConfigProvider -->
  <LhConfigProvider :locale="locale === 'zh-CN' ? zhCN : enUS">
    <LhDescriptions
      :title="locale === 'zh-CN' ? '藏品档案' : 'Collection Archive'"
      :column="2"
      :items="[
        { label: locale === 'zh-CN' ? '名称' : 'Name', value: 'مزهرية الخزف الأزرق بنقش أغصان اللوتس' },
        { label: locale === 'zh-CN' ? '年代' : 'Period', value: 'عهد يونغلي (سلالة مينغ)' },
      ]"
    />
    <LhButton @click="locale = locale === 'zh-CN' ? 'en-US' : 'zh-CN'">
      {{ locale === 'zh-CN' ? '切换英文' : 'Switch to Chinese' }}
    </LhButton>
  </LhConfigProvider>
</template>
```

## واجهة برمجة تطبيقات Descriptions

### الخصائص

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | عنوان القائمة | `string` | — |
| column | عدد أعمدة العناصر في كل صف | `number` | `3` |
| border | ما إذا كانت الحدود تُعرض | `boolean` | `false` |
| items | قائمة العناصر | `[LhDescriptionsItem](#type-LhDescriptionsItem)`[] | `() => []` |
| sx | خصائص التخطيط السريع (مثل `{ mt: 2, w: '50%' }`)، تُحوّل إلى أنماط سطرية تُطبَّق على العنصر الجذري | `LhSxProps` | — |

### LhDescriptionsItem

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| label | علامة العنصر | `string` | — |
| value | محتوى العنصر | `string \| number` | — |
| span | عدد الأعمدة التي يشغلها، يُضبَط عند التجاوز | `number` | `1` |

### الفتحات

| اسم الفتحة | الوصف | النطاق |
| --- | --- | --- |
| title | عنوان مخصص | — |
| item-\<index\> | استبدال محتوى العنصر رقم index | `{ item }` |

### إمكانية الوصول

- تستخدم العناصر البنية الدلالية `<dl>` / `<dt>` / `<dd>`، ويعبّر العنصر نفسه عن علاقة التطابق بين العلامة والقيمة
- عناصر ملء نهاية الصف هي زخرفة بحتة وموسومة بـ `aria-hidden`

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن خارجيًا (مستخرَجة تلقائيًا من `packages/components/descriptions/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لعرض التعريف كاملًا؛ وصف الخصائص في جدول الخصائص أعلاه):

<details id="type-LhDescriptionsProps">
<summary><code>LhDescriptionsProps</code></summary>

```ts
export interface LhDescriptionsProps {
  /** عنوان قائمة الوصف */
  title?: string
  /** عدد أعمدة العناصر في كل صف */
  column?: number
  /** ما إذا كانت الحدود تُعرض */
  border?: boolean
  /** قائمة العناصر؛ ثلاثية label/value/span */
  items: LhDescriptionsItem[]
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhDescriptionsItem">
<summary><code>LhDescriptionsItem</code> <sub>(مأخوذ من @lh-ui/share/core/descriptions)</sub></summary>

```ts
export interface LhDescriptionsItem {
  /** علامة العنصر */
  label: string
  /** محتوى العنصر (يمكن أيضًا تمريره عبر الفتحة المُحدَّدة النطاق) */
  value?: string | number
  /** عدد الأعمدة التي يشغلها (الافتراضي 1، يُضبَط عند تجاوز column) */
  span?: number
}
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'
import zhCN from '@lh-ui/share/locales/lang/zh-CN'
import enUS from '@lh-ui/share/locales/lang/en-US'

const locale = ref('zh-CN')
</script>
