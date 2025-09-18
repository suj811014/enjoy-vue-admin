<template>
  <div class="chatbot-header">
    <div class="header-content">
      <img
        :src="chat_ai_icon"
        alt="AI Icon"
        class="chat-ai-icon"
      />
      <h3 class="header-title">AI 智慧助手</h3>
    </div>
    <div class="header-actions">
      <n-button text @click="$emit('minimize')" class="minimize-btn">
        <template #icon>
          <n-icon><RemoveOutline /></n-icon>
        </template>
      </n-button>
      <n-button text @click="$emit('close')" class="close-btn">
        <template #icon>
          <n-icon><CloseOutline /></n-icon>
        </template>
      </n-button>
    </div>
  </div>
</template>

<script setup>
import '@/assets/css/chatbot.css';
import { NButton, NIcon } from "naive-ui";
import chat_ai_icon from '/src/assets/img/enjoy_ai.png';
import { CloseOutline, RemoveOutline } from "@vicons/ionicons5";

defineEmits(["minimize", "close"]);
</script>
