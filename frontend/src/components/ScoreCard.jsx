// File: src/components/ScoreCard.jsx
import React from 'react';

const ScoreCard = ({ atsScore, matchPercentage }) => {
  // Calculate SVG circle properties
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const scoreOffset = circumference - (atsScore / 100) * circumference;
  const matchOffset = circumference - (matchPercentage / 100) * circumference;

  const getScoreColor = (score) => {
    if (score >= 80) return '#10b981'; // Green
    if (score >= 60) return '#f59e0b'; // Yellow
    return '#ef4444'; // Red
  };

  return (
    <div className="card score-card">
      <h3>ATS Match Scores</h3>
      <div className="scores-container">
        
        <div className="score-item">
          <div className="circular-progress">
            <svg viewBox="0 0 100 100" className="progress-svg">
              <circle cx="50" cy="50" r={radius} className="progress-bg" />
              <circle 
                cx="50" 
                cy="50" 
                r={radius} 
                className="progress-bar"
                stroke={getScoreColor(atsScore)}
                strokeDasharray={circumference}
                strokeDashoffset={scoreOffset}
              />
            </svg>
            <div className="score-text">
              <span className="score-value">{atsScore}</span>
              <span className="score-label">/100</span>
            </div>
          </div>
          <h4>ATS Score</h4>
        </div>

        <div className="score-item">
          <div className="circular-progress">
            <svg viewBox="0 0 100 100" className="progress-svg">
              <circle cx="50" cy="50" r={radius} className="progress-bg" />
              <circle 
                cx="50" 
                cy="50" 
                r={radius} 
                className="progress-bar match-bar"
                stroke="#6366f1"
                strokeDasharray={circumference}
                strokeDashoffset={matchOffset}
              />
            </svg>
            <div className="score-text">
              <span className="score-value">{matchPercentage}%</span>
            </div>
          </div>
          <h4>Overall Match</h4>
        </div>

      </div>
    </div>
  );
};

export default ScoreCard;
