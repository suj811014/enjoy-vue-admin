<template>
  <div class="message-board">
    <!-- 搜尋列 -->
    <div class="message-search">
      <n-input
        v-model:value="searchKeyword"
        placeholder="搜尋留言..."
        clearable
      >
        <template #prefix>
          <n-icon :component="SearchOutline" />
        </template>
      </n-input>
    </div>

    <div class="message-content">
      <!-- 側邊欄 -->
      <MessageSidebar
        v-model:active-category="activeCategory"
        v-model:active-label="activeLabel"
        :categories="categories"
        :other-categories="otherCategories"
        :message-labels="messageLabels"
      />

      <!-- 留言列表 -->
      <MessageList
        :messages="filteredMessages"
        v-model:selected-messages="selectedMessages"
        @select-message="selectMessage"
        @toggle-star="toggleStar"
        @mark-as-read="markAsRead"
        @delete-messages="deleteMessages"
      />

      <!-- 留言詳情 -->
      <MessageDetail
        v-if="selectedMessageDetail"
        :message="selectedMessageDetail"
        :show-reply-form="showReplyForm"
        @close="closeDetail"
        @reply="replyMessage"
        @delete="deleteMessage"
        @send-reply="sendReply"
        @cancel-reply="cancelReply"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { NInput, NIcon } from "naive-ui";
import { SearchOutline } from "@vicons/ionicons5";

// 導入子元件
import MessageSidebar from "@/components/features/messageboard/MessageSidebar.vue";
import MessageList from "@/components/features/messageboard/MessageList.vue";
import MessageDetail from "@/components/features/messageboard/MessageDetail.vue";

// 響應式數據
const searchKeyword = ref("");
const activeCategory = ref("inbox");
const activeLabel = ref("");
const selectedMessages = ref([]);
const selectedMessageDetail = ref(null);
const showReplyForm = ref(false);

// 分類定義
const categories = ref([
  { key: "inbox", name: "收件箱", icon: "MailOutline", count: 21 },
  { key: "sent", name: "已發送", icon: "SendOutline", count: 0 },
  { key: "starred", name: "已加星號", icon: "StarOutline", count: 3 },
  { key: "scheduled", name: "待處理", icon: "ArchiveOutline", count: 5 },
]);

const otherCategories = ref([
  { key: "all", name: "所有留言", icon: "FolderOpenOutline" },
  { key: "trash", name: "垃圾桶", icon: "TrashBinOutline" },
  { key: "spam", name: "垃圾郵件", icon: "BanOutline" },
  { key: "chats", name: "聊天記錄", icon: "ChatbubbleEllipsesOutline" },
]);

const messageLabels = ref([
  { key: "inquiry", name: "一般詢問", color: "#3b82f6" },
  { key: "complaint", name: "客訴問題", color: "#ef4444" },
  { key: "suggestion", name: "建議回饋", color: "#10b981" },
  { key: "cooperation", name: "合作提案", color: "#f59e0b" },
  { key: "technical", name: "技術支援", color: "#8b5cf6" },
]);

// 模擬留言數據
const messages = ref([
  {
    id: 1,
    senderName: "張小明",
    email: "zhang@example.com",
    phone: "0912-345-678",
    subject: "產品詢問",
    category: "一般詢問",
    preview: "您好，我想了解貴公司的產品規格和價格...",
    content:
      "您好，我是一家中小企業的採購負責人，最近在評估新的系統解決方案。看到貴公司的產品介紹，對於功能和規格很有興趣，想進一步了解詳細的產品資訊和報價。請問能否安排時間進行產品展示？",
    avatar: "",
    avatarColor: "#3b82f6",
    createdAt: new Date("2024-01-15 09:30"),
    isRead: false,
    isStarred: true,
    isReplied: false,
  },
  {
    id: 2,
    senderName: "李美華",
    email: "li@example.com",
    phone: "0923-456-789",
    subject: "系統使用問題",
    category: "技術支援",
    preview: "系統登入時出現錯誤訊息，無法正常使用...",
    content:
      "昨天開始系統登入時一直出現「連線逾時」的錯誤訊息，嘗試重新整理和清除快取都沒有用。請協助處理，謝謝！",
    avatar: "",
    avatarColor: "#ef4444",
    createdAt: new Date("2024-01-15 14:20"),
    isRead: true,
    isStarred: false,
    isReplied: true,
  },
  {
    id: 3,
    senderName: "王大成",
    email: "wang@example.com",
    phone: "0934-567-890",
    subject: "合作機會討論",
    category: "合作提案",
    preview: "我們公司想與貴公司建立合作關係...",
    content:
      "我們是一家軟體開發公司，專精於企業應用系統開發。看到貴公司在市場上的表現很出色，希望能討論合作的可能性，共同拓展市場。",
    avatar: "",
    avatarColor: "#10b981",
    createdAt: new Date("2024-01-14 16:45"),
    isRead: true,
    isStarred: true,
    isReplied: false,
  },
]);

