<template>
  <div>
    <h3>未完成</h3>
    <n-list bordered>
      <n-list-item
        v-for="todo in todos.filter((t) => !t.completed)"
        :key="todo.name"
        :style="{ color: todo.color }"
      >
        <n-checkbox
          v-model:value="todo.completed"
          @update:value="(val) => toggleCompleted(todo, val)"
        >
          {{ todo.name }}
        </n-checkbox>
      </n-list-item>
    </n-list>

    <h3>已完成</h3>
    <n-list bordered style="margin-top: 1rem">
      <n-list-item
        v-for="todo in todos.filter((t) => t.completed)"
        :key="todo.name"
        :style="{ color: todo.color, textDecoration: 'line-through' }"
      >
        <n-checkbox
          v-model:value="todo.completed"
          @update:value="(val) => toggleCompleted(todo, val)"
        >
          {{ todo.name }}
        </n-checkbox>
      </n-list-item>
    </n-list>
  </div>
</template>

<script setup>
import { NList, NListItem, NCheckbox } from "naive-ui";
defineProps({
  todos: Array,
});
function toggleCompleted(todo, val) {
  todo.completed = val;
}
</script>
