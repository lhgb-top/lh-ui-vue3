<template>
  <a
    v-if="!props.disabled"
    :class="linkClasses"
    :style="sxStyle"
    :href="props.href"
    :target="props.target"
    v-bind="linkAria"
    @click="handleClick"
  >
    <slot name="prefix"></slot>
    <span class="lh-link__text"><slot></slot></span>
    <slot name="suffix"></slot>
  </a>
  <span
    v-else
    :class="linkClasses"
    :style="sxStyle"
    v-bind="linkAria"
  >
    <slot name="prefix"></slot>
    <span class="lh-link__text"><slot></slot></span>
    <slot name="suffix"></slot>
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { getLinkAria, getLinkClassNames } from '@lh-ui/share/core/link'
import { sxToStyle } from '@lh-ui/share/core/shared'
import type { LhLinkProps } from './types'

defineOptions({ name: 'LhLink' })

const props = withDefaults(defineProps<LhLinkProps>(), {
  href: undefined,
  target: undefined,
  type: undefined,
  underline: 'hover',
  disabled: false,
  current: undefined,
  sx: undefined,
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const linkClasses = computed(() =>
  getLinkClassNames({
    type: props.type,
    underline: props.underline,
    disabled: props.disabled,
  }),
)

const sxStyle = computed(() => sxToStyle(props.sx ?? {}))

const linkAria = computed(() =>
  getLinkAria({ disabled: props.disabled, current: props.current }),
)

function handleClick(event: MouseEvent) {
  emit('click', event)
}
</script>
