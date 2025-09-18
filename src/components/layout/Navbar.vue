<template>
  <n-layout-header bordered class="nav__cus__header">
    <n-space style="margin-left: auto" align="center">      
      <n-button
        text
        strong
        secondary
        type="tertiary"
        @click="toggleTheme"
        class="mr-2 d-none"
      >
        <template #icon
          ><n-icon
            :component="ColorPaletteOutline"
            class="n__vion_icon colorplatte"
          /> </template
      ></n-button>
      
      <n-button text @click="onLogout" :loading="loading">
        <template #icon>
          <n-icon :component="LogOutOutline" />
        </template>
        {{ $t('navbar.logout') }}
      </n-button>
    </n-space>
  </n-layout-header>
</template>

<script setup>
import { NLayoutHeader, NButton, NSpace, NIcon, NText, NTag } from "naive-ui";
import { ColorPaletteOutline, LogOutOutline } from "@vicons/ionicons5";
import { ref, watchEffect } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/useAuthStore";
import ImgLogo from "@/assets/img/en_joy_vue_light.jpg";
import { useI18n } from 'vue-i18n';

const { t } = useI18n();
const router = useRouter()
const authStore = useAuthStore()
const isDark = ref(false);
const loading = ref(false);

const mainLogo = {
  title: "My Example Template Logo",
  imageSrc: ImgLogo
}

function toggleTheme() {
  isDark.value = !isDark.value;
}

// 監聽 isDark 變化，動態給 body 加/移除 dark-theme class
watchEffect(() => {
  if (isDark.value) {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.remove("dark-theme");
  }
});

async function onLogout() {
  loading.value = true
  
  try {
    // 可以在這裡添加確認對話框
    const confirmed = confirm(t('navbar.logout') + '?')
    if (!confirmed) {
      loading.value = false
      return
    }
    
    // 執行登出
    authStore.logout()
    
    // 導向登入頁
    router.push('/login')
    
  } catch (error) {
    console.error('登出失敗:', error)
    alert('登出失敗，請稍後再試')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.logo {
  user-select: none;
}

.nav__cus__header {
  position: relative;
  display: flex;
  align-items: center;
}

.user-info-center {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
}

.welcome-text {
  font-size: 14px;
  color: #666;
}

.ml-2 {
  margin-left: 8px;
}
</style>
