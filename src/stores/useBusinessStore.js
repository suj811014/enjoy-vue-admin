import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useBusinessStore = defineStore("business", () => {
  const revenue = ref("1063907"); // 營業額
  const cost = ref("795673"); // 成本
  const shipment = ref(""); // 出貨量

  const profit = computed(() => {
    const r = parseFloat(revenue.value);
    const c = parseFloat(cost.value);
    return isNaN(r) || isNaN(c) ? 0 : r - c;
  });

  return { revenue, cost, shipment, profit };
});
