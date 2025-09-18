<template>
  <n-layout-sider
    bordered
    collapse-mode="width"
    :collapsed-width="64"
    :width="200"
    :collapsed="collapsed"
    show-trigger
    @update:collapsed="(val) => (collapsed = val)"
  >
    <!-- Logo 和用戶信息區域 -->
    <div class="flex items-center p-4 border-b border-gray-200">
      <img 
        :src="mainLogo.imageSrc" 
        :title="mainLogo.title" 
        :class="[
          'transition-all duration-300',
          collapsed ? 'w-8' : 'w-12'
        ]"
      />
      
      <!-- 用戶信息 -->
      <div 
        v-if="authStore.isAuthenticated && !collapsed" 
        class="flex flex-col ml-3 min-w-0"
      >
        <n-text class="text-sm text-gray-600 truncate">
         {{ authStore.userInfo?.name || authStore.userInfo?.username }}
        </n-text>
        <n-tag 
          :type="authStore.userInfo?.role === 'admin' ? 'error' : 'info'" 
          size="small"
          class="mt-1 self-start"
        >
          {{ authStore.userInfo?.role === 'admin' ? '系統管理員' : '一般用戶' }}
        </n-tag>
      </div>
    </div>
    
    <!-- 選單區域 -->
    <n-menu
      :options="menuOptions"
      :value="selectedKey"
      @update:value="handleMenuChange"
      style="background-color: transparent"
      :collapsed="collapsed"
      :indent="20"
    />
  </n-layout-sider>
</template>

<script setup>
import { ref, h, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { NLayoutSider, NMenu, NIcon, NText, NTag } from "naive-ui";
import { useAuthStore } from "@/stores/useAuthStore";
import ImgLogo from "@/assets/img/en_joy_vue_light.jpg";
import {
  DashboardOutlined,
  SettingOutlined,
  WechatOutlined,
  MessageOutlined,
  UnorderedListOutlined,
  ShoppingCartOutlined,
  GlobalOutlined,
  AimOutlined,
  RobotOutlined, // 假設新增一個 MES icon
} from "@ant-design/icons-vue";

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();
const collapsed = ref(false);
const selectedKey = ref(route.path);

const mainLogo = {
  title: "My Example Template Logo",
  imageSrc: ImgLogo
};

const menuOptions = [
  {
    label: "Dashboard",
    key: "/dashboard",
    icon: () => h(NIcon, null, { default: () => h(DashboardOutlined) }),
  },
  {
    label: "ChatBot",
    key: "/chatbot",
    icon: () => h(NIcon, null, { default: () => h(WechatOutlined) }),
  },
  // {
  //   label: "Settings",
  //   key: "/settings",
  //   icon: () => h(NIcon, null, { default: () => h(SettingOutlined) }),
  // },
  // {
  //   label: "TodoList",
  //   key: "/todolist",
  //   icon: () => h(NIcon, null, { default: () => h(UnorderedListOutlined) }),
  // },
  {
    label: "Shopping Cart",
    key: "/shoppingcart",
    icon: () => h(NIcon, null, { default: () => h(ShoppingCartOutlined) }),
  },
  {
    label: "Inventory Map",
    key: "/inventorymap",
    icon: () => h(NIcon, null, { default: () => h(GlobalOutlined) }),
  },
  {
    label: "Lucky Draw",
    key: "/simpleluckydraw",
    icon: () => h(NIcon, null, { default: () => h(AimOutlined) }),
  },
  {
    label: "MES",
    key: "/mes",
    icon: () => h(NIcon, null, { default: () => h(RobotOutlined) }),
    children: [
      {
        label: "Dashboard",
        key: "/mes/dashboard",
      },
      {
        label: "DragFileUpload",
        key: "/mes/dragfileupload",
      },
      {
        label: "Report",
        key: "/mes/report",
      },
    ],
  },
  {
    label: "Message Board",
    key: "/message-board",
    icon: () => h(NIcon, null, { default: () => h(MessageOutlined) }),
  },
  {
    label: "Admin Settings",
    key: "/admins-settings",
    icon: () => h(NIcon, null, { default: () => h(SettingOutlined) }),
  },
];

function handleMenuChange(key) {
  selectedKey.value = key;
  router.push(key);
}

watch(
  () => route.path,
  (newPath) => {
    selectedKey.value = newPath;
  }
);
</script>

<style>
.n-menu .n-icon {
  margin-bottom: 10px;
}
</style>
