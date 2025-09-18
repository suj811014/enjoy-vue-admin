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
    <div class="flex items-center p-3">
      <img
        :src="mainLogo.imageSrc"
        :title="mainLogo.title"
        :class="['transition-all duration-300', collapsed ? 'w-8' : 'w-12']"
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
          {{ authStore.userInfo?.role === "admin" ? "系統管理員" : "一般用戶" }}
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
import { ref, h, watch, computed } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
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
const { t } = useI18n();
const collapsed = ref(false);
const selectedKey = ref(route.path);

const mainLogo = {
  title: "My Example Template Logo",
  imageSrc: ImgLogo,
};

const menuOptions = computed(() => [
  {
    label: t("sidebar.dashboard"),
    key: "/dashboard",
    icon: () => h(NIcon, null, { default: () => h(DashboardOutlined) }),
  },
  {
    label: t("sidebar.mes"),
    key: "mes-group",
    icon: () => h(NIcon, null, { default: () => h(RobotOutlined) }),
    children: [
      {
        label: t("sidebar.dragFileUpload"),
        key: "/mes/drag-fileupload",
      },
      {
        label: t("sidebar.mesReport"),
        key: "/mes/report",
      },
    ],
  },
  {
    label: t("sidebar.aiChatBot"),
    key: "/chatbot",
    icon: () => h(NIcon, null, { default: () => h(WechatOutlined) }),
  },
  {
    label: t("sidebar.messageBoard"),
    key: "/message-board",
    icon: () => h(NIcon, null, { default: () => h(MessageOutlined) }),
  },
  {
    label: t("sidebar.simpleLuckyDraw"),
    key: "/simple-lucky-draw",
    icon: () => h(NIcon, null, { default: () => h(AimOutlined) }),
  },
  {
    label: t("sidebar.shoppingCart"),
    key: "/shopping-cart",
    icon: () => h(NIcon, null, { default: () => h(ShoppingCartOutlined) }),
  },
  {
    label: t("sidebar.inventoryMap"),
    key: "/inventory-map",
    icon: () => h(NIcon, null, { default: () => h(GlobalOutlined) }),
  },
  {
    label: t("sidebar.settings"),
    key: "/settings",
    icon: () => h(NIcon, null, { default: () => h(SettingOutlined) }),
  },
  {
    label: t("sidebar.adminSettings"),
    key: "/admin-settings",
    icon: () => h(NIcon, null, { default: () => h(SettingOutlined) }),
  },
]);

const handleMenuChange = (key) => {
  selectedKey.value = key;
  router.push(key);
};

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
.n-menu .n-menu-item .n-menu-item-content {
  font-weight: bold;
}
</style>
