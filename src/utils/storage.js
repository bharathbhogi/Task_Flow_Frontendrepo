import { STORAGE_KEYS } from './constants';

/**
 * Storage utility functions for LocalStorage operations
 */

// Get item from localStorage
export const getStorageItem = (key) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return null;
  }
};

// Set item in localStorage
export const setStorageItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error);
    return false;
  }
};

// Remove item from localStorage
export const removeStorageItem = (key) => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing ${key} from localStorage:`, error);
    return false;
  }
};

// Clear all app data
export const clearAllStorage = () => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    return true;
  } catch (error) {
    console.error('Error clearing localStorage:', error);
    return false;
  }
};

// Get all users
export const getAllUsers = () => {
  return getStorageItem(STORAGE_KEYS.USERS) || [];
};

// Save user
export const saveUser = (user) => {
  const users = getAllUsers();
  users.push(user);
  return setStorageItem(STORAGE_KEYS.USERS, users);
};

// Get current logged-in user
export const getCurrentUser = () => {
  return getStorageItem(STORAGE_KEYS.CURRENT_USER);
};

// Set current user
export const setCurrentUser = (user) => {
  return setStorageItem(STORAGE_KEYS.CURRENT_USER, user);
};

// Logout user
export const logoutUser = () => {
  return removeStorageItem(STORAGE_KEYS.CURRENT_USER);
};

// Get tasks for specific user
export const getUserTasks = (userId) => {
  const allTasks = getStorageItem(STORAGE_KEYS.TASKS) || {};
  return allTasks[userId] || [];
};

// Save tasks for specific user
export const saveUserTasks = (userId, tasks) => {
  const allTasks = getStorageItem(STORAGE_KEYS.TASKS) || {};
  allTasks[userId] = tasks;
  return setStorageItem(STORAGE_KEYS.TASKS, allTasks);
};

// Find user by email
export const findUserByEmail = (email) => {
  const users = getAllUsers();
  return users.find(user => user.email.toLowerCase() === email.toLowerCase());
};

// Check if email exists
export const emailExists = (email) => {
  return findUserByEmail(email) !== undefined;
};