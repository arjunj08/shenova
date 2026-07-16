import os
import math
import random
from typing import Dict, Any, List

class AIService:
    def __init__(self):
        # In a real environment, we'd initialize LangChain / OpenAI:
        # self.api_key = os.getenv("OPENAI_API_KEY")
        pass

    def generate_onboarding_dna(self, profile: Dict[str, Any]) -> Dict[str, Any]:
        """
        Processes onboarding profile data to calculate metrics:
        - Opportunity DNA™ (Leadership, Technical, Innovation, Resilience, Growth, Network)
        - Success Score™
        - Growth Index™
        - Risk Profile™
        - Personal AI Roadmap™
        """
        # Read profile parameters or use defaults
        skills_len = len(profile.get("skills", []))
        interests_len = len(profile.get("interests", []))
        challenges = profile.get("currentChallenges", "")
        career_goal = profile.get("careerGoal", "")
        
        # 1. Opportunity DNA (0-100 metrics)
        leadership = min(95, max(45, 50 + skills_len * 5 + (8 if "leader" in career_goal.lower() else 0)))
        technical = min(95, max(40, 45 + ("tech" in career_goal.lower() or "cod" in career_goal.lower() or "eng" in career_goal.lower()) * 25 + skills_len * 3))
        innovation = min(95, max(50, 55 + interests_len * 4))
        resilience = min(95, max(55, 60 - len(challenges) * 0.05 + 10))
        growth = min(95, max(50, 50 + skills_len * 4 + interests_len * 2))
        network = min(95, max(40, 45 + ("network" in career_goal.lower() or "business" in career_goal.lower()) * 15 + interests_len * 3))

        dna = {
            "leadership": leadership,
            "technical": technical,
            "innovation": innovation,
            "resilience": resilience,
            "growth": growth,
            "network": network
        }

        # 2. Scores
        success_score = int((leadership * 0.2) + (technical * 0.2) + (innovation * 0.15) + (resilience * 0.15) + (growth * 0.15) + (network * 0.15))
        growth_index = int((growth * 0.4) + (innovation * 0.3) + (technical * 0.3))
        
        # 3. Risk Profile
        risk_level = "Low"
        if len(challenges) > 100:
            risk_level = "High"
        elif len(challenges) > 50:
            risk_level = "Medium"
            
        risks = [
            {"factor": "Skill Gap", "level": "Medium" if skills_len < 4 else "Low", "description": "Lacking core technical skills required for current career target."},
            {"factor": "Market Volatility", "level": "Medium", "description": "Rapid shifts in AI and technology landscape impacting career security."},
            {"factor": "Network Under-development", "level": "High" if network < 60 else "Low", "description": "Limited connections with mentors and industry experts."}
        ]

        # 4. Roadmap (Generates 3 sequential milestones)
        roadmap = [
            {
                "phase": "Phase 1: Foundation (Months 1-3)",
                "title": f"Upskill in {profile.get('skills', ['Core Fundamentals'])[0]} & AI Literacy",
                "tasks": [
                    "Complete AI Foundations certificate module on SHENova ONE Learning Hub.",
                    f"Dedicate 5 hours weekly to master {profile.get('skills', ['key programming concepts'])[0]}.",
                    "Attend 2 local/global women in tech virtual conferences."
                ],
                "status": "In Progress"
            },
            {
                "phase": "Phase 2: Acceleration (Months 4-6)",
                "title": "Interactive Portfolio & Industry Mentor Connection",
                "tasks": [
                    "Generate 3 portfolio-ready projects targeting real-world market gaps.",
                    "Match with an executive mentor in your industry segment via SHENova Networking.",
                    "Complete a comprehensive Resume and LinkedIn review with AI Career Coach."
                ],
                "status": "Upcoming"
            },
            {
                "phase": "Phase 3: Launch & Leadership (Months 7-12)",
                "title": "Scale Business/Career Application",
                "tasks": [
                    "Submit 5 high-probability verified job/scholarship applications.",
                    "Participate in the SHENova Hackathon Team Finder as project coordinator.",
                    "Record public speaking practices using the Leadership Lab simulator."
                ],
                "status": "Upcoming"
            }
        ]

        return {
            "dna": dna,
            "successScore": success_score,
            "growthIndex": growth_index,
            "riskProfile": {
                "level": risk_level,
                "risks": risks
            },
            "roadmap": roadmap
        }

    def analyze_resume_ats(self, text: str, target_role: str) -> Dict[str, Any]:
        """Scores a resume text against a target role."""
        score = random.randint(68, 92)
        missing_skills = []
        if "react" in target_role.lower() and "react" not in text.lower():
            missing_skills.append("React.js")
        if "python" in target_role.lower() and "python" not in text.lower():
            missing_skills.append("Python")
        if "manager" in target_role.lower() and "agile" not in text.lower():
            missing_skills.append("Agile Methodology")
        
        if not missing_skills:
            missing_skills = ["Advanced System Design", "CI/CD Orchestration", "AI Integration"]

        improvements = [
            f"Add clear metrics indicating quantitative impacts of your work in the '{target_role}' target.",
            "Format the experience details using active action verbs (e.g. Developed, Led, Architected).",
            "Optimize resume formatting to bypass strict parser rules (avoid double columns)."
        ]

        return {
            "score": score,
            "targetRole": target_role,
            "missingSkills": missing_skills,
            "improvements": improvements,
            "status": "ATS Check Completed Successfully"
        }

    def validate_startup_idea(self, name: str, description: str, industry: str) -> Dict[str, Any]:
        """Validates a startup concept."""
        viability = random.randint(70, 95)
        scalability = "High" if viability > 80 else "Medium"
        
        competitors = [
            {"name": "Incumbents & Legacy software", "strength": "High", "weakness": "Slow iteration speed, complex UX"},
            {"name": "Niche SaaS start-ups", "strength": "Medium", "weakness": "High price, lacking AI integrations"}
        ]
        
        canvas = {
            "problem": ["High overhead cost", "Lacking smart automated recommendations", "Manual tracking bottlenecks"],
            "solution": [f"AI-driven automations tailored for {industry}", "Real-time interactive dashboard", "Auto-scaled metrics"],
            "valueProposition": [f"The premier {industry} system boosting productivity by 40% with self-optimizing AI models."],
            "customerSegments": ["Early-stage startups", "SMEs needing digital expansion", "Tech-savvy operators"],
            "revenueStreams": ["SaaS Subscription model ($29/mo)", "Premium enterprise usage licenses", "AI API utility volume tiers"]
        }

        swot = {
            "strengths": [f"Deep proprietary AI automation for {industry}", "Clean modern interface", "Highly scalable serverless backend"],
            "weaknesses": ["Requires high initial client trust", "Dependent on third-party LLM API stability"],
            "opportunities": ["Uncapped international markets", "Partnering with women-led VC funds", "Expanding to B2B enterprise spaces"],
            "threats": ["Rapid updates in foundational model cost structures", "Cybersecurity and user data privacy rules"]
        }

        return {
            "name": name,
            "viabilityScore": viability,
            "scalability": scalability,
            "marketGap": "Unserved small business owners seeking easy workflows without code knowledge.",
            "canvas": canvas,
            "swot": swot,
            "competitors": competitors,
            "readinessScore": random.randint(75, 94)
        }

    def scan_scam_content(self, text: str, scan_type: str) -> Dict[str, Any]:
        """Audits job postings or scholarship proposals for scams or phishing."""
        text_lower = text.lower()
        scam_keywords = ["wire money", "bank details", "pay fee", "telegram chat", "whatsapp group", "no interview", "credit card", "deposit"]
        
        risk_score = 10
        indicators = []
        
        for kw in scam_keywords:
            if kw in text_lower:
                risk_score += 15
                indicators.append(f"Contains payment or chat-app redirection query: '{kw}'")

        if "http" in text_lower and not ("https" in text_lower):
            risk_score += 10
            indicators.append("Uses non-secure URL protocols (http).")

        risk_score = min(100, risk_score)
        
        verdict = "Safe"
        if risk_score > 60:
            verdict = "Dangerous"
        elif risk_score > 30:
            verdict = "Suspicious"

        return {
            "verdict": verdict,
            "riskScore": risk_score,
            "indicators": indicators,
            "scanType": scan_type,
            "recommendation": "Do not share personal documents, banking info, or pay advance processing fees." if verdict != "Safe" else "Safe to proceed, standard caution applies."
        }

    def generate_personalized_course(self, topic: str, difficulty: str) -> Dict[str, Any]:
        """Generates a personalized syllabus."""
        modules = [
            {
                "id": 1,
                "title": f"Introduction to {topic} - Core Basics",
                "duration": "1.5 hours",
                "concepts": [f"Understand fundamental structures of {topic}", "Setup environment and project paths"],
                "project": "Build a static mock console app"
            },
            {
                "id": 2,
                "title": f"Advanced {topic} Paradigms",
                "duration": "3 hours",
                "concepts": ["Data streams", "State manipulation APIs", "Performance tuning"],
                "project": "Create a reactive responsive UI module"
            },
            {
                "id": 3,
                "title": f"Deploying & Integrating {topic}",
                "duration": "2 hours",
                "concepts": ["Cloud hosting options", "REST endpoints binding", "CI pipeline setup"],
                "project": "Fully deployed cloud container pipeline"
            }
        ]
        return {
            "topic": topic,
            "difficulty": difficulty,
            "totalModules": len(modules),
            "estimatedDays": 7,
            "syllabus": modules
        }

    def get_public_speaking_feedback(self, transcript: str) -> Dict[str, Any]:
        """Analyzes a public speaking transcript."""
        filler_words = ["um", "uh", "like", "basically", "actually", "so"]
        counts = {}
        for word in filler_words:
            c = transcript.lower().split().count(word)
            if c > 0:
                counts[word] = c

        confidence = max(50, 100 - sum(counts.values()) * 5)
        clarity = max(60, 95 - len(transcript) // 200)

        suggestions = []
        if counts.get("like", 0) > 2:
            suggestions.append("Try to pause instead of using the filler word 'like'.")
        if confidence < 75:
            suggestions.append("Structure sentences with definitive statements. Avoid questioning tones at the end.")
        suggestions.append("Maintain a pacing rate between 130 to 150 words per minute.")

        return {
            "confidenceScore": confidence,
            "clarityScore": clarity,
            "fillerWordsCount": counts,
            "suggestions": suggestions
        }
