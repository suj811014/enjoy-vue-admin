<!-- components/common/UserProfile.vue -->
<template>
  <div v-if="authStore.isAuthenticated" class="user-profile">
    <div class="flex items-center pb-5 mb-5 border-b border-gray-200 dark:border-gray-700">
      <div class="mr-4">
        <n-avatar :size="60" :src="userInfo.avatar">
          {{ userInfo.name?.charAt(0) || userInfo.username?.charAt(0) }}
        </n-avatar>
      </div>
      <div>
        <h3 class="text-lg font-semibold m-0 mb-1">
          {{ userInfo.name || userInfo.username }}
        </h3>
        <p class="text-sm m-0 mb-2">
          {{ userInfo.email }}
        </p>
        <n-tag :type="getRoleType(userInfo.role)" size="small">
          {{ getRoleText(userInfo.role) }}
        </n-tag>
      </div>
    </div>
    
    <div class="space-y-3">
      <div class="flex justify-between items-center text-sm">
        <strong class="font-semibold min-w-[80px]">{{ $t('userProfile.userId') }}:</strong>
        <span>{{ userInfo.id }}</span>
      </div>
      <div class="flex justify-between items-center text-sm">
        <strong class="font-semibold min-w-[80px]">{{ $t('userProfile.username') }}:</strong>
        <span>{{ userInfo.username }}</span>
      </div>
      <div class="flex justify-between items-center text-sm">
        <strong class="font-semibold min-w-[80px]">{{ $t('userProfile.loginTime') }}:</strong>
        <span>{{ formatLoginTime() }}</span>
      </div>
      <div class="flex justify-between items-center text-sm">
        <strong class="font-semibold min-w-[80px]">{{ $t('userProfile.tokenStatus') }}:</strong> 
        <n-tag :type="tokenStatus.type" size="small">
          {{ tokenStatus.text }}
        </n-tag>
      </div>
    </div>
  </div>
</template>

<script setup>
// ... existing script ...
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { NAvatar, NTag } from 'naive-ui'
import { useAuthStore } from '@/stores/useAuthStore'
import { parseJWT, getTokenRemainingTime, formatRemainingTime } from '@/utils/jwt'

const authStore = useAuthStore()
const { t } = useI18n()

const userInfo = computed(() => authStore.userInfo || {})

const tokenStatus = computed(() => {
  if (!authStore.token) {
    return { type: 'error', text: t('userProfile.token.invalid') }
  }
  
  const remaining = getTokenRemainingTime(authStore.token)
  if (remaining <= 0) {
    return { type: 'error', text: t('userProfile.token.expired') }
  } else if (remaining < 3600) { // 小於 1 小時
    return { type: 'warning', text: `${t('userProfile.token.expiringSoon')} (${formatRemainingTime(remaining)})` }
  } else {
    return { type: 'success', text: `${t('userProfile.token.valid')} (${formatRemainingTime(remaining)})` }
  }
})

const getRoleType = (role) => {
  switch (role) {
    case 'admin': return 'error'
    case 'manager': return 'warning'
    case 'user': return 'info'
    default: return 'default'
  }
}

const getRoleText = (role) => {
  switch (role) {
    case 'admin': return t('userProfile.role.admin')
    case 'manager': return t('userProfile.role.manager')
    case 'user': return t('userProfile.role.user')
    default: return t('userProfile.role.unknown')
  }
}

const formatLoginTime = () => {
  if (!authStore.token) return t('userProfile.unknown')
  
  const payload = parseJWT(authStore.token)
  if (!payload || !payload.iat) return t('userProfile.unknown')
  
  const loginTime = new Date(payload.iat * 1000)
  return loginTime.toLocaleString(localStorage.getItem('locale') || 'en-US')
}
</script>

<style scoped>
/* All color-related styles have been moved to Tailwind classes in the template */
</style>
