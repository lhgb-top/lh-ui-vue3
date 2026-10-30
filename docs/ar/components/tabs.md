# علامات التبويب Tabs

تبديل المحتوى على المستوى نفسه. مطابقة صارمة لنمط tabs في WAI-ARIA APG: ترابط ثلاثة أدوار `tablist/tab/tabpanel` + roving tabindex + تنقّل بأسهم لوحة المفاتيح.

## الاستخدام الأساسي

<DemoBlock title="الاستخدام الأساسي">
  <LhTabs>
    <LhTabPane name="prose" label="نثر">محتوى النثر برسم الحبر.</LhTabPane>
    <LhTabPane name="poem" label="شعر">محتوى أوزان الشعر.</LhTabPane>
    <LhTabPane name="calligraphy" label="خط">محتوى الخط ونقوشه.</LhTabPane>
  </LhTabs>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTabs>
    <LhTabPane name="prose" label="نثر">محتوى النثر برسم الحبر.</LhTabPane>
    <LhTabPane name="poem" label="شعر">محتوى أوزان الشعر.</LhTabPane>
    <LhTabPane name="calligraphy" label="خط">محتوى الخط ونقوشه.</LhTabPane>
  </LhTabs>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTabs>
    <LhTabPane name="prose" label="نثر">محتوى النثر برسم الحبر.</LhTabPane>
    <LhTabPane name="poem" label="شعر">محتوى أوزان الشعر.</LhTabPane>
    <LhTabPane name="calligraphy" label="خط">محتوى الخط ونقوشه.</LhTabPane>
  </LhTabs>
</template>
```

## مظهر البطاقة والتعطيل

<DemoBlock title="مظهر البطاقة والتعطيل">
  <LhTabs type="card">
    <LhTabPane name="ink" label="الحبر">للحبر خمس درجات.</LhTabPane>
    <LhTabPane name="cinnabar" label="الزنجفر" disabled>الزنجفر غير متاح.</LhTabPane>
    <LhTabPane name="gold" label="الذهب">تلوين بالأصفر العشبي.</LhTabPane>
  </LhTabs>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTabs type="card">
    <LhTabPane name="ink" label="الحبر">للحبر خمس درجات.</LhTabPane>
    <LhTabPane name="cinnabar" label="الزنجفر" disabled>الزنجفر غير متاح.</LhTabPane>
    <LhTabPane name="gold" label="الذهب">تلوين بالأصفر العشبي.</LhTabPane>
  </LhTabs>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTabs type="card">
    <LhTabPane name="ink" label="الحبر">للحبر خمس درجات.</LhTabPane>
    <LhTabPane name="cinnabar" label="الزنجفر" disabled>الزنجفر غير متاح.</LhTabPane>
    <LhTabPane name="gold" label="الذهب">تلوين بالأصفر العشبي.</LhTabPane>
  </LhTabs>
</template>
```

## الموضع السفلي

<DemoBlock title="الموضع السفلي">
  <LhTabs tab-position="bottom">
    <LhTabPane name="mountain" label="الجبل">الجبل ضخم ممتد.</LhTabPane>
    <LhTabPane name="water" label="الماء">الماء حالمة صافية.</LhTabPane>
  </LhTabs>
</DemoBlock>

```vue composition
<script setup lang="ts">
</script>

<template>
  <LhTabs tab-position="bottom">
    <LhTabPane name="mountain" label="الجبل">الجبل ضخم ممتد.</LhTabPane>
    <LhTabPane name="water" label="الماء">الماء حالمة صافية.</LhTabPane>
  </LhTabs>
</template>
```

```vue options
<script>
export default {}
</script>

<template>
  <LhTabs tab-position="bottom">
    <LhTabPane name="mountain" label="الجبل">الجبل ضخم ممتد.</LhTabPane>
    <LhTabPane name="water" label="الماء">الماء حالمة صافية.</LhTabPane>
  </LhTabs>
</template>
```

## قابل للإغلاق وقابل للإضافة

<DemoBlock title="قابل للإغلاق وقابل للإضافة">
  <LhTabs closable addable tab-position="bottom" @tab-remove="removePane" @tab-add="addPane">
    <LhTabPane
      v-for="pane in panes"
      :key="pane.name"
      :name="pane.name"
      :label="pane.label"
      :disabled="pane.disabled"
    >{{ pane.content }}</LhTabPane>
  </LhTabs>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const panes = ref([
  { name: 's1', label: 'لفيفة 1', content: 'محتوى اللفيفة الأولى.', disabled: false },
  { name: 's2', label: 'لفيفة 2', content: 'محتوى اللفيفة الثانية.', disabled: false },
])
let index = 2

