// File: src/components/ResultPanel.jsx
import React from 'react';
import ScoreCard from './ScoreCard';
import SummaryCard from './SummaryCard';
import SkillsSection from './SkillsSection';
import RecommendationCard from './RecommendationCard';
import LoadingSpinner from './LoadingSpinner';
import ErrorMessage from './ErrorMessage';

const ResultPanel = ({ results, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="card result-panel center-content">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="card result-panel">
        <ErrorMessage message={error} />
      </div>
    );
  }

  if (!results) {
    return (
      <div className="card result-panel empty-state">
        <div className="empty-state-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>
        <h3>No Analysis Yet</h3>
        <p>Upload a resume and click Analyze to see your ATS score and insights.</p>
      </div>
    );
  }

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>Analysis Results</h2>
        <span className="status-badge">Complete</span>
      </div>
      
      <div className="results-grid">
        <ScoreCard 
          atsScore={results.ats_score || results.atsScore || 0} 
          matchPercentage={results.match_percentage || results.matchPercentage || 0} 
        />
        <SummaryCard 
          summary={results.summary} 
          strengths={results.strengths} 
          weaknesses={results.weaknesses} 
        />
        <SkillsSection 
          matchedSkills={results.matched_skills || results.matchedSkills || []} 
          missingSkills={results.missing_skills || results.missingSkills || []} 
        />
        <RecommendationCard recommendations={results.recommendations || []} />
      </div>
    </div>
  );
};

export default ResultPanel;