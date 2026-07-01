// File: src/pages/Home.jsx
import React, { useState } from 'react';
import UploadPanel from '../components/UploadPanel';
import ResultPanel from '../components/ResultPanel';
import { analyzeResume } from '../services/api';

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleAnalyze = async (file, jobDescription) => {
    setLoading(true);
    setError(null);
    setResults(null);
    
    try {
      const data = await analyzeResume(file, jobDescription);
      setResults(data);
    } catch (err) {
      setError(err.message || 'Failed to analyze resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home-layout">
      <div className="home-column">
        <UploadPanel onAnalyze={handleAnalyze} isLoading={loading} />
      </div>
      <div className="home-column">
        <ResultPanel results={results} isLoading={loading} error={error} />
      </div>
    </div>
  );
};

export default Home;