// 計算屬性
const filteredMessages = computed(() => {
  let filtered = messages.value;

  // 根據分類篩選
  if (activeCategory.value === "inbox") {
    filtered = filtered.filter((m) => !m.isTrash);
  } else if (activeCategory.value === "starred") {
    filtered = filtered.filter((m) => m.isStarred);
  } else if (activeCategory.value === "scheduled") {
    filtered = filtered.filter((m) => !m.isReplied);
  }

  // 根據標籤篩選
  if (activeLabel.value) {
    filtered = filtered.filter((m) => m.category === activeLabel.value);
  }

  // 搜尋篩選
  if (searchKeyword.value) {
    const keyword = searchKeyword.value.toLowerCase();
    filtered = filtered.filter(
      (m) =>
        m.senderName.toLowerCase().includes(keyword) ||
        m.subject.toLowerCase().includes(keyword) ||
        m.content.toLowerCase().includes(keyword)
    );
  }

  return filtered;
});

// 方法
const selectMessage = (message) => {
  selectedMessageDetail.value = message;
  // 標記為已讀
  if (!message.isRead) {
    message.isRead = true;
  }
};

const toggleStar = (id) => {
  const message = messages.value.find((m) => m.id === id);
  if (message) {
    message.isStarred = !message.isStarred;
  }
};

const markAsRead = () => {
  selectedMessages.value.forEach((id) => {
    const message = messages.value.find((m) => m.id === id);
    if (message) {
      message.isRead = true;
    }
  });
  selectedMessages.value = [];
};

const deleteMessages = () => {
  messages.value = messages.value.filter(
    (m) => !selectedMessages.value.includes(m.id)
  );
  selectedMessages.value = [];
  selectedMessageDetail.value = null;
};

const deleteMessage = (id) => {
  messages.value = messages.value.filter((m) => m.id !== id);
  selectedMessageDetail.value = null;
};

const closeDetail = () => {
  selectedMessageDetail.value = null;
};

const replyMessage = () => {
  showReplyForm.value = true;
};

const cancelReply = () => {
  showReplyForm.value = false;
};

const sendReply = (replyContent) => {
  if (replyContent.trim() && selectedMessageDetail.value) {
    // 這裡應該發送回覆到後端
    console.log("發送回覆:", replyContent);
    selectedMessageDetail.value.isReplied = true;
    cancelReply();
  }
};

onMounted(() => {
  // 初始化時更新未讀數量
  const unreadCount = messages.value.filter((m) => !m.isRead).length;
  const starredCount = messages.value.filter((m) => m.isStarred).length;
  const unrepliedCount = messages.value.filter((m) => !m.isReplied).length;

  categories.value[0].count = unreadCount; // 收件箱
  categories.value[2].count = starredCount; // 已加星號
  categories.value[3].count = unrepliedCount; // 待處理
});
</script>

<style scoped>
.message-board {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
}

.dark .message-board {
  background-color: rgba(255, 255, 255, 0.06);
  color: #d1d5db;
}

.message-search {
  padding: 16px 24px;
  border-bottom: 1px solid #e5e7eb;
}

.message-content {
  flex: 1;
  display: flex;
  overflow: hidden;
}
</style>
