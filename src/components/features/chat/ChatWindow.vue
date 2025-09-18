<template>
  <div class="chatbot-window">
    <!-- 聊天窗口標題列 -->
    <chat-header 
      @minimize="$emit('minimize')" 
      @close="$emit('close')"
    />

    <!-- 聊天內容區 -->
    <div class="chatbot-content">
      <!-- 初始狀態的快速提問 -->
      <quick-questions
        v-if="isInitial"
        :questions="quickQuestions"
        @select-question="$emit('send-message', $event)"
      />

      <!-- 聊天訊息區 -->
      <chat-message-list
        v-else
        ref="messageListRef"
        :messages="messages"
        :is-loading="isLoading"
      />
    </div>

    <!-- 輸入區域 -->
    <div class="chatbot-input">
      <chat-input 
        :is-loading="isLoading" 
        @send="$emit('send-message', $event)"
        placeholder="輸入您的問題..."
      />
    </div>
  </div>
</template>

<script setup>
import '@/assets/css/chatbot.css';
import { ref } from 'vue';
import ChatHeader from './ChatHeader.vue';
import QuickQuestions from './QuickQuestions.vue';
import ChatMessageList from './ChatMessageList.vue';
import ChatInput from './ChatInput.vue';

defineProps({
  isInitial: {
    type: Boolean,
    default: true
  },
  messages: {
    type: Array,
    default: () => []
  },
  isLoading: {
    type: Boolean,
    default: false
  },
  quickQuestions: {
    type: Array,
    default: () => ['今日營收？', '今日產量？', '今日營運總結']
  }
});

defineEmits(['minimize', 'close', 'send-message']);

const messageListRef = ref(null);

// 暴露滾動方法給父組件
defineExpose({
  scrollToBottom: () => {
    if (messageListRef.value) {
      messageListRef.value.scrollToBottom();
    }
  }
});
</script>