import { ref, reactive } from 'vue';
import { chatWithGPT } from '@/services/openai';

export function useChatBot() {
  // 狀態管理
  const isOpen = ref(false);
  const isMinimized = ref(false);
  const isInitial = ref(true);
  const isLoading = ref(false);
  const unreadCount = ref(0);

  // 聊天訊息
  const messages = reactive([]);

  // 快速提問選項
  const quickQuestions = [
    '今日營收？',
    '今日產量？',
    '今日營運總結'
  ];

  // 開啟聊天窗口
  const openChat = () => {
    isOpen.value = true;
    isMinimized.value = false;
    unreadCount.value = 0;
  };

  // 關閉聊天窗口
  const closeChat = () => {
    isOpen.value = false;
    isMinimized.value = false;
    // 重置聊天狀態
    messages.length = 0;
    isInitial.value = true;
  };

  // 最小化聊天窗口
  const minimizeChat = () => {
    isOpen.value = false;
    isMinimized.value = true;
  };

  // 發送快速提問
  const sendQuickQuestion = async (question) => {
    isInitial.value = false;
    await handleSendMessage(question);
  };

  // 處理發送訊息
  const handleSendMessage = async (message) => {
    if (isLoading.value) return;

    // 如果是初始狀態，先顯示歡迎訊息
    if (isInitial.value && messages.length === 0) {
      messages.push({
        role: "system",
        content: `[日期: ${new Date().toISOString().split("T")[0]}] 您好，我是 Enjoy AI 助手，很高興為您服務！`,
      });
      isInitial.value = false;
    }

    messages.push({ role: "user", content: message });

    isLoading.value = true;
    try {
      const reply = await chatWithGPT(messages);
      messages.push({ role: "assistant", content: reply });
      
      // 如果聊天窗口是最小化狀態，增加未讀計數
      if (isMinimized.value) {
        unreadCount.value++;
      }
    } catch (err) {
      messages.push({
        role: "assistant",
        content: "❌ 呼叫失敗: " + err.message,
      });
    } finally {
      isLoading.value = false;
    }
  };

  return {
    // 狀態
    isOpen,
    isMinimized,
    isInitial,
    isLoading,
    unreadCount,
    messages,
    quickQuestions,
    
    // 方法
    openChat,
    closeChat,
    minimizeChat,
    sendQuickQuestion,
    handleSendMessage
  };
}
