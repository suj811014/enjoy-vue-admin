<template>
  <div class="p-6 space-y-6">
    <!-- Filter -->
    <n-card :title="t('mesReport.reportFilters')" size="small">
      <n-space vertical>
        <n-date-picker v-model:value="dateRange" type="daterange" clearable />
        <n-select
          v-model:value="category"
          :options="categoryOptions"
          :placeholder="t('mesReport.selectCategory')"
        />
        <n-space>
          <n-button type="primary" @click="generateReport"
            >{{ t('mesReport.generateReport') }}</n-button
          >
          <n-button @click="exportExcel">{{ t('mesReport.exportExcel') }}</n-button>
          <n-button @click="exportPDF">{{ t('mesReport.exportPDF') }}</n-button>
        </n-space>
      </n-space>
    </n-card>

    <!-- Chart -->
    <n-grid :cols="2" :x-gap="16">
      <n-grid-item>
        <n-card :title="t('mesReport.salesOverview')" size="small">
          <v-chart class="h-64" :option="barOptions" autoresize />
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card :title="t('mesReport.categoryBreakdown')" size="small">
          <v-chart class="h-64" :option="pieOptions" autoresize />
        </n-card>
      </n-grid-item>
    </n-grid>

    <!-- Table -->
    <n-card :title="t('mesReport.reportDetails')" size="small">
      <n-data-table
        :columns="columns"
        :data="tableData"
        :pagination="pagination"
      />
    </n-card>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useI18n } from 'vue-i18n'
import {
  NCard,
  NButton,
  NSelect,
  NDatePicker,
  NSpace,
  NDataTable,
  NGrid,
  NGridItem,
} from "naive-ui";
import VChart from "vue-echarts";
import * as echarts from "echarts";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";
import autoTable from "jspdf-autotable";

// 篩選器
const dateRange = ref(null);
const category = ref(null);
const { t } = useI18n()
const categoryOptions = [
  { label: t('mesReport.categories.electronics'), value: "electronics" },
  { label: t('mesReport.categories.fashion'), value: "fashion" },
  { label: t('mesReport.categories.food'), value: "food" },
];

// 表格資料
const tableData = ref([
  { id: 1, name: "Laptop", category: "Electronics", sales: 1200 },
  { id: 2, name: "Shoes", category: "Fashion", sales: 800 },
  { id: 3, name: "Burger", category: "Food", sales: 500 },
]);

const columns = [
  { title: t('mesReport.columns.id'), key: "id" },
  { title: t('mesReport.columns.product'), key: "name" },
  { title: t('mesReport.columns.category'), key: "category" },
  { title: t('mesReport.columns.sales'), key: "sales" },
];

const pagination = { pageSize: 5 };

// ECharts 設定
const barOptions = ref({
  xAxis: { type: "category", data: ["Laptop", "Shoes", "Burger"] },
  yAxis: { type: "value" },
  series: [
    { type: "bar", data: [1200, 800, 500], itemStyle: { color: "#4f46e5" } },
  ],
});

const pieOptions = ref({
  series: [
    {
      type: "pie",
      data: [
        { value: 1200, name: t('mesReport.categories.electronics') },
        { value: 800, name: t('mesReport.categories.fashion') },
        { value: 500, name: t('mesReport.categories.food') },
      ],
    },
  ],
});

// 匯出 Excel
const exportExcel = () => {
  const ws = XLSX.utils.json_to_sheet(tableData.value);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Report");
  XLSX.writeFile(wb, "report.xlsx");
};

// 匯出 PDF
const exportPDF = () => {
  const doc = new jsPDF();

  doc.text(t('mesReport.reportDetails'), 14, 16);

  autoTable(doc, {
    head: [[t('mesReport.columns.id'), t('mesReport.columns.product'), t('mesReport.columns.category'), t('mesReport.columns.sales')]],
    body: tableData.value.map((item) => [
      item.id,
      item.name,
      item.category,
      item.sales,
    ]),
  });

  doc.save("report.pdf");
};

// 模擬篩選
const generateReport = () => {
  console.log("Generate report with", dateRange.value, category.value);
};
</script>

<style scoped>
.h-64 {
  height: 16rem;
}
</style>
