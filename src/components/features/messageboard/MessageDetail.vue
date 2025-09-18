<template>
  <div class="message-detail">
    <div class="detail-header">
      <div class="detail-actions">
        <n-button size="small" @click="$emit('close')">
          <template #icon>
            <n-icon :component="ArrowBack" />
          </template>
        </n-button>
        <n-button size="small" @click="$emit('reply')">
          <template #icon>
            <n-icon :component="Reply" />
          </template>
          回覆
        </n-button>
        <n-button size="small" @click="$emit('delete', message.id)">
          <template #icon>
            <n-icon :component="TrashBin" />
          </template>
          刪除
        </n-button>
      </div>
    </div>

    <div class="detail-content">
      <div class="message-header-detail">
        <div class="sender-info">
          <n-avatar :size="48" :src="message.avatar" :style="{ backgroundColor: message.avatarColor }">
            {{ message.senderName.charAt(0) }}
          </n-avatar>
          <div class="sender-details">
            <h3>{{ message.subject }}</h3>
            <div class="sender-contact">
              <p><strong>姓名：</strong>{{ message.senderName }}</p>
              <p><strong>Email：</strong>{{ message.email }}</p>
              <p><strong>電話：</strong>{{ message.phone }}</p>
              <p><strong>類別：</strong>{{ message.category }}</p>
            </div>
          </div>
        </div>
        <div class="message-meta">
          <p>{{ formatFullTime(message.createdAt) }}</p>
          <n-tag :type="getCategoryType(message.category)">
            {{ message.category }}
          </n-tag>
        </div>
      </div>

      <div class="message-body">
        <p>{{ message.content }}</p>
      </div>

      <!-- 回覆區域 -->
      <div v-if="showReplyForm" class="reply-form">
        <h4>回覆留言</h4>
        <n-input
          v-model:value="replyContent"
          type="textarea"
          :autosize="{ minRows: 4, maxRows: 8 }"
          placeholder="輸入回覆內容..."
        />
        <div class="reply-actions">
          <n-button @click="$emit('cancel-reply')">取消</n-button>
          <n-button type="primary" @click="$emit('send-reply', replyContent)">送出回覆</n-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';
import { NButton, NIcon, NAvatar, NTag, NInput } from 'naive-ui';
import { 
  ArrowBack,
  ReturnUpBackOutline as Reply,
  TrashBinOutline as TrashBin
} from '@vicons/ionicons5';

const props = defineProps({
  message: {
    type: Object,
    required: true
  },
  showReplyForm: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close', 'reply', 'delete', 'send-reply', 'cancel-reply']);

const replyContent = ref('');

const getCategoryType = (category) => {
  const typeMap = {
    '一般詢問': 'info',
    '客訴問題': 'error',
    '建議回饋': 'success',
    '合作提案': 'warning',
    '技術支援': 'default'
  };
  return typeMap[category] || 'default';
};

const formatFullTime = (date) => {
  return date.toLocaleString('zh-TW', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// 監聽回覆表單狀態變化，重置內容
watch(() => props.showReplyForm, (newVal) => {
  if (!newVal) {
    replyContent.value = '';
  }
});
</script>

<style scoped>
.message-detail {
  width: 400px;
  background: white;
  border-left: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.detail-header {
  padding: 12px 16px;
  border-bottom: 1px solid #e5e7eb;
}

.detail-actions {
  display: flex;
  gap: 8px;
}

.detail-content {
  flex: 1;
  padding: 16px;
  overflow-y: auto;
}

.message-header-detail {
  margin-bottom: 24px;
}

.sender-info {
  display: flex;
  margin-bottom: 16px;
}

.sender-details {
  margin-left: 12px;
  flex: 1;
}

.sender-details h3 {
  margin: 0 0 8px 0;
  font-size: 18px;
  color: #111827;
}

.sender-contact p {
  margin: 4px 0;
  font-size: 14px;
  color: #6b7280;
}

.message-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #6b7280;
}

.message-body {
  line-height: 1.6;
  color: #374151;
  margin-bottom: 24px;
}

.reply-form {
  border-top: 1px solid #e5e7eb;
  padding-top: 16px;
}

.reply-form h4 {
  margin-bottom: 12px;
  color: #111827;
}

.reply-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}

/* 響應式設計 */
@media (max-width: 1200px) {
  .message-detail {
    width: 350px;
  }
}

@media (max-width: 768px) {
  .message-detail {
    position: absolute;
    right: 0;
    top: 0;
    bottom: 0;
    width: 100%;
    z-index: 10;
  }
}
</style>