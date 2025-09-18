<template>
  <div>
    <!-- 聊天按鈕 (縮起狀態) -->
    <n-button
      v-if="!isMinimized"
      circle
      type="primary"
      size="large"
      class="chat-toggle-btn"
      @click="$emit('open')"
    >
      <img
        :src="chat_ai_icon"
        alt="AI Icon"
        class="chat-ai-toggle-icon"
      />
    </n-button>

    <!-- 最小化狀態的按鈕 -->
    <n-button
      v-else
      circle
      type="primary"
      size="medium"
      class="chat-minimized-btn"
      @click="$emit('open')"
    >
      <img
        :src="chat_ai_icon"
        alt="AI Icon"
        class="chat-ai-toggle-icon"
      />
      <n-badge
        v-if="unreadCount > 0"
        :value="unreadCount"
        class="unread-badge"
      />
    </n-button>
  </div>
</template>

<script setup>
import '@/assets/css/chatbot.css';
import { NButton, NBadge } from "naive-ui";
import chat_ai_icon from '/src/assets/img/enjoy_ai.png';

defineProps({
  isMinimized: {
    type: Boolean,
    default: false,
  },
  unreadCount: {
    type: Number,
    default: 0,
  },
});

defineEmits(["open"]);
</script>