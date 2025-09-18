<template>
  <div class="p-6 space-y-6">
    <!-- Filter -->
    <n-card title="Report Filters" size="small">
      <n-space vertical>
        <n-date-picker v-model:value="dateRange" type="daterange" clearable />
        <n-select
          v-model:value="category"
          :options="categoryOptions"
          placeholder="Select category"
        />
        <n-space>
          <n-button type="primary" @click="generateReport"
            >Generate Report</n-button
          >
          <n-button @click="exportExcel">Export Excel</n-button>
          <n-button @click="exportPDF">Export PDF</n-button>
        </n-space>
      </n-space>
    </n-card>

    <!-- Chart -->
    <n-grid :cols="2" :x-gap="16">
      <n-grid-item>
        <n-card title="Sales Overview" size="small">
          <v-chart class="h-64" :option="barOptions" autoresize />
        </n-card>
      </n-grid-item>
      <n-grid-item>
        <n-card title="Category Breakdown" size="small">
          <v-chart class="h-64" :option="pieOptions" autoresize />
        </n-card>
      </n-grid-item>
    </n-grid>

    <!-- Table -->
    <n-card title="Report Details" size="small">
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
const categoryOptions = [
  { label: "Electronics", value: "electronics" },
  { label: "Fashion", value: "fashion" },
  { label: "Food", value: "food" },
];

// 表格資料
const tableData = ref([
  { id: 1, name: "Laptop", category: "Electronics", sales: 1200 },
  { id: 2, name: "Shoes", category: "Fashion", sales: 800 },
  { id: 3, name: "Burger", category: "Food", sales: 500 },
]);

const columns = [
  { title: "ID", key: "id" },
  { title: "Product", key: "name" },
  { title: "Category", key: "category" },
  { title: "Sales", key: "sales" },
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
        { value: 1200, name: "Electronics" },
        { value: 800, name: "Fashion" },
        { value: 500, name: "Food" },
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

  doc.text("Report Details", 14, 16);

  autoTable(doc, {
    head: [["ID", "Product", "Category", "Sales"]],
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
