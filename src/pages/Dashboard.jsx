import React, { useState, useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import Header from '../components/layout/Header';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import TaskForm from '../components/tasks/TaskForm';
import TaskList from '../components/tasks/TaskList';

import './Dashboard.css';

/**
 * Dashboard Page Component
 */
function Dashboard() {
  const { 
    addTask, 
    loading, 
    filter, 
    setFilter, 
    getTaskStats 
  } = useContext(TaskContext);

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const stats = getTaskStats();

  const handleOpenCreateModal = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const handleCreateTask = async (taskData) => {
    const result = await addTask(taskData);
    if (result.success) {
      handleCloseCreateModal();
    }
    return result;
  };

  const filters = [
    { value: 'all', label: 'All Tasks' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' }
  ];

  return (
    <div className="dashboard">
      <Header />

      <main className="dashboard-main">
        <div className="dashboard-container">
          {/* Dashboard Header */}
          <div className="dashboard-header">
            <div className="dashboard-title-section">
              <h1 className="dashboard-title">My Tasks</h1>
              <p className="dashboard-subtitle">
                Manage your daily tasks and stay organized
              </p>
            </div>
            <Button
              variant="primary"
              size="large"
              onClick={handleOpenCreateModal}
            >
              + New Task
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card stat-total">
              <div className="stat-icon">📋</div>
              <div className="stat-content">
                <div className="stat-value">{stats.total}</div>
                <div className="stat-label">Total Tasks</div>
              </div>
            </div>

            <div className="stat-card stat-pending">
              <div className="stat-icon">⏳</div>
              <div className="stat-content">
                <div className="stat-value">{stats.pending}</div>
                <div className="stat-label">Pending</div>
              </div>
            </div>

            <div className="stat-card stat-completed">
              <div className="stat-icon">✓</div>
              <div className="stat-content">
                <div className="stat-value">{stats.completed}</div>
                <div className="stat-label">Completed</div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="filters-section">
            <div className="filters">
              {filters.map(f => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={`filter-btn ${filter === f.value ? 'active' : ''}`}
                >
                  {f.label}
                  {f.value === 'all' && stats.total > 0 && (
                    <span className="filter-count">{stats.total}</span>
                  )}
                  {f.value === 'pending' && stats.pending > 0 && (
                    <span className="filter-count">{stats.pending}</span>
                  )}
                  {f.value === 'completed' && stats.completed > 0 && (
                    <span className="filter-count">{stats.completed}</span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Task List */}
          <div className="tasks-section">
            <TaskList />
          </div>
        </div>
      </main>

      {/* Create Task Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={handleCloseCreateModal}
        title="Create New Task"
        size="medium"
      >
        <TaskForm
          onSubmit={handleCreateTask}
          onCancel={handleCloseCreateModal}
          isLoading={loading}
        />
      </Modal>
    </div>
  );
}

export default Dashboard;