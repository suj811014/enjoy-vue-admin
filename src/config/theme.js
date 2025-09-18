// src/config/theme.js

// 深色模式的顏色覆寫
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
  Button: {
    textColor: "#ffffffff",
  },
};

// 淺色模式的顏色覆寫 (如果需要的話)
const lightThemeOverrides = {
  // common: {
  //   primaryColor: "#effff6ff",
  // },
};

export { darkThemeOverrides, lightThemeOverrides };
