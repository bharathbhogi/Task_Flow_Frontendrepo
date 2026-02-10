import React, { useContext, useState } from 'react';
import { TaskContext } from '../../context/TaskContext';
import TaskCard from './TaskCard';
import EmptyState from './EmptyState';
import Modal from '../common/Modal';
import TaskForm from './TaskForm';
import Loader from '../common/Loader';
import './TaskList.css';

/**
 * Task List Component
 */
function TaskList() {
  const { 
    tasks, 
    loading, 
    filter,
    updateTask, 
    deleteTask, 
    toggleTaskStatus 
  } = useContext(TaskContext);

  const [editingTask, setEditingTask] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setTimeout(() => setEditingTask(null), 200);
  };

  const handleUpdateTask = async (taskData) => {
    const result = await updateTask(editingTask.id, taskData);
    if (result.success) {
      handleCloseEditModal();
    }
    return result;
  };

  const handleDelete = async (taskId) => {
    await deleteTask(taskId);
  };

  const handleToggleStatus = async (taskId) => {
    await toggleTaskStatus(taskId);
  };

  if (loading && tasks.length === 0) {
    return <Loader size="large" text="Loading tasks..." />;
  }

  if (tasks.length === 0) {
    return <EmptyState filter={filter} />;
  }

  return (
    <>
      <div className="task-list">
        {tasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleStatus={handleToggleStatus}
          />
        ))}
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        title="Edit Task"
        size="medium"
      >
        <TaskForm
          task={editingTask}
          onSubmit={handleUpdateTask}
          onCancel={handleCloseEditModal}
          isLoading={loading}
        />
      </Modal>
    </>
  );
}

export default TaskList;