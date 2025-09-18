<template>
  <n-data-table
    :columns="columns"
    :data="data"
    :pagination="pagination"
    :bordered="false"
  />

  <!-- 單一加入購物車按鈕 -->
  <div class="mt-4 text-right">
    <n-space>
      <!-- 清空所有 -->
      <n-button
        type="warning"
        @click="handleClearAll"
        class="mr-3"
        :disabled="!hasSelectedItems"
        >清空所有</n-button
      >
      <n-button
        type="primary"
        @click="addSelectedToCart"
        :disabled="!hasSelectedItems"
      >
        加入購物車
      </n-button></n-space
    >
  </div>

  <!-- 購物車彈窗 -->
  <transition name="fade">
    <div
      v-if="showCartList"
      class="cart-list"
      @mouseenter="clearHideTimeout"
      @mouseleave="startHideTimeout"
    >
      <button class="close-btn" @click="showCartList = false">✕</button>
      <h4 class="ml-4">已加入購物車</h4>
      <ul class="mr-4">
        <li v-for="item in cart" :key="item.no">
          {{ item.productName }} x {{ item.quantity }}
        </li>
      </ul>
    </div>
  </transition>

  <!-- 購物車圖示 -->
  <div
    v-if="!showCartList && cart.length"
    class="cart-icon"
    @click="showCartList = true"
    title="打開購物車"
  >
    🛒
  </div>
</template>

<script setup>
import { ref, h, reactive, computed } from "vue";
import {
  NButton,
  NCheckbox,
  NInputNumber,
  NDataTable,
  useDialog,
} from "naive-ui";

const dialog = useDialog();
const data = reactive([
  {
    no: 1,
    productName: "Parfums Christian Dior",
    price: "US$418",
    quantity: 0,
    selected: false,
  },
  {
    no: 2,
    productName: "KIKO Milano",
    price: "US$448",
    quantity: 0,
    selected: false,
  },
  {
    no: 3,
    productName: "Chanel  Supernova Co2",
    price: "US$727",
    quantity: 0,
    selected: false,
  },
  {
    no: 4,
    productName: "YSL NT7 Jo",
    price: "US$727",
    quantity: 0,
    selected: false,
  },
  {
    no: 5,
    productName: "Jo Malone London 鼠尾草與海鹽香水",
    price: "US$227",
    quantity: 0,
    selected: false,
  },
  {
    no: 6,
    productName: "Champagne Supernova",
    price: "US$927",
    quantity: 0,
    selected: false,
  },
  {
    no: 7,
    productName: "Yves Saint Laurent Libre",
    price: "US$971",
    quantity: 0,
    selected: false,
  },
  {
    no: 8,
    productName: "Giorgio Armani Daisy",
    price: "US$527",
    quantity: 0,
    selected: false,
  },
]);

const cart = reactive([]);
const showCartList = ref(false);
let hideTimeout = null;

// 更新數量與自動選取邏輯
function updateQuantity(row, value) {
  if (value < 0) value = 0;
  else if (value > 10) value = 10;

  row.quantity = value;
  row.selected = value > 0;
}

// 手動勾選時，控制數量
function updateSelected(row, checked) {
  row.selected = checked;
  if (checked && row.quantity === 0) {
    row.quantity = 1;
  } else if (!checked) {
    row.quantity = 0;
  }
}

// 判斷是否有被選取商品 (可用來禁用按鈕)
const hasSelectedItems = computed(() =>
  data.some((item) => item.selected && item.quantity > 0)
);

// 加入購物車
function addSelectedToCart() {
  // 把被勾選且數量 > 0 的商品加進購物車，數量累加
  for (const item of data) {
    if (item.selected && item.quantity > 0) {
      const cartItem = cart.find((i) => i.no === item.no);
      if (cartItem) {
        cartItem.quantity += item.quantity;
      } else {
        cart.push({ ...item });
      }
    }
  }
  showCartList.value = true;
  startHideTimeout();
}

// 購物車彈窗自動關閉倒數
function startHideTimeout() {
  clearTimeout(hideTimeout);
  hideTimeout = setTimeout(() => {
    showCartList.value = false;
  }, 10000);
}
function clearHideTimeout() {
  clearTimeout(hideTimeout);
}

// 清空所有選取和購物車
function handleClearAll() {
  dialog.warning({
    title: "確認清空?",
    content: "此操作將清空所有已選擇的項目，是否繼續？",
    positiveText: "確認",
    negativeText: "取消",
    onPositiveClick: () => {
      clearAll();
    },
  });
}

const clearAll = () => {
  cart.splice(0); // 清空購物車
  for (const item of data) {
    item.selected = false;
    item.quantity = 0;
  }
  showCartList.value = false;
  clearHideTimeout();
};

// 欄位定義
const columns = [
  { title: "No.", key: "no" },
  { title: "Product", key: "productName" },
  { title: "Price", key: "price" },
  {
    title: "Count",
    key: "actions",
    align: "center",
    render(row) {
      return h(
        "div",
        {
          style: {
            display: "flex",
            alignItems: "center",
            gap: "8px",
            justifyContent: "center",
          },
        },
        [
          h(NInputNumber, {
            size: "small",
            min: 0,
            max: 10,
            value: row.quantity,
            onUpdateValue: (value) => updateQuantity(row, value),
            style: { width: "120px", textAlign: "center" },
            buttonPlacement: "both",
          }),
        ]
      );
    },
  },
  {
    title: "Selected",
    key: "selected",
    align: "center",
    render(row) {
      return h(NCheckbox, {
        checked: row.selected,
        onUpdateChecked: (checked) => updateSelected(row, checked),
      });
    },
  },
];

const pagination = false;
</script>

<style scoped>
.cart-list {
  position: fixed;
  right: 20px;
  bottom: 70px;
  width: 250px;
  max-height: 300px;
  background: white;
  border: 1px solid #ccc;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.2);
  padding: 12px;
  overflow-y: auto;
  z-index: 1000;
  border-radius: 4px;
}

.dark .cart-list {
  background: rgba(0, 0, 0, 0.85);
}

.cart-icon {
  position: fixed;
  right: 20px;
  bottom: 20px;
  font-size: 32px;
  cursor: pointer;
  user-select: none;
  z-index: 1000;
  background-color: #ffffff;
  border-radius: 25px;
  width: 55px;
  height: 55px;
  text-align: center;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.close-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  border: none;
  background: transparent;
  font-size: 16px;
  cursor: pointer;
  color: #888;
}

.close-btn:hover {
  color: #f00;
}
</style>
