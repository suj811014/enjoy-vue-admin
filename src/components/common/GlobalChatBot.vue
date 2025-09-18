<template>
  <div class="global-chatbot">
    <!-- 聊天窗口 -->
    <chat-window
      v-if="isOpen"
      ref="chatWindowRef"
      :is-initial="isInitial"
      :messages="messages"
      :is-loading="isLoading"
      :quick-questions="quickQuestions"
      @minimize="minimizeChat"
      @close="closeChat" 
      @send-message="handleSendMessage"
    />

    <!-- 聊天按鈕 -->
    <chat-toggle-button
      v-if="!isOpen"
      :is-minimized="isMinimized"
      :unread-count="unreadCount"
      @open="openChat"
    />
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue';
import { useChatBot } from '@/composables/useChatBot';
import ChatWindow from '../features/chat/ChatWindow.vue';
import ChatToggleButton from '../features/chat/ChatToggleButton.vue';

// 使用聊天機器人邏輯
const {
  isOpen,
  isMinimized,
  isInitial,
  isLoading,
  unreadCount,
  messages,
  quickQuestions,
  openChat,
  closeChat,
  minimizeChat,
  handleSendMessage
} = useChatBot();

const chatWindowRef = ref(null);

// 監聽訊息變化，自動滾動
watch(() => messages.length, async () => {
  if (!isInitial.value && chatWindowRef.value) {
    await nextTick();
    chatWindowRef.value.scrollToBottom();
  }
});
</script>

<style scoped>
.global-chatbot {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
}

/* 響應式設計 */
@media (max-width: 768px) {
  .global-chatbot {
    bottom: 15px;
    right: 15px;
  }
}
</style>
