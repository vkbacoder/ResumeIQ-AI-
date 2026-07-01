// File: src/components/RecommendationCard.jsx
import React from 'react';

const RecommendationCard = ({ recommendations }) => {
  return (
    <div className="card recommendation-card">
      <h3>Actionable Recommendations</h3>
      
      {recommendations && recommendations.length > 0 ? (
        <ul className="recommendation-list">
          {recommendations.map((rec, index) => (
            <li key={index} className="recommendation-item">
              <div className="rec-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
              </div>
              <p>{rec}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="no-data">Your resume looks good! No specific recommendations right now.</p>
      )}
    </div>
  );
};

export default RecommendationCard;
