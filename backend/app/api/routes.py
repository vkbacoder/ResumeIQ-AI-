from fastapi import APIRouter, UploadFile, File, HTTPException
from pathlib import Path
import shutil

from app.services.pdf_parser import PDFParser
from app.services.ollama_service import OllamaService
from app.services.ats_service import ATSService
from app.schemas.job_request import JobRequest
from app.prompts.resume_analysis import get_resume_analysis_prompt

router = APIRouter()

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


# -------------------------
# Home
# -------------------------
@router.get("/")
def api_home():
    return {
        "message": "ResumeIQ AI API Running"
    }


# -------------------------
# Upload Resume
# -------------------------
@router.post("/upload")
async def upload_resume(file: UploadFile = File(...)):

    if file.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    try:

        # Save uploaded file
        file_path = UPLOAD_DIR / file.filename

        with file_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Extract resume text
        resume_text = PDFParser.extract_text(str(file_path))

        if not resume_text.strip():
            raise HTTPException(
                status_code=400,
                detail="No readable text found in PDF."
            )

        # Generate prompt
        prompt = get_resume_analysis_prompt(resume_text)

        # Analyze with Ollama
        analysis = OllamaService.generate(prompt)

        return {
            "status": "success",
            "filename": file.filename,
            "characters": len(resume_text),
            "analysis": analysis
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


# -------------------------
# Resume vs Job Description
# -------------------------
@router.post("/analyze-job")
def analyze_job(request: JobRequest):

    try:

        result = ATSService.analyze_job_match(
            request.resume_text,
            request.job_description
        )

        return {
            "status": "success",
            "analysis": result
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )