<template>
  <div>
    <h3>Important 重要性待辦</h3>
    <ul>
      <li v-for="todo in todos" :key="todo.name" :style="{ color: todo.color }">
        {{ todo.name }}
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  todos: Array
})
</script>
