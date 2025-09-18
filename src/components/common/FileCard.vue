<template>
  <n-card class="!shadow-sm hover:!shadow-md transition-shadow" size="small">
    <div class="flex items-center">
      <!-- 檔案類型圖示 -->
      <n-icon class="text-2xl mr-3" :class="getFileIconColor(file.name)">
        <component :is="getFileIcon(file.name)" />
      </n-icon>

      <!-- 檔案資訊 -->
      <div class="flex-grow min-w-0">
        <div class="flex items-center">
          <p class="truncate font-medium">{{ file.name }}</p>
          <n-tag size="small" class="ml-2">
            {{ formatFileSize(file.size) }}
          </n-tag>
        </div>
        <p class="text-xs text-gray-500 mt-1">
          上傳時間: {{ formatDate(file.timestamp) }}
        </p>
      </div>

      <!-- 操作按鈕 -->
      <div class="flex items-center gap-2 ml-4">
        <n-button circle size="small" @click="$emit('preview', file)">
          <template #icon>
            <eye-outline />
          </template>
        </n-button>
        <n-button circle size="small" type="error" @click="$emit('delete', file)">
          <template #icon>
            <trash-outline />
          </template>
        </n-button>
      </div>
    </div>
  </n-card>
</template>

<script setup>
import { NCard, NIcon, NTag, NButton } from 'naive-ui'
import {
  DocumentTextOutline,
  ImageOutline,
  DocumentOutline,
  EyeOutline,
  TrashOutline
} from '@vicons/ionicons5'

const props = defineProps({
  file: {
    type: Object,
    required: true
  }
})

defineEmits(['preview', 'delete'])

// 取得檔案圖示
const getFileIcon = (fileName) => {
  const ext = fileName.split('.').pop().toLowerCase()
  if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) {
    return ImageOutline
  }
  if (['pdf', 'doc', 'docx', 'txt'].includes(ext)) {
    return DocumentTextOutline
  }
  return DocumentOutline
}

// 取得檔案圖示顏色
const getFileIconColor = (fileName) => {
  const ext = fileName.split('.').pop().toLowerCase()
  if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) {
    return 'text-blue-500'
  }
  if (['pdf'].includes(ext)) {
    return 'text-red-500'
  }
  if (['doc', 'docx'].includes(ext)) {
    return 'text-indigo-500'
  }
  return 'text-gray-500'
}

// 格式化檔案大小
const formatFileSize = (bytes) => {
  if (!bytes && bytes !== 0) return '未知大小'
  if (typeof bytes !== 'number') return '無效大小'
  if (bytes === 0) return '0 Bytes'
  
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

// 格式化日期
const formatDate = (timestamp) => {
  if (!timestamp) return '無日期'
  const date = new Date(timestamp)
  if (isNaN(date.getTime())) return '無效日期'
  
  return new Intl.DateTimeFormat('zh-TW', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(date)
}
</script>
