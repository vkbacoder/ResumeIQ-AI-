// File: src/components/SummaryCard.jsx
import React from 'react';

const SummaryCard = ({ summary, strengths, weaknesses }) => {
  return (
    <div className="card summary-card">
      <h3>AI Summary</h3>
      <p className="summary-text">{summary || "No summary provided by the AI."}</p>

      <div className="sw-container">
        <div className="sw-column strengths">
          <h4>Strengths</h4>
          <ul>
            {strengths && strengths.length > 0 ? (
              strengths.map((item, i) => <li key={i}>{item}</li>)
            ) : (
              <li>No particular strengths identified.</li>
            )}
          </ul>
        </div>
        
        <div className="sw-column weaknesses">
          <h4>Areas to Improve</h4>
          <ul>
            {weaknesses && weaknesses.length > 0 ? (
              weaknesses.map((item, i) => <li key={i}>{item}</li>)
            ) : (
              <li>No significant weaknesses identified.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
