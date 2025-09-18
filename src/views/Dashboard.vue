<template>
  <main>
    <div>
      <!-- 用戶歡迎區塊 -->
      <div class="welcome-section mb-3">
        <div class="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <!-- 用戶資訊卡片 -->
          <div class="xl:col-span-1">
            <n-card class="h-full">
              <UserProfile />
            </n-card>
          </div>

          <!-- 歡迎訊息+快速統計 -->
          <div class="xl:col-span-1">
            <n-card class="welcome-content h-full">
              <h3 class="text-xl font-bold mb-2">
                歡迎回來，{{
                  authStore.userInfo?.name || authStore.userInfo?.username
                }}！
              </h3>
              <p class="mb-4">今天是 {{ currentDate }}，祝您工作愉快！</p>

              <!-- 快速統計 -->
              <div class="grid grid-cols-3 gap-3">
                <n-card size="small" content-class="bg-blue-50">
                  <n-statistic label="登入天數" :value="loginDays">
                  </n-statistic>
                </n-card>
                <n-card size="small" content-class="bg-green-50">
                  <n-statistic
                    label="訪問權限"
                    :value="authStore.userInfo?.role === 'admin' ? '∞' : 5"
                  >
                  </n-statistic>
                </n-card>
                <n-card size="small" content-class="bg-pink-50">
                  <n-statistic label="在線時長" :value="onlineTime">
                  </n-statistic>
                </n-card>
              </div>
            </n-card>
          </div>

          <!-- 業務指標 -->
          <div class="xl:col-span-1">
            <n-card class="business-metrics h-full">
              <h3 class="text-lg font-semibold mb-4">業務指標</h3>
              <div class="space-y-3">
                <BusinessMetricCard
                  v-for="metric in businessMetrics"
                  :key="metric.key"
                  :title="metric.title"
                  :subtitle="metric.subtitle"
                  :value="metric.value"
                  :icon="metric.icon"
                  :value-color="metric.valueColor"
                  :compact="true"
                />
              </div>
            </n-card>
          </div>
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ChartCard title="📦 Monthly Purchase Volume">
          <PurchaseBarChart />
        </ChartCard>
        <ChartCard title="📈 Revenue Trend">
          <SalesChart />
        </ChartCard>
      </div>
    </div>
  </main>
</template>
<script setup>
import { computed, ref, onMounted } from "vue";
import { NCard, NStatistic, NText } from "naive-ui";
import {
  WalletOutline,
  CartOutline,
  TrendingUpOutline,
} from "@vicons/ionicons5";

// store
import { useBusinessStore } from "@/stores/useBusinessStore";
import { useAuthStore } from "@/stores/useAuthStore";

import SalesChart from "@/components/charts/Chart/SalesChart.vue";
import PurchaseBarChart from "@/components/charts/Chart/PurchaseBarChart.vue";
import BusinessMetricCard from "@/components/common/BusinessMetricCard.vue";
import ChartCard from "@/components/common/ChartCard.vue";
import UserProfile from "@/components/common/UserProfile.vue";

const store = useBusinessStore();
const authStore = useAuthStore();

// 當前日期
const currentDate = ref("");
const loginDays = ref(1);
const onlineTime = ref("0分鐘");

// 初始化數據
onMounted(() => {
  // 設置當前日期
  currentDate.value = new Date().toLocaleDateString("zh-TW", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  // 模擬登入天數（實際應該從後端獲取）
  loginDays.value = Math.floor(Math.random() * 365) + 1 + "天";

  // 模擬在線時長
  const startTime = Date.now();
  setInterval(() => {
    const minutes = Math.floor((Date.now() - startTime) / 60000);
    onlineTime.value = minutes > 0 ? `${minutes}分鐘` : "剛剛";
  }, 60000);
});

// 業務指標配置
const businessMetrics = computed(() => [
  {
    key: "revenue",
    title: "營業額",
    subtitle: "Revenue",
    value: `$${(parseFloat(store.revenue) || 0).toLocaleString()}`,
    icon: WalletOutline,
    valueColor: "green",
  },
  {
    key: "cost",
    title: "成本",
    subtitle: "Cost",
    value: `$${(parseFloat(store.cost) || 0).toLocaleString()}`,
    icon: CartOutline,
    valueColor: "red",
  },
  {
    key: "profit",
    title: "利潤",
    subtitle: "Profit",
    value: `$${(parseFloat(store.profit) || 0).toLocaleString()}`,
    icon: TrendingUpOutline,
    valueColor: "green",
  },
]);
</script>

<style>
.dark .bg-blue-50 {
  background-color: var(--color-blue-500);
}
.dark .bg-green-50 {
  background-color: var(--color-cyan-500);
}
.dark .bg-pink-50 {
  background-color: var(--color-pink-500);
}

.dark .bg-blue-50 div,
.dark .bg-blue-50 span,
.dark .bg-green-50 div,
.dark .bg-green-50 span,
.dark .bg-pink-50 div,
.dark .bg-pink-50 span {
  color: #fff !important;
}
</style>
