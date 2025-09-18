<template>
  <div class="message-sidebar">
    <!-- 新留言按鈕 -->
    <n-button type="primary" block class="compose-btn">
      <template #icon>
        <n-icon :component="Add" />
      </template>
      新增留言
    </n-button>

    <!-- 分類列表 -->
    <div class="category-list">
      <div 
        v-for="category in categories" 
        :key="category.key"
        :class="['category-item', { active: activeCategory === category.key }]"
        @click="$emit('update:activeCategory', category.key)"
      >
        <n-icon :component="category.icon" />
        <span class="category-name">{{ category.name }}</span>
        <span v-if="category.count > 0" class="category-count">{{ category.count }}</span>
      </div>
    </div>

    <!-- 其他分類 -->
    <div class="other-categories">
      <h4>其他</h4>
      <div 
        v-for="other in otherCategories" 
        :key="other.key"
        :class="['category-item', { active: activeCategory === other.key }]"
        @click="$emit('update:activeCategory', other.key)"
      >
        <n-icon :component="other.icon" />
        <span class="category-name">{{ other.name }}</span>
      </div>
    </div>

    <!-- 留言類別標籤 -->
    <div class="message-labels">
      <h4>留言類別</h4>
      <div 
        v-for="label in messageLabels" 
        :key="label.key"
        :class="['label-item', { active: activeLabel === label.key }]"
        @click="$emit('update:activeLabel', label.key)"
      >
        <span class="label-color" :style="{ backgroundColor: label.color }"></span>
        <span class="label-name">{{ label.name }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { NButton, NIcon } from 'naive-ui';
import { 
  Add,
  MailOutline as Mail,
  TrashBinOutline as TrashBin,
  StarOutline,
  SendOutline as Send,
  ArchiveOutline as Archive,
  FolderOpenOutline as FolderOpen,
  BanOutline as Spam,
  ChatbubbleEllipsesOutline as Chat
} from '@vicons/ionicons5';

defineProps({
  activeCategory: {
    type: String,
    required: true
  },
  activeLabel: {
    type: String,
    default: ''
  },
  categories: {
    type: Array,
    default: () => [
      { key: 'inbox', name: '收件箱', icon: Mail, count: 21 },
      { key: 'sent', name: '已發送', icon: Send, count: 0 },
      { key: 'starred', name: '已加星號', icon: StarOutline, count: 3 },
      { key: 'scheduled', name: '待處理', icon: Archive, count: 5 }
    ]
  },
  otherCategories: {
    type: Array,
    default: () => [
      { key: 'all', name: '所有留言', icon: FolderOpen },
      { key: 'trash', name: '垃圾桶', icon: TrashBin },
      { key: 'spam', name: '垃圾郵件', icon: Spam },
      { key: 'chats', name: '聊天記錄', icon: Chat }
    ]
  },
  messageLabels: {
    type: Array,
    default: () => [
      { key: 'inquiry', name: '一般詢問', color: '#3b82f6' },
      { key: 'complaint', name: '客訴問題', color: '#ef4444' },
      { key: 'suggestion', name: '建議回饋', color: '#10b981' },
      { key: 'cooperation', name: '合作提案', color: '#f59e0b' },
      { key: 'technical', name: '技術支援', color: '#8b5cf6' }
    ]
  }
});

defineEmits(['update:activeCategory', 'update:activeLabel']);
</script>

<style scoped>
.message-sidebar {
  width: 250px;
  border-right: 1px solid #e5e7eb;
  padding: 16px;
  overflow-y: auto;
}

.compose-btn {
  margin-bottom: 20px;
}

.category-list {
  margin-bottom: 24px;
}

.category-item {
  display: flex;
  align-items: center;
  padding: 8px 12px;
  cursor: pointer;
  border-radius: 6px;
  margin-bottom: 2px;
  transition: background-color 0.2s;
}

.category-item:hover {
  background: #f3f4f6;
}

.category-item.active {
  background: #e0e7ff;
  color: #3730a3;
  font-weight: 500;
}

.category-name {
  flex: 1;
  margin-left: 8px;
}

.category-count {
  background: #ef4444;
  color: white;
  padding: 2px 6px;
  border-radius: 12px;
  font-size: 12px;
  min-width: 18px;
  text-align: center;
}

.other-categories,
.message-labels {
  margin-top: 24px;
}

.other-categories h4,
.message-labels h4 {
  font-size: 12px;
  color: #6b7280;
  text-transform: uppercase;
  margin-bottom: 8px;
  font-weight: 600;
}

.label-item {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  cursor: pointer;
  border-radius: 6px;
  margin-bottom: 2px;
  transition: background-color 0.2s;
}

.label-item:hover {
  background: #f3f4f6;
}

.label-item.active {
  background: #f3f4f6;
}

.label-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 8px;
}
</style>