// File: src/components/SkillsSection.jsx
import React from 'react';

const SkillsSection = ({ matchedSkills, missingSkills }) => {
  return (
    <div className="card skills-section">
      <h3>Skills Analysis</h3>
      
      <div className="skills-container">
        <div className="skills-group">
          <h4>
            <span className="icon success-icon">✓</span>
            Matched Skills
          </h4>
          <div className="badges">
            {matchedSkills && matchedSkills.length > 0 ? (
              matchedSkills.map((skill, index) => (
                <span key={`matched-${index}`} className="badge badge-success">
                  {skill}
                </span>
              ))
            ) : (
              <p className="no-data">No matched skills found.</p>
            )}
          </div>
        </div>

        <div className="skills-group">
          <h4>
            <span className="icon error-icon">✗</span>
            Missing Skills
          </h4>
          <div className="badges">
            {missingSkills && missingSkills.length > 0 ? (
              missingSkills.map((skill, index) => (
                <span key={`missing-${index}`} className="badge badge-error">
                  {skill}
                </span>
              ))
            ) : (
              <p className="no-data">Great! No critical skills missing.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsSection;
