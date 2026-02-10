import React, { createContext, useState, useEffect } from 'react';
import {
  getCurrentUser,
  setCurrentUser,
  logoutUser,
  saveUser,
  findUserByEmail,
  emailExists
} from '../utils/storage';
import { 
  validateEmail, 
  validatePassword, 
  validateName 
} from '../utils/validation';

// Create and export context
export const AuthContext = createContext(null);

/**
 * Authentication Context Provider
 * Manages user authentication state and operations
 */
export function AuthProvider({ children }) {
  const [currentUser, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing user session on mount
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setUser(user);
    }
    setLoading(false);
  }, []);

  /**
   * Register a new user
   */
  const signup = async (name, email, password) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      // Validate inputs
      const nameValidation = validateName(name);
      if (!nameValidation.isValid) {
        throw new Error(nameValidation.error);
      }

      const emailValidation = validateEmail(email);
      if (!emailValidation.isValid) {
        throw new Error(emailValidation.error);
      }

      const passwordValidation = validatePassword(password);
      if (!passwordValidation.isValid) {
        throw new Error(passwordValidation.error);
      }

      // Check if email already exists
      if (emailExists(email)) {
        throw new Error('Email already registered');
      }

      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password, // In production, this would be hashed
        createdAt: new Date().toISOString()
      };

      // Save user to storage
      saveUser(newUser);

      // Set as current user (auto-login)
      const userSession = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email
      };
      
      setCurrentUser(userSession);
      setUser(userSession);
      
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  /**
   * Login existing user
   */
  const login = async (email, password) => {
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      // Validate inputs
      const emailValidation = validateEmail(email);
      if (!emailValidation.isValid) {
        throw new Error(emailValidation.error);
      }

      const passwordValidation = validatePassword(password);
      if (!passwordValidation.isValid) {
        throw new Error(passwordValidation.error);
      }

      // Find user
      const user = findUserByEmail(email);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check password
      if (user.password !== password) {
        throw new Error('Invalid email or password');
      }

      // Create session
      const userSession = {
        id: user.id,
        name: user.name,
        email: user.email
      };

      setCurrentUser(userSession);
      setUser(userSession);
      
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  /**
   * Logout current user
   */
  const logout = () => {
    logoutUser();
    setUser(null);
  };

  const value = {
    currentUser,
    loading,
    signup,
    login,
    logout,
    isAuthenticated: !!currentUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}