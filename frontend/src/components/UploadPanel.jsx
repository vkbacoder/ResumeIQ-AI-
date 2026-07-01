// File: src/components/UploadPanel.jsx
import React, { useState, useRef } from 'react';

const UploadPanel = ({ onAnalyze, isLoading }) => {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
      } else {
        alert('Please upload a PDF file.');
      }
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (file && jobDescription.trim()) {
      onAnalyze(file, jobDescription);
    }
  };

  return (
    <div className="card upload-panel">
      <h2>Analyze Your Resume</h2>
      <p className="subtitle">Upload your resume and paste the job description to get AI-powered insights.</p>
      
      <div className="form-group">
        <label>Upload Resume (PDF)</label>
        <div 
          className={`drop-zone ${isDragging ? 'drag-active' : ''} ${file ? 'has-file' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".pdf"
            className="hidden-input"
          />
          <div className="drop-zone-content">
            <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            {file ? (
              <div className="file-info">
                <span className="filename">{file.name}</span>
                <span className="file-size">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
              </div>
            ) : (
              <p>Drag & Drop your PDF here, or <span>Browse File</span></p>
            )}
          </div>
        </div>
      </div>

      <div className="form-group">
        <label>Job Description</label>
        <textarea 
          placeholder="Paste the job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={8}
          className="job-description-input"
        />
      </div>

      <button 
        className="primary-button"
        onClick={handleSubmit}
        disabled={isLoading || !file || !jobDescription.trim()}
      >
        {isLoading ? 'Analyzing...' : 'Analyze Resume'}
      </button>
    </div>
  );
};

export default UploadPanel;