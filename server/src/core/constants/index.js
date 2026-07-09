const ORDER_STATUS = Object.freeze({
  PENDING: 'pending',
  PROCESSING: 'processing',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
});

const ROLES = Object.freeze({
  ADMIN: 'admin',
  MANAGER: 'manager',
  VIEWER: 'viewer',
});

const NOTIFICATION_TYPES = Object.freeze({
  INFO: 'info',
  WARNING: 'warning',
  SUCCESS: 'success',
  ERROR: 'error',
});

const CACHE_KEYS = Object.freeze({
  DASHBOARD: 'dashboard:stats',
  ORDERS_LIST: 'orders:list',
  CUSTOMERS_LIST: 'customers:list',
  REPORTS_MONTHLY: 'reports:monthly',
});

module.exports = { ORDER_STATUS, ROLES, NOTIFICATION_TYPES, CACHE_KEYS };
