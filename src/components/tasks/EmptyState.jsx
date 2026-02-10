import React from 'react';
import './EmptyState.css';

/**
 * Empty State Component for when no tasks exist
 */
function EmptyState({ filter }) {
  const getMessage = () => {
    switch (filter) {
      case 'pending':
        return {
          title: 'No pending tasks',
          subtitle: 'Great job! All tasks are completed.'
        };
      case 'completed':
        return {
          title: 'No completed tasks',
          subtitle: 'Complete some tasks to see them here.'
        };
      default:
        return {
          title: 'No tasks yet',
          subtitle: 'Create your first task to get started!'
        };
    }
  };

  const { title, subtitle } = getMessage();

  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <circle cx="60" cy="60" r="50" fill="#f3f4f6"/>
          <path 
            d="M40 60L52 72L80 44" 
            stroke="#6366f1" 
            strokeWidth="6" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-subtitle">{subtitle}</p>
    </div>
  );
}

export default EmptyState;