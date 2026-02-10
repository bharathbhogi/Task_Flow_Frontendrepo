// Application constants
export const STORAGE_KEYS = {
    USERS: 'taskmanager_users',
    CURRENT_USER: 'taskmanager_current_user',
    TASKS: 'taskmanager_tasks'
  };
  
  export const TASK_STATUS = {
    PENDING: 'pending',
    COMPLETED: 'completed'
  };
  
  export const ROUTES = {
    LOGIN: '/login',
    SIGNUP: '/signup',
    DASHBOARD: '/dashboard'
  };
  
  export const VALIDATION_RULES = {
    EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    MIN_PASSWORD_LENGTH: 6,
    MIN_NAME_LENGTH: 2
  };