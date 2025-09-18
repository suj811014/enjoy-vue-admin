<template>
  <n-card :class="cardClass">
    <div class="flex justify-between items-center">
      <n-icon :size="compact ? '24' : '32'">
        <component :is="icon" />
      </n-icon>
      <div :class="titleClass">{{ title }} ({{ subtitle }})</div>
      <div :class="valueClass">
        {{ value }}
      </div>
    </div>
  </n-card>
</template>

<script setup>
import { computed } from "vue";
import { NCard, NIcon } from "naive-ui";

const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  subtitle: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  icon: {
    type: Object,
    required: true,
  },
  valueColor: {
    type: String,
    default: "default",
    validator: (value) =>
      ["green", "red", "blue", "yellow", "default"].includes(value),
  },
  compact: {
    type: Boolean,
    default: false,
  },
});

const cardClass = computed(() => {
  const baseClass = "!rounded-lg";
  return props.compact
    ? `${baseClass} shadow-sm p-1`
    : `${baseClass} shadow-lg p-2`;
});

const titleClass = computed(() => {
  return props.compact
    ? "mt-1 text-sm font-bold mb-1"
    : "mt-2 text-md font-bold mb-[12px]";
});

const valueClass = computed(() => {
  const colorMap = {
    green: "text-green-600",
    red: "text-red-600",
    blue: "text-blue-600",
    yellow: "text-yellow-600",
    default: "",
  };
  const colorClass = colorMap[props.valueColor] || "";
  const sizeClass = props.compact ? "text-lg" : "text-2xl";
  return `${sizeClass} font-bold ${colorClass}`;
});
</script>
