import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any, Optional

from services.nlp import AIService

app = FastAPI(
    title="SHENova ONE AI API",
    description="Python FastAPI NLP & Analytics engine for SHENova ONE operating system",
    version="1.0.0"
)

# Add CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ai_service = AIService()

# Pydantic models for request bodies
class OnboardingProfile(BaseModel):
    age: int
    education: str
    careerGoal: str
    country: str
    languages: List[str]
    interests: List[str]
    skills: List[str]
    financialStatus: str
    currentChallenges: str
    dreamJob: str
    dreamCompany: str
    businessInterest: str
    healthGoals: List[str]
    learningStyle: str
    availability: str

class ResumeATSRequest(BaseModel):
    resumeText: str
    targetRole: str

class StartupRequest(BaseModel):
    name: str
    description: str
    industry: str

class ScanRequest(BaseModel):
    textContent: str
    scanType: str  # 'job', 'scholarship', 'email', 'phishing'

class CourseRequest(BaseModel):
    topic: str
    difficulty: str  # 'Beginner', 'Intermediate', 'Advanced'

class SpeakingRequest(BaseModel):
    speechText: str

class HealthRequest(BaseModel):
    journalText: str

@app.get("/")
def read_root():
    return {"status": "ONLINE", "service": "SHENova ONE AI Core"}

@app.post("/api/ai/onboarding")
def analyze_onboarding(profile: OnboardingProfile):
    try:
        result = ai_service.generate_onboarding_dna(profile.model_dump())
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/career/ats")
def analyze_resume(req: ResumeATSRequest):
    try:
        result = ai_service.analyze_resume_ats(req.resumeText, req.targetRole)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/entrepreneurship/validate")
def validate_startup(req: StartupRequest):
    try:
        result = ai_service.validate_startup_idea(req.name, req.description, req.industry)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/safety/scan")
def scan_safety(req: ScanRequest):
    try:
        result = ai_service.scan_scam_content(req.textContent, req.scanType)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/learning/course")
def generate_course(req: CourseRequest):
    try:
        result = ai_service.generate_personalized_course(req.topic, req.difficulty)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/leadership/speaking")
def evaluate_speech(req: SpeakingRequest):
    try:
        result = ai_service.get_public_speaking_feedback(req.speechText)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/ai/health/check")
def evaluate_health(req: HealthRequest):
    try:
        text = req.journalText.lower()
        stress_words = ["tired", "stress", "anxious", "overwhelm", "exhaust", "burnout", "sleep", "pressure"]
        score = 0
        for w in stress_words:
            if w in text:
                score += 12
        score = min(100, max(15, score + int(random.random() * 10)))
        
        balance_score = max(30, 95 - score)
        burnout_risk = "Low" if score < 40 else ("Medium" if score < 70 else "High")
        
        tips = [
            "Consider blocking 15 minutes of quiet time between continuous work sessions.",
            "Take short walks outdoors or simple breathing cycles to restore oxygen levels.",
            "Utilize the SHENova community workspace to delegate or discuss project bottlenecks."
        ]
        
        return {
            "stressLevel": score,
            "workLifeBalance": balance_score,
            "burnoutRisk": burnout_risk,
            "meditationRecommendations": ["5-min Deep Focus Cycle", "Stress Relief Breathwork"],
            "habitTips": tips
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
