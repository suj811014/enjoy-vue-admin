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

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale
);
const chartData = {
  labels: ["9/1", "9/2", "9/3", "9/4", "9/5"],
  datasets: [
    {
      label: "Daily Revenue",
      data: [12000, 15000, 10000, 18000, 20000],
      borderColor: "#3b82f6",
      backgroundColor: "rgba(59, 130, 246, 0.2)",
      fill: true,
      tension: 0.3,
    },
  ],
};

const chartOptions = {
  responsive: true,
  plugins: {
    legend: { position: "top" },
    // title: { display: true, text: "每日營業額趨勢" },
  },
};
</script>
