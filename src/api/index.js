// api/index.js - 模擬 API 服務
import { generateMockJWT } from '@/utils/jwt'

// 模擬延遲函數
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// 模擬用戶資料庫
const mockUsers = [{
        id: 1,
        username: 'admin',
        password: 'admin123',
        email: 'admin@example.com',
        role: 'admin',
        name: 'JoyAdmin',
        avatar: null,
        createdAt: '2024-01-01T00:00:00Z'
    },
    {
        id: 2,
        username: 'user',
        password: 'user123',
        email: 'user@example.com',
        role: 'user',
        name: 'JoyUser',
        avatar: null,
        createdAt: '2024-01-01T00:00:00Z'
    },
    {
        id: 3,
        username: 'manager',
        password: 'manager123',
        email: 'manager@example.com',
        role: 'manager',
        name: 'JoyManager',
        avatar: null,
        createdAt: '2024-01-01T00:00:00Z'
    }
]

/**
 * 模擬登入 API
 * @param {object} credentials - 登入憑證 { username, password }
 * @returns {Promise} - 登入結果
 */
export async function loginAPI(credentials) {
    await delay(800) // 模擬網路延遲

    const { username, password } = credentials

    // 查找用戶
    const user = mockUsers.find(u => u.username === username)

    if (!user) {
        throw new Error('用戶不存在')
    }

    if (user.password !== password) {
        throw new Error('密碼錯誤')
    }

    // 生成 token
    const token = generateMockJWT(user)

    // 返回登入成功資料（不包含密碼）
    const { password: _, ...userInfo } = user

    return {
        success: true,
        message: '登入成功',
        data: {
            token,
            user: userInfo
        }
    }
}

/**
 * 模擬登出 API
 * @returns {Promise} - 登出結果
 */
export async function logoutAPI() {
    await delay(300)

    return {
        success: true,
        message: '登出成功'
    }
}