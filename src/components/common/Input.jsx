import React from 'react';
import './Input.css';

/**
 * Reusable Input Component
 */
function Input({
  label,
  type = 'text',
  name,
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false,
  rows,
  className = ''
}) {
  const inputId = `input-${name}`;
  const isTextarea = type === 'textarea';

  return (
    <div className={`input-group ${className}`}>
      {label && (
        <label htmlFor={inputId} className="input-label">
          {label}
          {required && <span className="required">*</span>}
        </label>
      )}
      
      {isTextarea ? (
        <textarea
          id={inputId}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={rows || 4}
          className={`input-field ${error ? 'input-error' : ''}`}
        />
      ) : (
        <input
          id={inputId}
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          className={`input-field ${error ? 'input-error' : ''}`}
        />
      )}
      
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}

export default Input;