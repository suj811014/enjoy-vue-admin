<template>
  <n-card title="🎲 高級抽籤系統" class="max-w-xl mx-auto mt-10">
    <div class="flex flex-col gap-4">
      <n-input
        :value="rawInput"
        @update:value="$emit('update:rawInput', $event)"
        type="textarea"
        placeholder="請輸入抽籤項目，每行一個"
        :autosize="{ minRows: 6, maxRows: 12 }"
      />

      <n-input-number
        :value="drawCount"
        @update:value="$emit('update:drawCount', $event)"
        :min="1"
        :max="items.length"
        :disabled="items.length === 0"
        placeholder="抽幾位？"
      />

      <n-button
        type="primary"
        @click="$emit('startDraw')"
        :disabled="!canDraw"
      >
        開始抽籤
      </n-button>
    </div>
  </n-card>
</template>

<script setup>
import { NCard, NInput, NButton, NInputNumber } from 'naive-ui'

defineProps({
  rawInput: String,
  drawCount: Number,
  items: Array,
  canDraw: Boolean
})

defineEmits(['update:rawInput', 'update:drawCount', 'startDraw'])
</script>
