export const environment = {
  production: true,
  apiBaseUrl: 'https://api.example.com/api',
  authBaseUrl: 'https://api.example.com/api/auth',
  storageKeys: {
    accessToken: 'ecommerce_access_token',
    refreshToken: 'ecommerce_refresh_token',
    currentUser: 'ecommerce_current_user'
  }
} as const;
