<template>
  <main>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <DrawInput
        v-model:raw-input="rawInput"
        v-model:draw-count="drawCount"
        :items="items"
        :can-draw="canDraw"
        @start-draw="startDraw"
      />
      
      <DrawResult
        :is-drawing="isDrawing"
        :result="result"
        :history="history"
        :can-draw="canDraw"
        @reset="reset"
        @draw-again="drawAgain"
      />
    </div>
  </main>
</template>

<script setup>
import { useLuckyDraw } from '@/composables/useLuckyDraw'
import DrawInput from '@/components/features/luckydraw/DrawInput.vue'
import DrawResult from '@/components/features/luckydraw/DrawResult.vue'

const {
  rawInput,
  drawCount,
  result,
  history,
  isDrawing,
  items,
  canDraw,
  startDraw,
  drawAgain,
  reset
} = useLuckyDraw()
</script>
