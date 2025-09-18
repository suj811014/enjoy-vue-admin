<template>
  <main>
    <div>
      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 p-6">
        <MetricCard
          v-for="metric in metrics"
          :key="metric.key"
          :title="metric.title"
          :subtitle="metric.subtitle"
          :value="metric.value"
          :icon="metric.icon"
          :value-color="metric.valueColor"
          :show-arrow="metric.showArrow"
          :format-as-number="metric.formatAsNumber"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        <!-- 產線即時監控 -->
        <ProductionLineMonitor :data="dashboardData" />
        
        <!-- 產量趨勢折線圖 -->
        <n-card class="shadow-lg !rounded-lg">
          <TrendLingChart />
        </n-card>
      </div>
    </div>
  </main>
</template>
<script setup>
import { ref, computed } from "vue";
import { NCard } from "naive-ui";
import {
  GitBranchOutline,
  FlashOutline,
  BugOutline,
  CheckmarkCircleOutline,
} from "@vicons/ionicons5";
import { mesDashboardData } from "@/constants/mesDashboardData.js";
import TrendLingChart from "../../charts/Chart/TrendLingChart.vue";
import MetricCard from "../../common/MetricCard.vue";
import ProductionLineMonitor from "../../common/ProductionLineMonitor.vue";

const dashboardData = ref(mesDashboardData);

// 計算基礎數據
const totalLines = computed(() => dashboardData.value.length);
const runningLines = computed(() => 
  dashboardData.value.filter((line) => line.status === "Running").length
);
const errorLines = computed(() => 
  dashboardData.value.filter((line) => line.status !== "Running").length
);
const totalOutput = computed(() => 
  dashboardData.value.reduce((sum, line) => sum + line.output, 0)
);
const defectiveCount = computed(() => 
  dashboardData.value.reduce((sum, line) => sum + line.defective, 0)
);
const averageYieldRate = computed(() => 
  totalOutput.value
    ? (((totalOutput.value - defectiveCount.value) / totalOutput.value) * 100).toFixed(2) + '%'
    : "0.00%"
);

// 統計卡片配置
const metrics = computed(() => [
  {
    key: 'totalLines',
    title: '產線總數',
    subtitle: 'All Lines',
    value: totalLines.value,
    icon: GitBranchOutline,
    valueColor: 'green'
  },
  {
    key: 'runningLines',
    title: '運行中產線',
    subtitle: 'Running Lines',
    value: runningLines.value,
    icon: GitBranchOutline,
    valueColor: 'green'
  },
  {
    key: 'errorLines',
    title: '異常產線',
    subtitle: 'Faulty Lines',
    value: errorLines.value,
    icon: GitBranchOutline,
    valueColor: 'red'
  },
  {
    key: 'totalOutput',
    title: '當日總產量',
    subtitle: 'Daily Total Output',
    value: totalOutput.value,
    icon: FlashOutline,
    valueColor: 'red',
    showArrow: true,
    formatAsNumber: true
  },
  {
    key: 'defectiveCount',
    title: '不良品數',
    subtitle: 'Defective Count',
    value: defectiveCount.value,
    icon: BugOutline,
    valueColor: 'red'
  },
  {
    key: 'averageYieldRate',
    title: '平均良率',
    subtitle: 'Yield Efficiency',
    value: averageYieldRate.value,
    icon: CheckmarkCircleOutline,
    valueColor: 'green'
  }
]);
</script>
