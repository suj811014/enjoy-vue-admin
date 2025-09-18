# 主題自訂說明

本專案支援 Naive UI 的主題自訂功能，讓您可以輕鬆調整淺色和深色模式下的顏色配置。

## 設定檔位置

所有主題相關的顏色覆寫都定義在 `src/config/theme.js` 檔案中。

```javascript
// src/config/theme.js

// 深色模式的顏色覆寫
const darkThemeOverrides = {
  common: {
    // 主要顏色 (按鈕、重點文字等)
    primaryColor: "#7f90e0ff",
    primaryColorHover: "#b2bdf6ff",
    primaryColorPressed: "#6877beff",
    primaryColorSuppl: "#6475cf",

    // 主體背景色
    bodyColor: "rgba(26, 34, 50, 1)",

    // 卡片、彈窗等容器的背景色
    cardColor: "rgba(26, 34, 50, 0.75)",

    // 表格等嵌入式元件的背景色
    embeddedColor: "rgba(26, 34, 50, 0.75)",

    // 彈出視窗的顏色
    popoverColor: "#3a3a3a",

    // 分隔線顏色
    dividerColor: "rgba(255, 255, 255, 0.12)",

    // 主要文字顏色
    textColorBase: "#FFFFFF",
    // 次要文字顏色
    textColor2: "rgba(255, 255, 255, 0.7)",
  },
};

// 淺色模式的顏色覆寫
const lightThemeOverrides = {
  common: {
    primaryColor: '#18a058'
  }
};

export { darkThemeOverrides, lightThemeOverrides };
```

### 如何自訂顏色

1. **打開 `src/config/theme.js`**。
2. 在 `darkThemeOverrides` 或 `lightThemeOverrides` 物件中，找到您想修改的顏色變數。
3. 將其值改為您想要的顏色代碼。

例如，如果您覺得深色模式的背景太黑，可以修改 `bodyColor`：

```javascript
const darkThemeOverrides = {
  common: {
    // ...
    bodyColor: '#1a1a1a', // 將原本的 #101014 改為較不刺眼的深灰色
    // ...
  },
};
```

## 主題自訂說明（簡潔版）

簡短說明：本專案使用 Naive UI，透過覆寫 `themeOverrides` 可以自訂淺色與深色主題的顏色設定。

主要用途：調整全域色彩（主色、背景、卡片色、分隔線等），讓 UI 與品牌一致。

### 快速導覽

- **設定位置**：`src/config/theme.js`
- **啟用位置**：`src/App.vue` 的 `<n-config-provider :theme-overrides="themeOverrides">`（由 `useThemeStore` 提供）
- **參考文件**：Naive UI 主題自訂手冊（https://www.naiveui.com/zh-CN/dark/docs/customize-theme）

### 快速修改步驟

1. 開啟 `src/config/theme.js`。
2. 在 `darkThemeOverrides` 或 `lightThemeOverrides` 裡修改 `common` 或元件專屬的屬性值。
3. 儲存並重新載入應用（開發模式會自動熱重載）。

### 範例（從專案設定複製）

```javascript
// src/config/theme.js
const darkThemeOverrides = {
  common: {
    primaryColor: "#7f90e0ff",
    primaryColorHover: "#b2bdf6ff",
    primaryColorPressed: "#6877beff",
    primaryColorSuppl: "#6475cf",
    bodyColor: "rgba(26, 34, 50, 1)",
    cardColor: "rgba(26, 34, 50, 0.75)",
    embeddedColor: "rgba(26, 34, 50, 0.75)",
    popoverColor: "#3a3a3a",
    dividerColor: "rgba(255, 255, 255, 0.12)",
    textColorBase: "#FFFFFF",
    textColor2: "rgba(255, 255, 255, 0.7)",
  },
};

const lightThemeOverrides = {
  common: {
    primaryColor: '#18a058'
  },
};

export { darkThemeOverrides, lightThemeOverrides };
```

### 注意事項

- 修改時請針對 `common`（全域）或特定元件名稱下的屬性進行調整。
- 若不確定變數名稱，請參考 Naive UI 官方文件以免命名錯誤。
