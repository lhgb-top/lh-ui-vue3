# شريط الفهرس IndexBar

شريط فهرس بنمط دفتر العناوين: فهرس أحرف + تحديد موضع مجموعات الإرساء. تُستهلك حسابات
تنشيط scroll-spy (`resolveActiveIndex`) وحسابات اللمس (`hitIndexBar`) بالكامل من المنطق
النقي في `@lh-ui/share/core/index-bar`؛ وهذا الطرف يكتب قياس DOM وغراء scrollTo فقط.

## الاستخدام الأساسي

<DemoBlock title="شريط الفهرس (تحديد مجموعة بالنقر / اللمس)">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
      <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
        <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
      </LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
<p class="demo-note">الفهرس الحالي: {{ current }}</p>
</DemoBlock>

```vue composition
<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['أحمد', 'أيوب'],
  B: ['بَشير', 'بلال'],
  C: ['تميم', 'ترف'],
}

function onSelect(index: string) {
  current.value = index
}
</script>

<template>
  <LhIndexBar :index-list="['A', 'B', 'C']" @select="onSelect">
    <LhIndexBarGroup v-for="key in ['A', 'B', 'C']" :key="key" :index="key">
      <LhIndexBarItem v-for="name in groups[key]" :key="name">{{ name }}</LhIndexBarItem>
    </LhIndexBarGroup>
  </LhIndexBar>
</template>
```

## الإلتصاق بالأعلى والتمييز المخصّص

يُفعّل `sticky` التصاق رأس المجموعة بالأعلى (مفعّل افتراضيًا)، ويمثّل `sticky-offset-top`
إزاحة احتياط شريط التنقّل، بينما يخصّص `highlight-color` لون تمييز الفهرس النشط.

<DemoBlock title="الإلتصاق بالأعلى + لون تمييز مخصّص">
<div class="demo-row">
  <div class="index-demo-scroll">
    <LhIndexBar :index-list="['أ', 'ب', 'ج']" :sticky-offset-top="0" highlight-color="#c0392b">
      <LhIndexBarGroup index="أ"><LhIndexBarItem>أولًا</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="ب"><LhIndexBarItem>بند أول</LhIndexBarItem></LhIndexBarGroup>
      <LhIndexBarGroup index="ج"><LhIndexBarItem>جانب أول</LhIndexBarItem></LhIndexBarGroup>
    </LhIndexBar>
  </div>
</div>
</DemoBlock>

## واجهة برمجة تطبيقات IndexBar

### خصائص IndexBar

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index-list | مصفوفة عناصر الفهرس (عند عدم تمريرها تكون A-Z افتراضيًا بـ 26 عنصرًا؛ والمصفوفة الفارغة تُصوَّر دون شريط جانبي) | `string[]` | A-Z |
| sticky | التصاق رأس مجموعة الإرساء بالأعلى | `boolean` | `true` |
| sticky-offset-top | إزاحة الإلتصاق px (لاحتياط شريط التنقّل) | `number` | `0` |
| highlight-color | لون تمييز الفهرس النشط (عند عدم تمريره يُلجأ إلى الرمز indexBar.highlightColor) | `string` | — |

### أحداث IndexBar

| الحدث | الوصف | معاملات الاستدعاء |
| --- | --- | --- |
| select | النقر / اللمس على عنصر فهرس الشريط الجانبي | `index: string` |

### فتحات IndexBar

| الاسم | الوصف | الحِمْل |
| --- | --- | --- |
| default | محتوى المجموعات (أزواج LhIndexBarGroup / LhIndexBarItem) | — |
| item | تصيير مخصّص لعنصر الفهرس | `{ index }` |

### خصائص IndexBarGroup

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index | مفتاح فهرس المجموعة (مُحاذى مع عنصر indexList) | `string` | — |

### خصائص IndexBarItem

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| disabled | تعطيل (بتباين مخفّض) | `boolean` | `false` |

### فتحات IndexBarItem

| الاسم | الوصف |
| --- | --- |
| default | محتوى العنصر |

<script setup lang="ts">
import { ref } from 'vue'
import { LhIndexBar, LhIndexBarGroup, LhIndexBarItem } from '@lh-ui/vue3'

const current = ref('')
const groups: Record<string, string[]> = {
  A: ['أحمد', 'أيوب'],
  B: ['بَشير', 'بلال'],
  C: ['تميم', 'ترف'],
}

function onSelect(index: string) {
  current.value = index
}
</script>

<style scoped>
.index-demo-scroll {
  max-height: 220px;
  overflow-y: auto;
  border: 1px solid var(--lh-border-color, #E5E0D5);
  border-radius: 8px;
}
</style>
