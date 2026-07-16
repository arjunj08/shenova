from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_read_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "ONLINE"

def test_analyze_resume_ats():
    payload = {
        "resumeText": "Experienced developer skilled in React, Node, and SQL architectures.",
        "targetRole": "React Specialist"
    }
    response = client.post("/api/ai/career/ats", json=payload)
    assert response.status_code == 200
    assert "score" in response.json()
    assert "missingSkills" in response.json()

def test_scan_safety_spam():
    payload = {
        "textContent": "Wire us a deposit of 200 dollars to secure your job application process immediately.",
        "scanType": "job"
    }
    response = client.post("/api/ai/safety/scan", json=payload)
    assert response.status_code == 200
    assert response.json()["verdict"] in ["Dangerous", "Suspicious", "Safe"]
    assert "riskScore" in response.json()