const removePane = (name) => {
  const target = panes.value.find((pane) => pane.name === name)
  if (target) panes.value.splice(panes.value.indexOf(target), 1)
}
const addPane = () => {
  index += 1
  panes.value.push({ name: `s${index}`, label: `لفيفة ${index}`, content: 'محتوى لفيفة جديدة.', disabled: false })
}
</script>

<template>
  <!-- قابل للإغلاق وقابل للإضافة -->
  <LhTabs closable addable tab-position="bottom" @tab-remove="removePane" @tab-add="addPane">
    <LhTabPane
      v-for="pane in panes"
      :key="pane.name"
      :name="pane.name"
      :label="pane.label"
      :disabled="pane.disabled"
    >{{ pane.content }}</LhTabPane>
  </LhTabs>
</template>
```

```vue options
<script>
export default {
  data() {
    return {
      panes: [
        { name: 's1', label: 'لفيفة 1', content: 'محتوى اللفيفة الأولى.', disabled: false },
        { name: 's2', label: 'لفيفة 2', content: 'محتوى اللفيفة الثانية.', disabled: false },
      ],
      index: 2,
    }
  },
  methods: {
    removePane(name) {
      const target = this.panes.find((pane) => pane.name === name)
      if (target) this.panes.splice(this.panes.indexOf(target), 1)
    },
    addPane() {
      this.index += 1
      this.panes.push({ name: `s${this.index}`, label: `لفيفة ${this.index}`, content: 'محتوى لفيفة جديدة.', disabled: false })
    },
  },
}
</script>

<template>
  <!-- قابل للإغلاق وقابل للإضافة -->
  <LhTabs closable addable tab-position="bottom" @tab-remove="removePane" @tab-add="addPane">
    <LhTabPane
      v-for="pane in panes"
      :key="pane.name"
      :name="pane.name"
      :label="pane.label"
      :disabled="pane.disabled"
    >{{ pane.content }}</LhTabPane>
  </LhTabs>
</template>
```

> عند إغلاق العلامة النشطة يتبدّل المكوّن تلقائيًا إلى العلامة المجاورة المتاحة، ويُطلق `tab-remove`؛ ويتحمل المستخدم مسؤولية حذف العلامة المقابلة من مصدر البيانات.

## استخدام مح controlled

<DemoBlock title="استخدام مح controlled">
  <LhTabs v-model="active" type="card">
    <LhTabPane name="zh" label="النمط الصيني">محتوى النمط الصيني.</LhTabPane>
    <LhTabPane name="mo" label="رسم الحبر">محتوى رسم الحبر.</LhTabPane>
  </LhTabs>
  <p class="demo-tabs-current">العلامة الحالية: {{ active }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
const active = ref('mo')
</script>

<template>
  <LhTabs v-model="active" type="card">
    <LhTabPane name="zh" label="النمط الصيني">محتوى النمط الصيني.</LhTabPane>
    <LhTabPane name="mo" label="رسم الحبر">محتوى رسم الحبر.</LhTabPane>
  </LhTabs>
</template>
```

```vue options
<script>
export default {
  data() {
    return { active: 'mo' }
  },
}
</script>

<template>
  <LhTabs v-model="active" type="card">
    <LhTabPane name="zh" label="النمط الصيني">محتوى النمط الصيني.</LhTabPane>
    <LhTabPane name="mo" label="رسم الحبر">محتوى رسم الحبر.</LhTabPane>
  </LhTabs>
</template>
```

## Tabs API

### LhTabs Props

| اسم الخاصية | الوصف | النوع | الافتراضي |
|--------|------|------|--------|
| modelValue | اسم العلامة النشطة حاليًا (v-model) | `string` | — |
| type | المظهر | `"line" \| "card"` | `'line'` |
| closable | العلامات قابلة للإغلاق | `boolean` | `false` |
| addable | إظهار زر الإضافة | `boolean` | `false` |
| tabPosition | موضع العلامات | `"top" \| "bottom"` | `'top'` |
| sx | خصائص التخطيط السريع sx | `LhSxProps` | — |

### LhTabs Events

| اسم الحدث | الوصف | وسائط الاستدعاء |
|--------|------|----------|
| update:modelValue | تتغير العلامة النشطة (v-model) | `(name: string)` |
| tab-change | تتغير العلامة النشطة | `(name: string)` |
| tab-remove | تُغلق علامة | `(name: string)` |
| tab-add | النقر على زر الإضافة | — |

