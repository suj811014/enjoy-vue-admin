<template>
  <div class="bg-white rounded-lg shadow p-4 h-full">
    <h3 class="text-lg font-medium mb-4 flex items-center">
      <n-icon class="mr-2">
        <document-text-outline />
      </n-icon>
      已上傳檔案
      <n-tag class="ml-2" type="info" size="small">
        {{ files.length }} 個檔案
      </n-tag>
    </h3>

    <!-- 檔案列表 -->
    <div class="space-y-2 max-h-[calc(100%-3rem)] overflow-y-auto">
      <FileCard
        v-for="file in files"
        :key="file.id"
        :file="file"
        @preview="$emit('preview', $event)"
        @delete="$emit('delete', $event)"
      />
    </div>

    <!-- 無檔案時顯示 -->
    <div
      v-if="files.length === 0"
      class="h-full flex flex-col items-center justify-center text-gray-400"
    >
      <n-icon size="48">
        <folder-open-outline />
      </n-icon>
      <p class="mt-4">尚無上傳檔案</p>
    </div>
  </div>
</template>

<script setup>
import { NIcon, NTag } from "naive-ui";
import { DocumentTextOutline, FolderOpenOutline } from "@vicons/ionicons5";
import FileCard from "./FileCard.vue";

const props = defineProps({
  files: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["preview", "delete"]);
</script>

<style scoped></style>
