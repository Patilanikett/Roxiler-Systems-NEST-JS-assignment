export const USER_ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  STORE_OWNER: 'store_owner'
};

export const RATING_SCALE = {
  MIN: 1,
  MAX: 5
};

export const VALIDATION_RULES = {
  NAME_MIN_LENGTH: 20,
  NAME_MAX_LENGTH: 60,
  ADDRESS_MAX_LENGTH: 400,
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_MAX_LENGTH: 16
};

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    CHANGE_PASSWORD: '/auth/change-password'
  },
  USERS: {
    LIST: '/users',
    CREATE: '/users',
    STATS: '/users/dashboard-stats'
  },
  STORES: {
    LIST: '/stores',
    CREATE: '/stores',
    SEARCH: '/stores/search'
  },
  RATINGS: {
    SUBMIT: '/ratings',
    MY_RATINGS: '/ratings/my-ratings',
    STORE_RATINGS: '/ratings/store-ratings',
    STORE_AVERAGE: '/ratings/store-average'
  }
};

export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  ADMIN: {
    DASHBOARD: '/admin/dashboard',
    USERS: '/admin/users',
    STORES: '/admin/stores'
  },
  USER: {
    STORES: '/user/stores',
    RATINGS: '/user/my-ratings'
  },
  STORE: {
    DASHBOARD: '/store/dashboard',
    RATINGS: '/store/ratings'
  }
};
