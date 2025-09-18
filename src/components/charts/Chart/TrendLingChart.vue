<template>
  <div class="w-full h-[300px]">
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import { Line } from "vue-chartjs";
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
} from "chart.js";
import { productionTrend } from "@/constants/mesDashboardData.js";

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale
);

const labels = productionTrend.map((item) => item.date.replace("2025-", "")); // e.g. "09-01"

// 取得所有產線 ID（從第一筆資料的 key 中排除 date）
const lineIds = Object.keys(productionTrend[0]).filter((key) => key !== "date");

// 建立 datasets 陣列，每條產線一條線
const datasets = lineIds.map((lineId) => {
  return {
    label: lineId,
    data: productionTrend.map((item) => Number(item[lineId])), // 強制轉 number
    borderColor: getLineColor(lineId),
    backgroundColor: getLineColor(lineId) + "33", // 半透明
    fill: false,
    tension: 0.3,
  };
});

// chartData ✅
const chartData = {
  labels,
  datasets,
};

// chartOptions ✅
const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        boxWidth: 12,
        padding: 10,
      },
    },
    title: {
      display: true,
      text: "📈 Production Trend Line Chart",
      font: { size: 16 },
    },
    tooltip: {
      mode: "index",
      intersect: false,
    },
  },
  interaction: {
    mode: "nearest",
    axis: "x",
    intersect: false,
  },
  scales: {
    y: {
      beginAtZero: true,
      min: 0, // Y 軸從 0 開始
      max: 300, // 🔥 強制最大值
      ticks: {
        stepSize: 10, // 🔥 刻度間距
      },
      title: {
        display: true,
        text: "Units Produced",
      },
    },
    x: {
      title: { display: true, text: "Date" },
    },
  },
};

// 顏色函式（可自訂每條線的顏色）
function getLineColor(lineId) {
  const colorMap = {
    L001: "#3b82f6",
    L002: "#10b981",
    L003: "#f59e0b",
    L004: "#ef4444",
    L005: "#8b5cf6",
    L006: "#ec4899",
    L007: "#14b8a6",
    L008: "#f43f5e",
    L009: "#0ea5e9",
    L010: "#a855f7",
  };
  return colorMap[lineId] || "#64748b"; // 預設灰色
}
</script>
