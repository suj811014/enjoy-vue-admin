<template>
  <div class="flex h-full gap-4 p-4">
    <!-- 左側拖放上傳區域 -->
    <div class="w-1/2 h-full">
      <UploadZone
        @change="handleChange"
        @remove="handleRemove"
        @upload-success="handleUploadSuccess"
      />
    </div>

    <!-- 右側檔案列表 -->
    <div class="w-1/2 h-full">
      <FileList
        :files="fileList"
        @preview="handlePreview"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import UploadZone from '../../common/UploadZone.vue'
import FileList from '../../common/FileList.vue'

const fileList = ref([])

// 處理檔案變更
const handleChange = (options) => {
  console.log('File change:', options)
}

// 處理檔案移除
const handleRemove = (options) => {
  const { file } = options
  const removedFile = fileList.value.find(f => f.name === file.name)
  if (removedFile && removedFile.url) {
    URL.revokeObjectURL(removedFile.url)
  }
  fileList.value = fileList.value.filter(f => f.name !== file.name)
}

// 處理上傳成功
const handleUploadSuccess = (fileInfo) => {
  fileList.value.push(fileInfo)
}

// 處理檔案預覽
const handlePreview = (file) => {
  window.open(file.url, '_blank')
}

// 處理檔案刪除
const handleDelete = (file) => {
  if (file.url) {
    URL.revokeObjectURL(file.url)
  }
  fileList.value = fileList.value.filter(f => f.id !== file.id)
}
</script>

