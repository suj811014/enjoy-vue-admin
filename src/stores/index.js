// Pinia 狀態管理
import { createPinia } from 'pinia'

export const pinia = createPinia()

// 導出所有 stores
export { useAuthStore } from './useAuthStore.js'
export { useBusinessStore } from './useBusinessStore.js'