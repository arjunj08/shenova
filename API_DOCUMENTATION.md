# SHENova ONE API Documentation

This document describes the REST APIs, WebSockets, and AI services backing the SHENova ONE operating system.

---

## 1. Spring Boot Backend Services (`port: 8081`)

All endpoints (except auth and websocket) require a JWT bearer token header:
`Authorization: Bearer <JWT_TOKEN>`

### Authentication Endpoints

#### Register User
* **URL**: `/api/auth/signup`
* **Method**: `POST`
* **Request Body**:
```json
{
  "name": "Sarah Jenkins",
  "email": "sarah@shenova.one",
  "password": "secure_password"
}
```
* **Success Response (200 OK)**:
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOi...",
  "user": {
    "id": 1,
    "name": "Sarah Jenkins",
    "email": "sarah@shenova.one",
    "role": "USER",
    "onboardingCompleted": false
  }
}
```

#### User Login (Triggers 2FA)
* **URL**: `/api/auth/login`
* **Method**: `POST`
* **Request Body**:
```json
{
  "email": "sarah@shenova.one",
  "password": "secure_password"
}
```
* **Success Response (200 OK)**:
```json
{
  "email": "sarah@shenova.one",
  "require2FA": true,
  "message": "2FA authentication code sent to registered contact."
}
```

#### Verify 2FA OTP
* **URL**: `/api/auth/verify-2fa`
* **Method**: `POST`
* **Request Body**:
```json
{
  "email": "sarah@shenova.one",
  "code": "123456"
}
```
* **Success Response (200 OK)**:
```json
{
  "token": "eyJhbGciOi...",
  "user": {
    "id": 1,
    "name": "Sarah Jenkins",
    "email": "sarah@shenova.one",
    "role": "USER",
    "onboardingCompleted": false
  }
}
```

---

### Onboarding & Opportunities

#### Submit Onboarding Profile
* **URL**: `/api/opportunities/onboarding`
* **Method**: `POST`
* **Request Body**:
```json
{
  "age": 24,
  "education": "Bachelor's in CS",
  "careerGoal": "Transition to ML engineering",
  "country": "Kenya",
  "skills": ["Python", "JS"],
  "interests": ["AI Ethics"],
  "currentChallenges": "Mentorship gap"
}
```
* **Response (200 OK)**:
```json
{
  "successScore": 84,
  "growthIndex": 88,
  "riskProfile": {
    "level": "Medium",
    "risks": [
      { "factor": "Mentorship Gap", "level": "High", "description": "Lacking direct exec lines." }
    ]
  },
  "dna": {
    "leadership": 80, "technical": 75, "innovation": 90, "resilience": 85, "growth": 80, "network": 65
  },
  "roadmap": [
    {
      "phase": "Phase 1: Foundation",
      "title": "Upskill in Python",
      "tasks": ["Enroll in AI syllabus", "Deploy 3 GitHub repos"],
      "status": "In Progress"
    }
  ]
}
```

---

### Real-Time WebSocket Chat
* **URL**: `ws://localhost:8081/ws-chat`
* **Protocol**: WebSocket
* **Description**: Establish persistent socket connections to stream prompt payloads to Nova AI. Returns dynamic responses with simulated thinking latency.

---

## 2. Python FastAPI AI Engine Services (`port: 8000`)

### Resume ATS Scorer
* **URL**: `/api/ai/career/ats`
* **Method**: `POST`
* **Request Body**:
```json
{
  "resumeText": "Experienced React developer...",
  "targetRole": "React Specialist"
}
```
* **Response (200 OK)**:
```json
{
  "score": 82,
  "targetRole": "React Specialist",
  "missingSkills": ["Docker", "Tailwind v4"],
  "improvements": ["Quantify achievements on work records."]
}
```

### Safety Scam Scanner
* **URL**: `/api/ai/safety/scan`
* **Method**: `POST`
* **Request Body**:
```json
{
  "textContent": "Wire deposit money immediately...",
  "scanType": "job"
}
```
* **Response (200 OK)**:
```json
{
  "verdict": "Dangerous",
  "riskScore": 75,
  "indicators": ["Asks for advance fee deposit payment."],
  "scanType": "job",
  "recommendation": "Do NOT share personal documents."
}
```
