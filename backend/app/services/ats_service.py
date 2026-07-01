from app.prompts.job_match import get_job_match_prompt
from app.services.ollama_service import OllamaService


class ATSService:

    @staticmethod
    def analyze_job_match(
        resume_text: str,
        job_description: str
    ):

        prompt = get_job_match_prompt(
            resume_text,
            job_description
        )

        result = OllamaService.generate(prompt)

        return result