export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000/api',
  authBaseUrl: 'http://localhost:3000/api/auth',
  storageKeys: {
    accessToken: 'ecommerce_access_token',
    refreshToken: 'ecommerce_refresh_token',
    currentUser: 'ecommerce_current_user'
  }
} as const;
