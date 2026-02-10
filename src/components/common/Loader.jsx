import React from 'react';
import './Loader.css';

/**
 * Loading Spinner Component
 */
function Loader({ size = 'medium', fullScreen = false, text = '' }) {
  if (fullScreen) {
    return (
      <div className="loader-fullscreen">
        <div className={`spinner spinner-${size}`}></div>
        {text && <p className="loader-text">{text}</p>}
      </div>
    );
  }

  return (
    <div className="loader-container">
      <div className={`spinner spinner-${size}`}></div>
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
}

export default Loader;