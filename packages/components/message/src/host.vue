<template>
  <div class="lh-message">
    <TransitionGroup name="lh-message-zoom">
      <LhMessageItem
        v-for="record in records"
        :key="record.id"
        :type="record.type"
        :content="record.content"
        :show-close="record.showClose"
        :offset="record.offset"
        :sx="record.sx"
        @close="close(record.id)"
      />
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">
import LhMessageItem from './index.vue'
import { closeLhMessage as close, lhMessageRecords as records } from './store'

defineOptions({ name: 'LhMessageHost' })
</script>
