// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

// 直接 import views 內的組件
import Login from '@/views/Login.vue'
import Dashboard from '@/views/Dashboard.vue'
import Chatbot from '@/views/AIChatBot.vue'
import Settings from '@/views/Settings.vue'
import TodoList from '@/views/TodoList.vue'
import ShoppingCart from '@/views/ShoppingCart.vue'
import InventoryMap from '@/views/InventoryMap.vue'
import SimpleLuckyDraw from '@/views/SimpleLuckyDraw.vue'
import MessageBoard from '@/views/MessageBoard.vue'
import AdminSettings from '@/views/AdminSettings.vue'

import MesDashboard from '@/components/features/mes/MainDashboard.vue'
import MesDragFileUpload from '@/components/features/mes/DragFileUpload.vue'
import MesReport from '@/components/features/mes/MESReport.vue'

const routes = [{
        path: '/',
        redirect: '/dashboard'
    },
    {
        path: '/login',
        name: 'Login',
        component: Login,
        meta: { requiresAuth: false }
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: Dashboard,
        meta: { requiresAuth: true }
    },
    {
        path: '/chatbot',
        name: 'ChatBot',
        component: Chatbot,
        meta: { requiresAuth: true }
    },
    // {
    //     path: '/settings',
    //     name: 'Settings',
    //     component: Settings,
    //     meta: { requiresAuth: true }
    // },
    // {
    //     path: '/todolist',
    //     name: 'TodoList',
    //     component: TodoList,
    //     meta: { requiresAuth: true }
    // },
    {
        path: '/shopping-cart',
        name: 'ShoppingCart',
        component: ShoppingCart,
        meta: { requiresAuth: true }
    },
    {
        path: '/inventory-map',
        name: 'InventoryMap',
        component: InventoryMap,
        meta: { requiresAuth: true }
    },
    {
        path: '/simple-lucky-draw',
        name: 'SimpleLuckyDraw',
        component: SimpleLuckyDraw,
        meta: { requiresAuth: true }
    },
    {
        path: '/mes/dashboard',
        name: 'MESDashboard',
        component: MesDashboard,
        meta: { requiresAuth: true }
    },
    {
        path: '/mes/drag-fileupload',
        name: 'MESDragFileUpload',
        component: MesDragFileUpload,
        meta: { requiresAuth: true }
    },
    {
        path: '/mes/report',
        name: 'MESReport',
        component: MesReport,
        meta: { requiresAuth: true }
    },
    {
        path: '/message-board',
        name: 'MessageBoard',
        component: MessageBoard,
        meta: { requiresAuth: true }
    },
    {
        path: '/admin-settings',
        name: 'AdminSettings',
        component: AdminSettings,
        meta: { requiresAuth: true }
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes,
})

// 路由守衛
router.beforeEach((to, from, next) => {
    const authStore = useAuthStore()

    // 初始化認證狀態
    authStore.initAuth()

    const requiresAuth = to.meta.requiresAuth !== false // 預設需要認證
    const isAuthenticated = authStore.isAuthenticated

    if (requiresAuth && !isAuthenticated) {
        // 需要認證但未登入，導向登入頁
        next('/login')
    } else if (to.path === '/login' && isAuthenticated) {
        // 已登入用戶訪問登入頁，導向首頁
        next('/dashboard')
    } else {
        // 正常訪問
        next()
    }
})

export default router