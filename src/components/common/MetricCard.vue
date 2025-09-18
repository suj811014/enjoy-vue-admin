<template>
  <n-card class="shadow-lg p-2 !rounded-lg">
    <div class="flex justify-between items-center">
      <!-- 左側：icon + 標題 -->
      <div class="flex items-center gap-3">
        <n-icon size="32">
          <component :is="icon" />
        </n-icon>
        <div class="ml-2">
          <div class="text-xl font-bold mb-1">{{ title }}</div>
          <div class="text-xs text-gray-500">{{ subtitle }}</div>
        </div>
      </div>

      <!-- 右側：數字 -->
      <div 
        class="text-3xl font-bold"
        :class="valueColorClass"
      >
        {{ formattedValue }}
        <n-icon 
          v-if="showArrow" 
          size="20"
        >
          <ArrowUpOutline />
        </n-icon>
      </div>
    </div>
  </n-card>
</template>

<script setup>
import { computed } from 'vue'
import { NCard, NIcon } from 'naive-ui'
import { ArrowUpOutline } from '@vicons/ionicons5'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  value: {
    type: [String, Number],
    required: true
  },
  icon: {
    type: Object,
    required: true
  },
  valueColor: {
    type: String,
    default: 'green',
    validator: (value) => ['green', 'red', 'blue', 'yellow'].includes(value)
  },
  showArrow: {
    type: Boolean,
    default: false
  },
  formatAsNumber: {
    type: Boolean,
    default: false
  }
})

const valueColorClass = computed(() => {
  const colorMap = {
    green: 'text-green-600',
    red: 'text-red-600',
    blue: 'text-blue-600',
    yellow: 'text-yellow-600'
  }
  return colorMap[props.valueColor] || 'text-green-600'
})

const formattedValue = computed(() => {
  if (props.formatAsNumber) {
    const numValue = parseFloat(props.value) || 0
    return numValue.toLocaleString()
  }
  return props.value
})
</script>
