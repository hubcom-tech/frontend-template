export const ROUTER_NAME = {
  AUTH: {
    INDEX: '/(auth)',
    LOGIN_EMAIL: '/(auth)/email',
    LOGIN_EMAIL_UPSERT_ACCOUNT: '/(auth)/email/upsert-account',
    LOGIN_ANONYMOUS_ACCESS_WALLET: '/(auth)/anonymous/access-wallet',
  },
  PUBLIC: {
    TABS: {
      DASHBOARD: '/(public)/(tabs)/dashboard',
      PRODUCTS: '/(public)/(tabs)/products',
      BLOGS: '/(public)/(tabs)/blogs',
    },
    PRODUCT_DETAIL: '/(public)/products/[id]',
    BLOG_DETAIL: '/(public)/blogs/[id]',

  },
  PROTECTED: {
    DRAWER: {
      ACCOUNT: '/(protected)/(drawer)/account',
      SETTINGS: '/(protected)/(drawer)/settings',
    },
    TABS: {
      DASHBOARD: '/(protected)/(tabs)/dashboard',
      PRODUCTS: '/(protected)/(tabs)/products',
    },
    PRODUCTS: {
      PRODUCT_DETAIL: '/(protected)/product',
    },
    NESTED_MODAL: '/(protected)/nested-modal',
  },
  // Backward compatibility / Flattened shortcuts
  LOGIN: {
    AUTH_EMAIL_UPSERT_ACCOUNT: '/(auth)/email/upsert-account',
    AUTH_ANONYMOUS_ACCESS_WALLET: '/(auth)/anonymous/access-wallet',
    AUTH_EMAIL: '/(auth)/email',
  },
  SCANNER_SEARCH_SCREEN: '/(protected)/scanner',
  PRODUCTS: {
    PRODUCT_DETAIL: '/(protected)/products',
  },
} as const;
