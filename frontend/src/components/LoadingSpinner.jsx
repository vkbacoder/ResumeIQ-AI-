// File: src/components/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="loading-container">
      <div className="spinner">
        <div className="double-bounce1"></div>
        <div className="double-bounce2"></div>
      </div>
      <h3>Analyzing Resume...</h3>
      <p>Our AI is reviewing your resume against the job description.</p>
    </div>
  );
};

export default LoadingSpinner;
