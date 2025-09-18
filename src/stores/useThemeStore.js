import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { darkTheme } from 'naive-ui'
import { darkThemeOverrides, lightThemeOverrides } from '@/config/theme.js'

export const useThemeStore = defineStore('theme', () => {
  // 從 localStorage 讀取主題，預設為 'light'
  const themeName = ref(localStorage.getItem('theme') || 'light')

  // 根據 themeName 計算 Naive UI 所需的 theme 物件
  const theme = computed(() => {
    return themeName.value === 'dark' ? darkTheme : null
  })

  // 根據 themeName 計算對應的主題覆寫設定
  const themeOverrides = computed(() => {
    return themeName.value === 'dark' ? darkThemeOverrides : lightThemeOverrides
  })

  // 設定主題的 action
  function setTheme(newTheme) {
    themeName.value = newTheme
    localStorage.setItem('theme', newTheme)
    // 同步更新 <html> 上的 class，方便自訂 CSS 使用
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // 初始化時，根據 localStorage 的值設定一次主題
  setTheme(themeName.value)

  return { themeName, theme, themeOverrides, setTheme }
})
