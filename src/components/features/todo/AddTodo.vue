<template>
  <div>
    <h3>請輸入待辦事項</h3>
    <n-form label-placement="top">
      <n-input v-model:value="form.name" placeholder="請輸入待辦事項" class="mb-3" />

      <n-form-item
        label="重要性"
        path="priority"
        :rules="[{ required: true, message: '請選擇重要性' }]"
      >
        <n-select v-model:value="form.priority" :options="priorityOptions" />
      </n-form-item>

      <n-form-item label="代表顏色">
        <n-color-picker v-model:value="form.color" />
      </n-form-item>

      <n-form-item>
        <n-button type="primary" @click="submitTodo" class="w-100">加入</n-button>
      </n-form-item>
    </n-form>
  </div>
</template>

<script setup>
import { reactive } from "vue";
import {
  NForm,
  NFormItem,
  NInput,
  NSelect,
  NButton,
  NColorPicker,
} from "naive-ui";

const emit = defineEmits(["add-todo"]);

const form = reactive({
  name: "",
  priority: "",
  color: "#000000",
});

const priorityOptions = [
  { label: "請選擇重要性", value: "" },
  { label: "Medium", value: "Medium" },
  { label: "Important", value: "Important" },
];

function submitTodo() {
  if (!form.name || !form.priority) return;
  emit("add-todo", {
    name: form.name,
    priority: form.priority,
    color: form.color,
    completed: false,
  });
  // 清空表單
  form.name = "";
  form.priority = "";
  form.color = "#000000";
}
</script>
