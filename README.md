# Enjoy Vue Admin

一個基於 Vue 3 + Vite 開發的基礎現代化後台管理系統，整合 Naive UI、Pinia、Vue Router 與 JWT 認證。

## 目錄

- [Enjoy Vue Admin](#enjoy-vue-admin)
  - [目錄](#目錄)
  - [專案簡介](#專案簡介)
  - [主要特色](#主要特色)
  - [快速開始](#快速開始)
  - [專案結構](#專案結構)
  - [開發團隊](#開發團隊)
    - [核心開發者](#核心開發者)
    - [聯絡資訊](#聯絡資訊)

## 專案簡介

這是一個專注於易用性與擴充性的後台管理系統範本，適合用於企業內部系統或個人專案。

## 主要特色

- 🚀 Vue 3 + Vite，極速開發體驗
- 🎨 **[Naive UI 元件庫與主題自訂](./doc/theme.md)**
- 📦 Pinia 狀態管理
- 🔐 JWT 登入 / 權限驗證
- 📊 資料視覺化
- 📱 響應式設計
- 📂 拖曳式檔案上傳
- 🔔 即時通知系統 (WebSocket)    **待開發
- 📂 Report 報表匯出             **待開發
- 🌍 **[多語系 (i18n) 與深色模式切換](./doc/i18n.md)**
- 🤖 **[AI Chatbot 聊天機器人](./doc/chatbot.md)** - 支援 OpenAI API，全域智慧對話助手

## 快速開始

```bash
# 複製專案
git clone https://github.com/suj811014/enjoy-vue-admin.git

# 進入專案目錄
cd enjoy-vue-admin

# 安裝依賴
npm install

# 啟動開發環境
npm run dev
```

### AI Chatbot 設定

如需使用 AI 聊天機器人功能，請參閱 **[Chatbot 使用與修改說明](./doc/chatbot.md)**：

1. 申請 OpenAI API Key
2. 設定 `.env` 環境變數
3. 重新啟動專案即可使用

詳細設定步驟與自訂方式請見文件說明。

## 專案結構

```tree
enjoy-vue-admin/
├─ public/                # 靜態資源
│  └─ vite.svg           # Vite logo
├─ src/
│  ├─ api/               # API 請求封裝
│  │  └─ index.js       # API 集中管理
│  ├─ assets/           # 靜態資源
│  │  ├─ css/          # 樣式文件
│  │  └─ img/          # 圖片資源
│  ├─ components/       # 元件
│  │  ├─ common/       # 通用元件
│  │  ├─ Chart/        # 圖表元件
│  │  └─ mes/          # MES 相關元件
│  ├─ composables/      # 組合式函數
│  ├─ config/          # 配置文件
│  ├─ constants/       # 常量定義
│  ├─ router/          # 路由配置
│  ├─ stores/          # Pinia 狀態管理
│  ├─ utils/           # 工具函數
│  ├─ views/           # 頁面視圖
│  ├─ App.vue         # 根組件
│  └─ main.js         # 入口文件
├─ .env.development   # 開發環境變數
├─ .env.production    # 生產環境變數
├─ vite.config.js     # Vite 配置
├─ package.json       # 專案配置
└─ README.md         # 說明文件
```

## 開發團隊

### 核心開發者

- **孫于喬 (YuChiaoSun, Joy)**
  - 職位：全端開發工程師
  - GitHub: [@suj811014](https://github.com/suj811014)

### 聯絡資訊

如有任何問題或建議，歡迎聯繫我：

- 技術支援：[suj811014@gmail.com](mailto:suj811014@gmail.com)

