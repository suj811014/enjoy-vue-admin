// utils/jwt.js
/**
 * JWT 工具函數 - 用於純前端模擬
 */

/**
 * 解析 JWT token
 * @param {string} token - JWT token
 * @returns {object|null} - 解析後的 payload 或 null
 */
export function parseJWT(token) {
  try {
    if (!token) return null
    
    const parts = token.split('.')
    if (parts.length !== 3) return null
    
    const payload = JSON.parse(atob(parts[1]))
    return payload
  } catch (error) {
    console.error('JWT 解析失敗:', error)
    return null
  }
}

/**
 * 檢查 JWT token 是否過期
 * @param {string} token - JWT token
 * @returns {boolean} - 是否過期
 */
export function isTokenExpired(token) {
  const payload = parseJWT(token)
  if (!payload || !payload.exp) return true
  
  const currentTime = Math.floor(Date.now() / 1000)
  return payload.exp < currentTime
}

/**
 * 獲取 token 的剩餘時間（秒）
 * @param {string} token - JWT token
 * @returns {number} - 剩餘秒數，-1 表示已過期或無效
 */
export function getTokenRemainingTime(token) {
  const payload = parseJWT(token)
  if (!payload || !payload.exp) return -1
  
  const currentTime = Math.floor(Date.now() / 1000)
  const remaining = payload.exp - currentTime
  return remaining > 0 ? remaining : -1
}

/**
 * 格式化剩餘時間為可讀格式
 * @param {number} seconds - 秒數
 * @returns {string} - 格式化的時間字串
 */
export function formatRemainingTime(seconds) {
  if (seconds <= 0) return '已過期'
  
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = seconds % 60
  
  if (hours > 0) {
    return `${hours}小時${minutes}分鐘`
  } else if (minutes > 0) {
    return `${minutes}分鐘${secs}秒`
  } else {
    return `${secs}秒`
  }
}

/**
 * 檢查用戶權限
 * @param {string} token - JWT token
 * @param {string} requiredRole - 需要的角色
 * @returns {boolean} - 是否有權限
 */
export function hasPermission(token, requiredRole) {
  const payload = parseJWT(token)
  if (!payload || !payload.role) return false
  
  // 管理員有所有權限
  if (payload.role === 'admin') return true
  
  // 檢查特定角色
  return payload.role === requiredRole
}

/**
 * 模擬生成 JWT token
 * @param {object} userData - 用戶資料
 * @param {number} expiresInHours - 過期時間（小時）
 * @returns {string} - JWT token
 */
export function generateMockJWT(userData, expiresInHours = 24) {
  const header = {
    alg: 'HS256',
    typ: 'JWT'
  }
  
  const payload = {
    sub: userData.id,
    username: userData.username,
    role: userData.role,
    email: userData.email,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (expiresInHours * 60 * 60)
  }
  
  const signature = 'mock-signature-' + userData.id + '-' + Date.now()
  
  const encodedHeader = btoa(JSON.stringify(header))
  const encodedPayload = btoa(JSON.stringify(payload))
  const encodedSignature = btoa(signature)
  
  return `${encodedHeader}.${encodedPayload}.${encodedSignature}`
}
