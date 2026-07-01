// File: src/services/api.js
import axios from 'axios';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

const extractTextFromPDF = async (file) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  let text = '';
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    text += textContent.items.map(item => item.str).join(' ') + ' ';
  }
  return text;
};

const parseAnalysis = (data) => {
    try {
        if (!data) return {};
        if (typeof data === 'object') return data;
        
        // Remove markdown code blocks if Ollama included them
        let cleanStr = data.replace(/```json/g, '').replace(/```/g, '').trim();
        // In case it starts with something else, find the first '{' and last '}'
        const firstBrace = cleanStr.indexOf('{');
        const lastBrace = cleanStr.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1) {
            cleanStr = cleanStr.substring(firstBrace, lastBrace + 1);
        }
        return JSON.parse(cleanStr);
    } catch (e) {
        console.error("Failed to parse JSON:", e);
        return {};
    }
};

export const analyzeResume = async (file, jobDescription) => {
  try {
    // 1. Upload File
    const formData = new FormData();
    formData.append('file', file); 

    const uploadRes = await apiClient.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    
    const uploadAnalysis = parseAnalysis(uploadRes.data?.analysis);

    // 2. Extract Text locally and Analyze Job
    const resumeText = await extractTextFromPDF(file);
    
    const analyzeJobRes = await apiClient.post('/analyze-job', {
      resume_text: resumeText,
      job_description: jobDescription
    });
    
    const jobAnalysis = parseAnalysis(analyzeJobRes.data?.analysis);

    // 3. Combine Results
    return {
      atsScore: uploadAnalysis.ats_score || 0,
      matchPercentage: jobAnalysis.overall_match || 0,
      summary: jobAnalysis.summary || uploadAnalysis.summary || '',
      strengths: jobAnalysis.strengths || uploadAnalysis.strengths || [],
      weaknesses: jobAnalysis.weaknesses || [],
      matchedSkills: jobAnalysis.matched_skills || [],
      missingSkills: jobAnalysis.missing_skills || uploadAnalysis.missing_skills || [],
      recommendations: jobAnalysis.recommendation ? [jobAnalysis.recommendation] : (uploadAnalysis.suggestions || [])
    };
    
  } catch (error) {
    console.error("API Error:", error);
    if (error.response && error.response.data) {
      throw new Error(error.response.data.detail || 'An error occurred while analyzing the resume.');
    }
    throw new Error('Network error or server is unreachable.');
  }
};
