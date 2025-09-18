export default {
  useLogin: true,                   // 啟用登入功能
  authType: 'token',               // 使用 token 認證
  authCookieName: 'auth_token',    // cookie 名稱（如果使用 cookie）
  tokenExpireHours: 24,            // token 過期時間（小時）
  autoRefreshToken: true,          // 是否自動重新整理 token
  rememberLogin: true,             // 是否記住登入狀態
};