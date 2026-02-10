import React, { createContext, useState, useEffect, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { getUserTasks, saveUserTasks } from '../utils/storage';
import { TASK_STATUS } from '../utils/constants';
import {
  validateTaskTitle,
  validateTaskDescription,
  validateDueDate
} from '../utils/validation';

// Create and export context
export const TaskContext = createContext(null);

/**
 * Task Context Provider
 * Manages task state and operations per user
 */
export function TaskProvider({ children }) {
  const { currentUser } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all'); // all, pending, completed

  // Load tasks when user changes
  useEffect(() => {
    if (currentUser) {
      loadTasks();
    } else {
      setTasks([]);
    }
  }, [currentUser]);

  /**
   * Load tasks from storage
   */
  const loadTasks = async () => {
    setLoading(true);
    
    // Simulate loading delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (currentUser) {
      const userTasks = getUserTasks(currentUser.id);
      setTasks(userTasks);
    }
    
    setLoading(false);
  };

  /**
   * Save tasks to storage
   */
  const saveTasks = (updatedTasks) => {
    if (currentUser) {
      saveUserTasks(currentUser.id, updatedTasks);
      setTasks(updatedTasks);
    }
  };

  /**
   * Add new task
   */
  const addTask = async (taskData) => {
    setLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));

    try {
      // Validate task data
      const titleValidation = validateTaskTitle(taskData.title);
      if (!titleValidation.isValid) {
        throw new Error(titleValidation.error);
      }

      const descValidation = validateTaskDescription(taskData.description);
      if (!descValidation.isValid) {
        throw new Error(descValidation.error);
      }

      const dateValidation = validateDueDate(taskData.dueDate);
      if (!dateValidation.isValid) {
        throw new Error(dateValidation.error);
      }

      // Create new task
      const newTask = {
        id: Date.now().toString(),
        title: taskData.title.trim(),
        description: taskData.description.trim(),
        status: TASK_STATUS.PENDING,
        dueDate: taskData.dueDate,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      const updatedTasks = [newTask, ...tasks];
      saveTasks(updatedTasks);
      
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  /**
   * Update existing task
   */
  const updateTask = async (taskId, taskData) => {
    setLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));

    try {
      // Validate task data
      const titleValidation = validateTaskTitle(taskData.title);
      if (!titleValidation.isValid) {
        throw new Error(titleValidation.error);
      }

      const descValidation = validateTaskDescription(taskData.description);
      if (!descValidation.isValid) {
        throw new Error(descValidation.error);
      }

      const dateValidation = validateDueDate(taskData.dueDate);
      if (!dateValidation.isValid) {
        throw new Error(dateValidation.error);
      }

      const updatedTasks = tasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              title: taskData.title.trim(),
              description: taskData.description.trim(),
              dueDate: taskData.dueDate,
              updatedAt: new Date().toISOString()
            }
          : task
      );

      saveTasks(updatedTasks);
      
      setLoading(false);
      return { success: true };
    } catch (error) {
      setLoading(false);
      return { success: false, error: error.message };
    }
  };

  /**
   * Delete task
   */
  const deleteTask = async (taskId) => {
    setLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));

    const updatedTasks = tasks.filter(task => task.id !== taskId);
    saveTasks(updatedTasks);
    
    setLoading(false);
    return { success: true };
  };

  /**
   * Toggle task completion status
   */
  const toggleTaskStatus = async (taskId) => {
    setLoading(true);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 400));

    const updatedTasks = tasks.map(task =>
      task.id === taskId
        ? {
            ...task,
            status:
              task.status === TASK_STATUS.PENDING
                ? TASK_STATUS.COMPLETED
                : TASK_STATUS.PENDING,
            updatedAt: new Date().toISOString()
          }
        : task
    );

    saveTasks(updatedTasks);
    
    setLoading(false);
    return { success: true };
  };

  /**
   * Get filtered tasks based on current filter
   */
  const getFilteredTasks = () => {
    if (filter === 'pending') {
      return tasks.filter(task => task.status === TASK_STATUS.PENDING);
    } else if (filter === 'completed') {
      return tasks.filter(task => task.status === TASK_STATUS.COMPLETED);
    }
    return tasks;
  };

  /**
   * Get task statistics
   */
  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === TASK_STATUS.COMPLETED).length;
    const pending = tasks.filter(t => t.status === TASK_STATUS.PENDING).length;
    
    return { total, completed, pending };
  };

  const value = {
    tasks: getFilteredTasks(),
    allTasks: tasks,
    loading,
    filter,
    setFilter,
    addTask,
    updateTask,
    deleteTask,
    toggleTaskStatus,
    getTaskStats,
    refreshTasks: loadTasks
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}