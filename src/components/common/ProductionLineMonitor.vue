<template>
  <n-card class="shadow-lg !rounded-lg">
    <!-- Card Header + Tabs -->
    <template #header>
      <div class="flex justify-between items-center">
        <div class="font-bold text-lg w-100">產線即時監控</div>
        <n-tabs v-model:value="activeTab" type="line" size="small">
          <n-tab-pane name="idleError" tab="Idle / Error"></n-tab-pane>
          <n-tab-pane name="running" tab="Running"></n-tab-pane>
        </n-tabs>
      </div>
    </template>

    <!-- Card Body: Table -->
    <n-data-table
      :columns="columns"
      :data="filteredData"
      size="small"
      striped
      bordered
    />
  </n-card>
</template>

<script setup>
import { ref, computed } from 'vue'
import { NCard, NTabs, NTabPane, NDataTable } from 'naive-ui'

const props = defineProps({
  data: {
    type: Array,
    required: true
  }
})

// Tab 狀態
const activeTab = ref("idleError")

// 表格欄位
const columns = [
  {
    title: "產線編號",
    key: "lineId",
  },
  {
    title: "產線名稱",
    key: "lineName",
  },
  {
    title: "狀態",
    key: "status",
  },
]

// 根據 tab 過濾資料
const filteredData = computed(() => {
  if (activeTab.value === "idleError") {
    return props.data.filter((line) => line.status !== "Running")
  } else if (activeTab.value === "running") {
    return props.data.filter((line) => line.status === "Running")
  }
  return props.data
})
</script>
