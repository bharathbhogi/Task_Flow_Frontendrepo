import React, { useState } from 'react';
import { TASK_STATUS } from '../../utils/constants';
import Button from '../common/Button';
import './TaskCard.css';

/**
 * Task Card Component
 */
function TaskCard({ task, onEdit, onDelete, onToggleStatus }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const isCompleted = task.status === TASK_STATUS.COMPLETED;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const isOverdue = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today && !isCompleted;
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setIsDeleting(true);
      await onDelete(task.id);
    }
  };

  const handleToggleStatus = async () => {
    await onToggleStatus(task.id);
  };

  return (
    <div className={`task-card ${isCompleted ? 'task-completed' : ''} ${isDeleting ? 'task-deleting' : ''}`}>
      <div className="task-card-header">
        <div className="task-checkbox-wrapper">
          <input
            type="checkbox"
            id={`task-${task.id}`}
            checked={isCompleted}
            onChange={handleToggleStatus}
            className="task-checkbox"
          />
          <label htmlFor={`task-${task.id}`} className="task-checkbox-label" />
        </div>
        
        <div className="task-content">
          <h3 className={`task-title ${isCompleted ? 'completed' : ''}`}>
            {task.title}
          </h3>
          <p className="task-description">{task.description}</p>
        </div>
      </div>

      <div className="task-card-footer">
        <div className="task-meta">
          <span className={`task-due-date ${isOverdue() ? 'overdue' : ''}`}>
            📅 {formatDate(task.dueDate)}
            {isOverdue() && ' (Overdue)'}
          </span>
          <span className={`task-status-badge ${task.status}`}>
            {task.status === TASK_STATUS.COMPLETED ? '✓ Completed' : '⏳ Pending'}
          </span>
        </div>

        <div className="task-actions">
          <Button
            variant="ghost"
            size="small"
            onClick={() => onEdit(task)}
            disabled={isDeleting}
          >
            Edit
          </Button>
          <Button
            variant="ghost"
            size="small"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;