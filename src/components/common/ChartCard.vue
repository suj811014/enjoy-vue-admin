<template>
  <n-card class="shadow-lg p-2 !rounded-lg">
    <div class="mt-2 text-sm font-bold mb-[12px]">
      {{ title }}
    </div>
    <slot />
  </n-card>
</template>

<script setup>
import { NCard } from 'naive-ui'

defineProps({
  title: {
    type: String,
    required: true
  }
})
</script>
