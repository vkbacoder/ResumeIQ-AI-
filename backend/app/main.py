from fastapi import FastAPI
from app.api.routes import router


app = FastAPI(
    title="ResumeIQ AI",
    version="1.0.0"
)

app.include_router(router, prefix="/api")

@app.get("/")
def home():
    return {
        "message": "Welcome to ResumeIQ AI"
        }

@app.get("/health")
def health():
    return {
        "status": "healthy"
        }