### LhTabPane Props

| اسم الخاصية | الوصف | النوع | الافتراضي |
|--------|------|------|--------|
| name | المُعرّف الفريد للعلامة (مفتاح ثابت، لا يُستحسن تعديله ديناميكيًا) | `string` | — |
| label | عنوان العلامة | `string` | `''` |
| disabled | تعطيل | `boolean` | `false` |

### Slots

| اسم الفتحة | الوصف | المكوّن المعني |
|--------|------|----------|
| default | لوحة العلامات (قائمة LhTabPane) | LhTabs |
| default | محتوى اللوحة | LhTabPane |

### إمكانية الوصول

مطابقة صارمة لنمط tabs في WAI-ARIA APG:

- رأس العلامات `role="tablist"`، وكل علامة `role="tab"` (`aria-selected` + `aria-controls`)، واللوحة `role="tabpanel"` (`aria-labelledby` + `tabindex="0"`)
- **roving tabindex**: العلامة النشطة وحدها قابلة للوصول عبر Tab، أما البقية فعليها `tabindex="-1"`
- أسهم لوحة المفاتيح تنقل بين العلامات المتاحة وتُفعّلها تلقائيًا (متخطية المعطّلة)، وHome/End تقفز إلى الطرفين
- عند `closable` يُغلق المفتاح Delete العلامة الحالية؛ وأيقونة الإغلاق زخرفة `aria-hidden`، والإغلاق بلوحة المفاتيح يتم عبر Delete، تفاديًا لتداخل الأزرار
- العلامة المعطّلة لا يمكن تركيزها أو تفعيلها، وعمليات مثل `tab-remove` لا تنفّذ على العناصر المعطّلة

<!-- lh-types:begin (auto-generated by scripts/gen-type-docs.mjs, do not edit) -->

## تعريفات الأنواع

بنى TypeScript التي يصدّرها هذا المكوّن للخارج (مستخرجة تلقائيًا من `packages/components/tabs/src/types.ts` و`@lh-ui/share/core/*`؛ انقر كل عنصر لتوسيع تعريفه الكامل؛ لأوصاف الخصائص انظر جدول Props أعلاه):

<details id="type-LhTabsProps">
<summary><code>LhTabsProps</code></summary>

```ts
export interface LhTabsProps {
  /** اسم العلامة النشطة حاليًا (v-model) */
  modelValue?: string
  /** المظهر */
  type?: LhTabsType
  /** العلامات قابلة للإغلاق */
  closable?: boolean
  /** إظهار زر الإضافة */
  addable?: boolean
  /** موضع العلامات */
  tabPosition?: LhTabsPosition
  /** خصائص التخطيط السريع sx */
  sx?: LhSxProps
}
```

</details>

<details id="type-LhTabPaneProps">
<summary><code>LhTabPaneProps</code></summary>

```ts
export interface LhTabPaneProps {
  /** المُعرّف الفريد للعلامة (مفتاح ثابت، لا يُستحسن تعديله ديناميكيًا) */
  name: string
  /** عنوان العلامة */
  label?: string
  /** تعطيل */
  disabled?: boolean
}
```

</details>

<details id="type-LhTabsType">
<summary><code>LhTabsType</code> <sub>(مأخوذ من @lh-ui/share/core/tabs)</sub></summary>

```ts
/**
 * مظهر علامات التبويب
 */
export type LhTabsType = 'line' | 'card'
```

</details>

<details id="type-LhTabsPosition">
<summary><code>LhTabsPosition</code> <sub>(مأخوذ من @lh-ui/share/core/tabs)</sub></summary>

```ts
/**
 * موضع علامات التبويب
 */
export type LhTabsPosition = 'top' | 'bottom'
```

</details>

<!-- lh-types:end -->
<script setup lang="ts">
import { ref } from 'vue'

const panes = ref([
  { name: 's1', label: 'لفيفة 1', content: 'محتوى اللفيفة الأولى.' },
  { name: 's2', label: 'لفيفة 2', content: 'محتوى اللفيفة الثانية.' },
])
let index = 2

const removePane = (name: string) => {
  const target = panes.value.find((pane) => pane.name === name)
  if (target) panes.value.splice(panes.value.indexOf(target), 1)
}
const addPane = () => {
  index += 1
  panes.value.push({ name: `s${index}`, label: `لفيفة ${index}`, content: 'محتوى لفيفة جديدة.' })
}
const active = ref('mo')
</script>
