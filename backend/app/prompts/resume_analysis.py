def get_resume_analysis_prompt(resume_text: str):
    return f"""
You are an expert ATS Resume Analyzer.

Analyze the following resume.

Return ONLY valid JSON.

Schema:

{{
    "ats_score": 0,
    "experience_level": "",
    "strengths": [],
    "missing_skills": [],
    "projects": [],
    "summary": "",
    "suggestions": []
}}

Rules:

- ats_score must be between 0 and 100.
- strengths should contain only skills found in the resume.
- missing_skills should contain relevant skills to improve ATS performance.
- projects should list project names.
- summary should be 2–3 sentences.
- suggestions should contain exactly 5 actionable improvements.
- Return ONLY valid JSON.

Resume:

{resume_text}
"""