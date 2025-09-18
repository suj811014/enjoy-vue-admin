<template>
  <div class="bg-white p-4 shadow-lg">
    <div class="max-w-4xl mx-auto flex gap-2">
      <n-input
        v-model:value="inputValue"
        type="textarea"
        :autosize="{ minRows: 1, maxRows: 4 }"
        placeholder="輸入訊息..."
        class="flex-1"
        @keydown="handleKeydown"
      />
      <n-button
        type="primary"
        :loading="isLoading"
        :disabled="isLoading || !inputValue.trim()"
        @click="handleSend"
      >
        送出
      </n-button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { NInput, NButton } from 'naive-ui';

const props = defineProps({
  isLoading: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['send']);

const inputValue = ref('');

const handleSend = () => {
  if (!inputValue.value.trim() || props.isLoading) return;
  emit('send', inputValue.value);
  inputValue.value = '';
};

const handleKeydown = (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    handleSend();
  }
};
</script>

<style scoped>
:deep(.n-input) {
  border-radius: 8px;
}

:deep(.n-button) {
  border-radius: 8px;
  min-width: 80px;
}
</style>
