<template>
  <n-card title="🎲 結果" class="max-w-xl mx-auto mt-10">
    <div class="flex flex-col gap-4">
      <!-- 抽籤中狀態 -->
      <div
        v-if="isDrawing"
        class="text-center text-lg text-gray-500 animate-pulse"
      >
        正在抽籤中...
      </div>

      <!-- 抽籤結果 -->
      <div
        v-if="result.length"
        class="mt-4 text-center text-xl font-bold text-green-600"
      >
        🎉 抽中：
        <ul class="mt-2 list-disc list-inside">
          <li v-for="(name, index) in result" :key="index">{{ name }}</li>
        </ul>
      </div>

      <!-- 操作按鈕 -->
      <div class="flex justify-between mt-4">
        <n-button tertiary @click="$emit('reset')">清空</n-button>
        <n-button
          tertiary
          @click="$emit('drawAgain')"
          :disabled="!canDraw"
        >
          重抽
        </n-button>
      </div>

      <!-- 歷史紀錄 -->
      <div v-if="history.length" class="mt-6">
        <div class="text-sm font-bold mb-2">📜 歷史紀錄：</div>
        <ul class="list-disc pl-5 text-gray-700">
          <li v-for="(entry, index) in history" :key="index">
            第 {{ index + 1 }} 次：{{ entry.join(", ") }}
          </li>
        </ul>
      </div>
    </div>
  </n-card>
</template>

<script setup>
import { NCard, NButton } from 'naive-ui'

defineProps({
  isDrawing: Boolean,
  result: Array,
  history: Array,
  canDraw: Boolean
})

defineEmits(['reset', 'drawAgain'])
</script>
