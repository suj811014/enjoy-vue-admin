<template>
  <main>
    <div class="mb-4">
      <!-- <h1>{{ title }}</h1> -->
      <!-- <h3>{{ subtitle }}</h3> -->
    </div>
    <div class="flex justify-center">
      <n-grid :x-gap="24" :y-gap="24" :cols="24">
        <n-grid-item :span="24">
          <div class="todo-container bg-white p-6 rounded-lg shadow-md">
            <n-form label-placement="top">
              <n-input
                v-model:value="newTodo"
                placeholder="請輸入待辦事項"
                class="mb-3"
              />
              <n-button
                type="primary"
                @click="addTodo"
                :disabled="!newTodo.trim()"
                class="w-100 mb-4"
                >新增</n-button
              >
            </n-form>
            <n-list bordered>
              <n-list-item v-for="(todo, index) in todos" :key="index">
                <div class="flex items-center justify-between mb-3">
                  <div
                    :class="[
                      'text-base',
                      todo.done
                        ? 'line-through text-gray-400'
                        : 'text-gray-800',
                    ]"
                  >
                    {{ index + 1 }}. {{ todo.text }}
                  </div>
                  <div class="flex gap-2">
                    <n-button size="small" @click="toggleDone(index)">
                      {{ todo.done ? "取消完成" : "完成" }}
                    </n-button>
                    <n-button
                      size="small"
                      type="error"
                      @click="removeTodo(index)"
                      >刪除</n-button
                    >
                  </div>
                </div>
              </n-list-item>
            </n-list>

            <div
              v-if="todos.length === 0"
              class="text-center text-gray-500 mt-4"
            >
              🎉 沒有待辦事項！
            </div>
          </div>
        </n-grid-item>
      </n-grid>
    </div>
  </main>
</template>
<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from "vue";
import {
  NGrid,
  NGridItem,
  NForm,
  NFormItem,
  NInput,
  NSelect,
  NButton,
  NColorPicker,
} from "naive-ui";

const title = ref("Todo List");
const subtitle = ref("Subtitle");

const newTodo = ref("");
const todos = ref([
  {
    text: "Eating breakfast",
    done: true,
  },
  {
    text: "Yoga Time",
    done: false,
  },
  {
    text: "Reservation for Hotel",
    done: false
  }
]);

const addTodo = () => {
  if (newTodo.value.trim()) {
    todos.value.push({ text: newTodo.value.trim(), done: false });
    newTodo.value = "";
  }
};

const toggleDone = (index) => {
  todos.value[index].done = !todos.value[index].done;
};

const removeTodo = (index) => {
  todos.value.splice(index, 1);
};

// 響應式設定 colSpan：
// 螢幕寬 >= 768px 時 colSpan = 4 (12格中的4格)
// 螢幕寬 < 768px 時 colSpan = 12 (一整行)

// 移除響應式 colSpan，改用固定的 Grid 配置
</script>
<style>
.line-through {
  text-decoration: line-through;
}

@media(min-width: 1288px) {
  .todo-container {
    width: 60%;
    margin: auto;
  }
}

/* .todo-container {
  max-width: 600px;
  width: 100%;
} */
</style>
