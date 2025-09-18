<template>
  <div class="flex items-start" :class="role === 'user' ? 'justify-end' : 'justify-start'">
    <!-- AI 頭像 -->
    <n-avatar
      v-if="role !== 'user'"
      class="mt-1 mr-2"
      round
      size="small"
      :src="enjoy_ai"
    />

    <!-- 訊息氣泡 -->
    <div
      :class="[
        'max-w-[70%] rounded-lg p-3 shadow-sm',
        role === 'user'
          ? 'bg-purple-50 text-purple-800 rounded-br-none'
          : 'bg-white text-gray-800 rounded-bl-none',
      ]"
    >
      <div
        class="markdown-body"
        :class="role === 'user' ? 'text-purple-900' : 'text-gray-800'"
        v-html="renderedContent"
      ></div>
    </div>

    <!-- 使用者頭像 -->
    <n-avatar
      v-if="role === 'user'"
      class="mt-1 ml-2"
      round
      size="small"
      src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
    />
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { NAvatar } from 'naive-ui';
import enjoy_ai from '@/assets/img/enjoy_ai.png';
import { useMarkdown } from '@/composables/useMarkdown';

const props = defineProps({
  role: {
    type: String,
    required: true,
    validator: (value) => ['user', 'assistant', 'system'].includes(value),
  },
  content: {
    type: String,
    required: true,
  },
});

const { md } = useMarkdown();
const renderedContent = computed(() => {
  return props.role === 'assistant' ? md.render(props.content) : props.content;
});
</script>

<style scoped>
.markdown-body pre {
  margin: 0.5em 0;
  padding: 0.5em;
  background: #f6f8fa;
  border-radius: 6px;
  overflow-x: auto;
}

.markdown-body code {
  font-family: "Fira Code", monospace;
}

/* 暗色模式下的程式碼區塊樣式調整 */
.markdown-body pre {
  background: #1a1a1a;
  color: #e5e5e5;
}

/* 使用者訊息中的程式碼區塊樣式 */
.text-white .markdown-body pre {
  background: rgba(0, 0, 0, 0.2);
  color: #ffffff;
  border: none;
}
</style>
