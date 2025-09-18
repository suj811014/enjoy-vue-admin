<template>
  <div class="quick-questions">
    <div class="welcome-message">
      <img
        :src="chat_ai_icon"
        alt="AI Icon"
        class="chat-ai-icon"
      />
      <div class="welcome-text">
        <p>您好！我是 Enjoy AI 助手</p>
        <p>您可以選擇以下快速提問：</p>
      </div>
    </div>

    <div class="question-buttons">
      <n-button
        v-for="question in questions"
        :key="question"
        size="small"
        class="question-btn mr-1"
        @click="$emit('select-question', question)"
      >
        {{ question }}
      </n-button>
    </div>
  </div>
</template>

<script setup>
import '@/assets/css/chatbot.css';
import { NButton } from "naive-ui";
import chat_ai_icon from '/src/assets/img/enjoy_ai.png';

defineProps({
  questions: {
    type: Array,
    default: () => ["今日營收？", "今日產量？", "今日營運總結"],
  },
});

defineEmits(["select-question"]);
</script>
