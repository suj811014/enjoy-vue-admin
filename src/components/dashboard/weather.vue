<template>
  <n-card class="shadow-lg p-2 !rounded-lg">
    <div class="mt-2 text-sm font-bold mb-[12px]">Weather</div>
    <div class="flex justify-between items-center">
      <n-icon size="32" width="20%"><SunnyOutline /></n-icon>
      <div class="w-50">
        <h6 class="mb-1 font-bold">Taipei City</h6>
        <div class="text-xs">
          <div class="text-warning">Sunny</div>
          Precipitation: 50%
        </div>
      </div>
      <div>
        <h6 class="text-2xl font-bold">31°</h6>
        <div class="text-xs">32° / 25°</div>
      </div>
    </div>
  </n-card>
</template>
<script setup>
import { SunnyOutline } from "@vicons/ionicons5";
</script>