import { VALIDATION_RULES } from './constants';

/**
 * Validation utility functions
 */

export const validateEmail = (email) => {
  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }
  
  if (!VALIDATION_RULES.EMAIL_REGEX.test(email)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }
  
  return { isValid: true, error: '' };
};

export const validatePassword = (password) => {
  if (!password) {
    return { isValid: false, error: 'Password is required' };
  }
  
  if (password.length < VALIDATION_RULES.MIN_PASSWORD_LENGTH) {
    return { 
      isValid: false, 
      error: `Password must be at least ${VALIDATION_RULES.MIN_PASSWORD_LENGTH} characters` 
    };
  }
  
  return { isValid: true, error: '' };
};

export const validateName = (name) => {
  if (!name) {
    return { isValid: false, error: 'Name is required' };
  }
  
  if (name.trim().length < VALIDATION_RULES.MIN_NAME_LENGTH) {
    return { 
      isValid: false, 
      error: `Name must be at least ${VALIDATION_RULES.MIN_NAME_LENGTH} characters` 
    };
  }
  
  return { isValid: true, error: '' };
};

export const validateTaskTitle = (title) => {
  if (!title || !title.trim()) {
    return { isValid: false, error: 'Task title is required' };
  }
  
  if (title.trim().length < 3) {
    return { isValid: false, error: 'Task title must be at least 3 characters' };
  }
  
  return { isValid: true, error: '' };
};

export const validateTaskDescription = (description) => {
  if (!description || !description.trim()) {
    return { isValid: false, error: 'Task description is required' };
  }
  
  return { isValid: true, error: '' };
};

export const validateDueDate = (dueDate) => {
  if (!dueDate) {
    return { isValid: false, error: 'Due date is required' };
  }
  
  return { isValid: true, error: '' };
};