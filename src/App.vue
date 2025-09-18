<template>
  <n-config-provider :theme="themeStore.theme" :theme-overrides="themeStore.themeOverrides">
    <n-layout class="app-layout " has-sider>
      <!-- 登入頁面獨立顯示，不包含 Sidebar 和 Navbar -->
      <template v-if="!showLayout">
        <router-view />
      </template>

      <!-- 主應用布局 -->
      <template v-else>
        <!-- Sidebar 在第一層左側 -->
        <Sidebar />

        <!-- 右側主區域包含 Navbar 與 router-view -->
        <n-layout-content style="flex: 1; display: flex; flex-direction: column">
          <Navbar />

          <!-- 主內容區 -->
          <div class="page-wrapper" style="flex: 1; padding: 20px">
            <router-view />
          </div>
        </n-layout-content>

        <!-- 全域聊天機器人 -->
        <GlobalChatBot />
      </template>
    </n-layout>
  </n-config-provider>
</template>
<script setup>
import { useRoute } from "vue-router";
import { computed } from "vue";
import { NConfigProvider, NLayout, NLayoutContent } from "naive-ui";
import { useThemeStore } from "@/stores/useThemeStore";
import Navbar from "./components/layout/Navbar.vue";
import Sidebar from "./components/layout/Sidebar.vue";
import GlobalChatBot from './components/common/GlobalChatBot.vue'

const route = useRoute();
const themeStore = useThemeStore();

// 判斷是否顯示 Layout（非登入頁）
const showLayout = computed(() => route.path !== "/login");
</script>
