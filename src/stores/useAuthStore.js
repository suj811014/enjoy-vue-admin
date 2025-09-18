// stores/useAuthStore.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
    // 狀態
    const token = ref(localStorage.getItem('jwt_token') || null)
    const user = ref(JSON.parse(localStorage.getItem('user_info') || 'null'))
    const loading = ref(false)

    // 計算屬性
    const isAuthenticated = computed(() => !!token.value)
    const userInfo = computed(() => user.value)

    // 模擬用戶資料
    const mockUsers = [{
            id: 1,
            username: 'admin',
            password: 'admin123',
            email: 'admin@example.com',
            role: 'admin',
            name: 'JoyAdmin'
        },
        {
            id: 2,
            username: 'user',
            password: 'user123',
            email: 'user@example.com',
            role: 'user',
            name: 'JoyUser'
        }
    ]

    // 模擬 JWT token 生成
    const generateMockJWT = (userData) => {
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
        const payload = btoa(JSON.stringify({
            sub: userData.id,
            username: userData.username,
            role: userData.role,
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60) // 24小時後過期
        }))
        const signature = btoa('mock-signature-' + userData.id)

        return `${header}.${payload}.${signature}`
    }

    // 登入
    const login = async(credentials) => {
        loading.value = true

        try {
            // 模擬 API 延遲
            await new Promise(resolve => setTimeout(resolve, 1000))

            // 驗證用戶
            const foundUser = mockUsers.find(
                u => u.username === credentials.username && u.password === credentials.password
            )

            if (!foundUser) {
                throw new Error('用戶名或密碼錯誤')
            }

            // 生成模擬 JWT
            const mockToken = generateMockJWT(foundUser)

            // 儲存到狀態和 localStorage
            token.value = mockToken
            user.value = {
                id: foundUser.id,
                username: foundUser.username,
                email: foundUser.email,
                role: foundUser.role,
                name: foundUser.name
            }

            localStorage.setItem('jwt_token', mockToken)
            localStorage.setItem('user_info', JSON.stringify(user.value))

            return { success: true, user: user.value }

        } catch (error) {
            throw error
        } finally {
            loading.value = false
        }
    }

    // 登出
    const logout = () => {
        token.value = null
        user.value = null
        localStorage.removeItem('jwt_token')
        localStorage.removeItem('user_info')
    }

    // 檢查 token 是否有效
    const validateToken = () => {
        if (!token.value) return false

        try {
            // 解析 JWT payload
            const parts = token.value.split('.')
            if (parts.length !== 3) return false

            const payload = JSON.parse(atob(parts[1]))
            const currentTime = Math.floor(Date.now() / 1000)

            // 檢查是否過期
            if (payload.exp < currentTime) {
                logout()
                return false
            }

            return true
        } catch (error) {
            logout()
            return false
        }
    }

    // 初始化時檢查 token
    const initAuth = () => {
        if (token.value && !validateToken()) {
            logout()
        }
    }

    return {
        // 狀態
        token,
        user,
        loading,

        // 計算屬性
        isAuthenticated,
        userInfo,

        // 方法
        login,
        logout,
        validateToken,
        initAuth
    }
})