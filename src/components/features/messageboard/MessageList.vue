<template>
  <div class="message-list">
    <!-- 工具列 -->
    <div class="message-toolbar">
      <div class="toolbar-actions">
        <n-checkbox v-model:checked="selectAll" @update:checked="handleSelectAll" />
        <n-button size="small" @click="$emit('mark-as-read')" :disabled="selectedMessages.length === 0">
          <template #icon>
            <n-icon :component="Mail" />
          </template>
          標記已讀
        </n-button>
        <n-button size="small" @click="$emit('delete-messages')" :disabled="selectedMessages.length === 0">
          <template #icon>
            <n-icon :component="TrashBin" />
          </template>
          刪除
        </n-button>
      </div>
    </div>

    <!-- 留言項目 -->
    <div class="message-items">
      <div 
        v-for="message in messages" 
        :key="message.id"
        :class="['message-item', { 
          selected: selectedMessages.includes(message.id),
          unread: !message.isRead,
          starred: message.isStarred
        }]"
        @click="$emit('select-message', message)"
      >
        <div class="message-checkbox">
          <n-checkbox 
            :checked="selectedMessages.includes(message.id)"
            @update:checked="(checked) => toggleMessageSelection(message.id, checked)"
            @click.stop
          />
        </div>

        <div class="message-star" @click.stop="$emit('toggle-star', message.id)">
          <n-icon :component="message.isStarred ? Star : StarOutline" />
        </div>

        <div class="message-avatar">
          <n-avatar
            :size="40"
            :src="message.avatar"
            :style="{ backgroundColor: message.avatarColor }"
          >
            {{ message.senderName.charAt(0) }}
          </n-avatar>
        </div>

        <div class="message-info">
          <div class="message-header">
            <span class="sender-name">{{ message.senderName }}</span>
            <span class="message-subject">{{ message.subject }}</span>
            <div class="message-badges">
              <n-tag 
                v-if="message.category" 
                size="small" 
                :type="getCategoryType(message.category)"
              >
                {{ message.category }}
              </n-tag>
              <span v-if="!message.isReplied" class="unreplied-badge">未回覆</span>
            </div>
          </div>
          <div class="message-preview">{{ message.preview }}</div>
        </div>

        <div class="message-time">
          {{ formatTime(message.createdAt) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { NCheckbox, NButton, NIcon, NAvatar, NTag } from 'naive-ui';
import { 
  MailOutline as Mail,
  TrashBinOutline as TrashBin,
  StarOutline,
  Star
} from '@vicons/ionicons5';

const props = defineProps({
  messages: {
    type: Array,
    required: true
  },
  selectedMessages: {
    type: Array,
    default: () => []
  }
});

const emit = defineEmits([
  'update:selectedMessages',
  'select-message',
  'toggle-star',
  'mark-as-read',
  'delete-messages'
]);

const selectAll = ref(false);

// 計算屬性和方法
const handleSelectAll = (checked) => {
  if (checked) {
    emit('update:selectedMessages', props.messages.map(m => m.id));
  } else {
    emit('update:selectedMessages', []);
  }
};

const toggleMessageSelection = (id, checked) => {
  let newSelection = [...props.selectedMessages];
  if (checked) {
    newSelection.push(id);
  } else {
    newSelection = newSelection.filter(msgId => msgId !== id);
  }
  emit('update:selectedMessages', newSelection);
};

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

const formatTime = (date) => {
  const now = new Date();
  const diff = now - date;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  
  if (days === 0) {
    return date.toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' });
  } else if (days === 1) {
    return '昨天';
  } else if (days < 7) {
    return `${days}天前`;
  } else {
    return date.toLocaleDateString('zh-TW', { month: 'short', day: 'numeric' });
  }
};

// 監聽選中狀態變化
watch(() => props.selectedMessages.length, () => {
  selectAll.value = props.selectedMessages.length === props.messages.length && props.messages.length > 0;
});
</script>

<style scoped>
.message-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.message-toolbar {
  padding: 12px 16px;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.toolbar-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.message-items {
  flex: 1;
  overflow-y: auto;
}

.message-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #f1f5f9;
  cursor: pointer;
  transition: background-color 0.2s;
}

.message-item:hover {
  background: #f8fafc;
}

.message-item.selected {
  background: #e0e7ff;
}

.message-item.unread {
  background: #fefefe;
  font-weight: 500;
}

.message-item.unread .sender-name {
  font-weight: 600;
}

.message-checkbox,
.message-star {
  margin-right: 12px;
  cursor: pointer;
}

.message-star {
  color: #fbbf24;
}

.message-avatar {
  margin-right: 12px;
}

.message-info {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.sender-name {
  font-weight: 500;
  color: #111827;
}

.message-subject {
  color: #374151;
}

.message-badges {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
}

.unreplied-badge {
  background: #fef3c7;
  color: #92400e;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
  font-weight: 500;
}

.message-preview {
  color: #6b7280;
  font-size: 14px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.message-time {
  color: #9ca3af;
  font-size: 12px;
  margin-left: 12px;
  white-space: nowrap;
}
</style>