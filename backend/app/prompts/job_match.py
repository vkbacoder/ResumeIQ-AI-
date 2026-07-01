def get_job_match_prompt(resume_text: str, job_description: str):
    return f"""
You are an expert ATS (Applicant Tracking System).

Compare the candidate's resume with the job description.

Return ONLY valid JSON.

Schema:

{{
    "overall_match": 0,
    "matched_skills": [],
    "missing_skills": [],
    "strengths": [],
    "weaknesses": [],
    "recommendation": "",
    "summary": ""
}}

Rules:

- overall_match should be between 0 and 100.
- matched_skills should contain skills found in both the resume and job description.
- missing_skills should contain required skills from the job description that are missing in the resume.
- strengths should highlight the candidate's strongest points.
- weaknesses should mention areas where the resume does not satisfy the job description.
- recommendation should be one of:
    - High Match
    - Moderate Match
    - Low Match
- summary should be 2–3 sentences.
- Return ONLY valid JSON.

Resume:

{resume_text}

Job Description:

{job_description}
"""