# Enjoy Vue Admin Chatbot 使用與修改說明

本專案內建 AI 聊天機器人（Chatbot），可在所有頁面右下角呼叫，並支援自訂快速提問、訊息互動、最小化與未讀提示。

## 功能特色

- **全域存取**：在任何頁面右下角都可使用聊天機器人
- **智慧互動**：支援 OpenAI API 驅動的 AI 對話
- **快速提問**：預設問題讓使用者快速開始對話
- **狀態管理**：支援展開、最小化、關閉三種狀態
- **未讀提示**：最小化時顯示未讀訊息數量
- **響應式設計**：支援桌面與行動裝置

## 如何啟用 Chatbot

### 步驟 1：取得 OpenAI API Key

請先至 [OpenAI 官網](https://platform.openai.com/api-keys) 申請自己的 API Key。

### 步驟 2：設定環境變數

在專案根目錄建立 `.env` 檔案，並加入：

```env
VITE_OPENAI_API_KEY=你的chatbotToken
```

### 步驟 3：重新啟動專案

```bash
npm run dev
```

## 使用方式

1. **開啟聊天機器人**：點擊右下角圓形 AI 按鈕
2. **快速提問**：首次開啟時可選擇預設問題
3. **自由對話**：在輸入框直接輸入訊息與 AI 對話
4. **視窗控制**：可最小化或完全關閉聊天視窗
5. **未讀提示**：最小化時按鈕會顯示未讀訊息數量

## 專案架構

Chatbot 相關元件都在 `src/components/features/chat/` 目錄下，主要結構如下：

```tree
src/components/features/chat/
├── ChatWindow.vue         # 聊天主視窗
├── ChatHeader.vue         # 標題列（含頭像、標題、控制按鈕）
├── QuickQuestions.vue     # 初始快速提問
├── ChatMessageList.vue    # 訊息列表與自動滾動
├── ChatToggleButton.vue   # 聊天按鈕（含未讀提示）
├── ChatInput.vue          # 訊息輸入框
```

聊天邏輯與 API 串接在：

```tree
src/composables/useChatBot.js      # 狀態管理與 API 呼叫
src/services/openai.js             # OpenAI API 串接
```

樣式統一管理於：

```tree
src/assets/css/chatbot.css
```

## 如何自訂 Chatbot

### 修改快速提問

編輯 `QuickQuestions.vue`：

```javascript
// 修改預設問題陣列
const questions = ["你的問題1", "你的問題2", "你的問題3"];
```

### 修改樣式外觀

編輯 `src/assets/css/chatbot.css`：

- 調整按鈕顏色、大小
- 修改聊天視窗樣式
- 更換 AI 頭像圖片路徑

### 修改 API 設定

編輯 `src/services/openai.js`：

- 調整 API 參數（model, temperature 等）
- 修改系統提示詞
- 自訂錯誤處理

### 修改聊天邏輯

編輯 `src/composables/useChatBot.js`：

- 調整訊息狀態管理
- 自訂訊息格式
- 添加新功能（如訊息記錄、匯出等）

## 注意事項

- 必須在 `.env` 檔案設定 `VITE_OPENAI_API_KEY`，否則無法正常呼叫 AI 聊天功能
- API Key 請妥善保管，勿公開於公開倉庫

---
如需進階自訂或有任何問題，歡迎參考原始碼註解或聯絡專案維護者。
