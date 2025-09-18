<template>
  <div class="flex flex-col h-3/4 bg-gray-100">
    <!-- 標題列 -->
    <div class="bg-white shadow-sm p-4 flex items-center">
      <n-avatar
        class="mr-3"
        round
        size="small"
      :src="enjoy_ai"
      />
      <h1 class="text-xl font-bold text-gray-800">AI 智慧助手</h1>
    </div>

    <!-- 聊天內容區 -->
    <div class="flex-1 overflow-y-auto p-4 space-y-4" ref="chatContainer">
      <chat-message
        v-for="(msg, idx) in messages"
        :key="idx"
        :role="msg.role"
        :content="msg.content"
      />

      <!-- 載入中動畫 -->
      <div v-if="isLoading" class="flex items-start">
        <n-avatar
          class="mt-1 mr-2"
          round
          size="small"
          :src="enjoy_ai"
        />
        <n-spin size="small" />
      </div>
    </div>

    <!-- 輸入區域 -->
    <chat-input :is-loading="isLoading" @send="handleSendMessage" />
  </div>
</template>

<script setup>
import { ref, reactive, nextTick, onMounted } from "vue";
import { NSpin, NAvatar } from "naive-ui";
import enjoy_ai from '@/assets/img/enjoy_ai.png';
import { chatWithGPT } from "@/services/openai";

import ChatMessage from "@/components/features/chat/ChatMessage.vue";
import ChatInput from "@/components/features/chat/ChatInput.vue";

const messages = reactive([
  {
    role: "system",
    content: `[日期: ${
      new Date().toISOString().split("T")[0]
    }] <br> 你好，我是最貼心的 Enjoy AI 助手，需要我提供什麼幫助嗎？`,
  },
]);
const isLoading = ref(false);
const chatContainer = ref(null);

// 自動滾動到最新訊息
const scrollToBottom = async () => {
  await nextTick();
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
  }
};

const handleSendMessage = async (message) => {
  if (isLoading.value) return;

  messages.push({ role: "user", content: message });
  await scrollToBottom();

  isLoading.value = true;
  try {
    const reply = await chatWithGPT(messages);
    messages.push({ role: "assistant", content: reply });
  } catch (err) {
    messages.push({
      role: "assistant",
      content: "❌ 呼叫失敗: " + err.message,
    });
  } finally {
    isLoading.value = false;
    await scrollToBottom();
  }
};

onMounted(() => {
  scrollToBottom();
});
</script>
<style scoped></style>
