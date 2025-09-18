<template>
  <div class="w-full h-[500px]">
    <v-chart :option="chartOptions" autoresize />
  </div>
</template>
<script setup>
import { ref, onMounted } from "vue";
import { use } from "echarts/core";
import VChart from "vue-echarts";
import { CanvasRenderer } from "echarts/renderers";
import { MapChart } from "echarts/charts";
import {
  TooltipComponent,
  VisualMapComponent,
  TitleComponent,
} from "echarts/components";
import * as echarts from "echarts";
import { feature } from "topojson-client"; // 👈 關鍵：轉換用

use([
  CanvasRenderer,
  MapChart,
  TooltipComponent,
  VisualMapComponent,
  TitleComponent,
]);

const chartOptions = ref({});

const inventoryData = [
  { name: "臺北市", value: 120 },
  { name: "桃園市", value: 150 },
  { name: "臺中市", value: 200 },
  { name: "臺南市", value: 90 },
  { name: "高雄市", value: 170 },
];

onMounted(async () => {
  // 1. 載入 TopoJSON
  const response = await fetch(
    "https://cdn.jsdelivr.net/gh/jason2506/Taiwan.TopoJSON/topojson/counties.json"
  );
  const topo = await response.json();

  // 2. 轉換成 GeoJSON
  const geojson = feature(topo, topo.objects.map);

  console.log("GeoJSON:", geojson);
  console.log(
    "縣市名稱列表:",
    geojson.features.map((f) => f.properties.name)
  );

  // 3. 註冊地圖
  echarts.registerMap("Taiwan", geojson);

  // 4. 設定圖表
  chartOptions.value = {
    title: { text: "📦 Inventory by Region", left: "center" },
    tooltip: { trigger: "item", formatter: "{b}<br/>存量: {c} 件" },
    visualMap: {
      min: 0,
      max: 200,
      left: "left",
      top: "bottom",
      text: ["高", "低"],
      inRange: { color: ["#e0f3f8", "#74add1", "#4575b4"] },
      calculable: true,
    },
    series: [
      {
        name: "存量",
        type: "map",
        map: "Taiwan",
        roam: true,
        emphasis: { label: { show: true } },
        itemStyle: { areaColor: "#f5f5f5", borderColor: "#999" },
        label: {
          show: true, // ✅ 直接顯示
          formatter: ({ name }) => {
            const item = inventoryData.find((d) => d.name === name);
            return item ? item.value : "";
          },
          color: "#000",
          fontSize: 12,
        },
        data: inventoryData,
        zoom: 1,
        center: [121, 24],
      },
    ],
  };
});
</script>
