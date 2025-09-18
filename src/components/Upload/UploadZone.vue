<template>
  <div class="h-full">
    <n-upload
      :custom-request="handleUpload"
      :max="5"
      :multiple="true"
      directory-dnd
      @change="$emit('change', $event)"
      @remove="$emit('remove', $event)"
    >
      <n-upload-dragger>
        <div class="flex flex-col items-center justify-center py-12 px-4">
          <n-icon size="48" depth="3">
            <cloud-upload-outline />
          </n-icon>
          <p class="text-lg mt-4">點擊或拖拽檔案至此處</p>
          <p class="text-sm text-gray-500 mt-2">
            支援單個或多個檔案上傳
          </p>
        </div>
      </n-upload-dragger>
    </n-upload>

    <!-- 上傳進度顯示 -->
    <div v-if="progress > 0 && progress < 100" class="mt-4">
      <n-progress
        type="line"
        :percentage="progress"
        :indicator-placement="'inside'"
        processing
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { NUpload, NUploadDragger, NIcon, NProgress } from 'naive-ui'
import { CloudUploadOutline } from '@vicons/ionicons5'

const progress = ref(0)
const emit = defineEmits(['change', 'remove', 'upload-success'])

// 處理上傳
const handleUpload = ({ file, onFinish, onError, onProgress }) => {
  // 模擬上傳進度
  let currentProgress = 0
  const timer = setInterval(() => {
    currentProgress += Math.random() * 10
    if (currentProgress > 99) {
      clearInterval(timer)
      currentProgress = 100
      progress.value = 0
      
      // 模擬上傳完成
      const actualFile = file.file || file
      const fileInfo = {
        id: Date.now(),
        name: actualFile.name,
        size: actualFile.size || 0,
        type: actualFile.type,
        timestamp: Date.now(),
        url: URL.createObjectURL(actualFile)
      }
      emit('upload-success', fileInfo)
      onFinish()
    } else {
      progress.value = Math.round(currentProgress)
      onProgress({ percent: currentProgress })
    }
  }, 200)
}
</script>
