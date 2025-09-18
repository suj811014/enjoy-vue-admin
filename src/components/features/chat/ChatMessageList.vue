<template>
  <div class="chat-messages" ref="chatContainer">
    <chat-message
      v-for="(msg, idx) in messages"
      :key="idx"
      :role="msg.role"
      :content="msg.content"
    />

    <!-- 載入中動畫 -->
    <div v-if="isLoading" class="loading-message">
      <img
        :src="chat_ai_icon"
        alt="AI Icon"
        class="chat-ai-icon"
      />
      <n-spin size="small" />
    </div>
  </div>
</template>

<script setup>
import "@/assets/css/chatbot.css";
import { ref, nextTick, watch } from "vue";
import { NSpin } from "naive-ui";
import chat_ai_icon from '/src/assets/img/enjoy_ai.png';
import ChatMessage from "./ChatMessage.vue";

const props = defineProps({
  messages: {
    type: Array,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});

const chatContainer = ref(null);

// 自動滾動到最新訊息
const scrollToBottom = async () => {
  await nextTick();
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
  }
};

// 監聽訊息變化，自動滾動
watch(
  () => props.messages.length,
  () => {
    scrollToBottom();
  }
);

// 暴露方法給父組件
defineExpose({
  scrollToBottom,
});
</script>
