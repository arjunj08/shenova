"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp, OnboardingDNA } from "@/context/AppContext";
import { 
  Sparkles, 
  Target, 
  MapPin, 
  Wrench, 
  Brain, 
  ShieldAlert, 
  Compass, 
  CheckCircle2, 
  ArrowRight, 
  Loader2,
  Calendar,
  DollarSign
} from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const { setOnboarding, demoMode, token } = useApp();

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  // Form Fields State
  const [formData, setFormData] = useState({
    age: 24,
    education: "Bachelor's in Computer Science",
    careerGoal: "Transition into AI Ethics and Software Engineering",
    country: "Kenya",
    languages: ["English", "Swahili"],
    interests: ["Artificial Intelligence", "Community Development", "SaaS Startups"],
    skills: ["JavaScript", "Python", "Technical Writing"],
    financialStatus: "Under $10,000 yearly",
    currentChallenges: "Limited local tech mentors, high cloud GPU computing costs, lack of formal networking links.",
    dreamJob: "Senior AI Engineer",
    dreamCompany: "OpenAI",
    businessInterest: "EdTech AI Platforms",
    healthGoals: ["Reduce daily work stress", "Improve sleep hygiene"],
    learningStyle: "Hands-on projects",
    availability: "10-15 hours per week"
  });

  const [skillsInput, setSkillsInput] = useState("");
  const [interestsInput, setInterestsInput] = useState("");

  const [results, setResults] = useState<OnboardingDNA | null>(null);

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      handleSubmitOnboarding();
    }
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmitOnboarding = async () => {
    setLoading(true);
    
    // Structure payload
    const payload = {
      ...formData,
      skills: formData.skills,
      interests: formData.interests
    };

    try {
      if (demoMode) {
        // Simulated local onboarding calculation
        await new Promise((resolve) => setTimeout(resolve, 2000));
        
        const generatedStats: OnboardingDNA = {
          successScore: 84,
          growthIndex: 88,
          riskProfile: {
            level: "Medium",
            risks: [
              { factor: "Mentorship Gap", level: "High", description: "Minimal direct lines to active female executives in your region." },
              { factor: "Financial Overhead", level: "Medium", description: "Bootstrapping learning cycles on an entry budget." },
              { factor: "Skill Integration", level: "Low", description: "Good fundamental logic. Needs DevOps/Deployment focus." }
            ]
          },
          dna: {
            leadership: 80,
            technical: 75,
            innovation: 90,
            resilience: 85,
            growth: 80,
            network: 65
          },
          roadmap: [
            {
              phase: "Phase 1: Foundation (Months 1-3)",
              title: `Upskill in ${formData.skills[0] || "AI Foundations"} & Devops`,
              tasks: [
                "Enroll in the SHENova AI learning pathway.",
                "Dedicate 8 hours weekly to practice Cloud deployment pipelines.",
                "Build 3 open-source repositories matching AI Ethics targets."
              ],
              status: "In Progress"
            },
            {
              phase: "Phase 2: Acceleration (Months 4-6)",
              title: "Mentor Match & Portfolio Optimization",
              tasks: [
                "Use SHENova matching engine to connect with a mentor in Kenya or Europe.",
                "Publish first technical prototype outline to the community forum.",
                "Optimize LinkedIn and Github bios using Career Coach suggestions."
              ],
              status: "Upcoming"
            },
            {
              phase: "Phase 3: Launch (Months 7-12)",
              title: "Scholarship & Venture Grant Submissions",
              tasks: [
                "Apply to Google Women Techmakers & SheStarts incubator grants.",
                "Simulate mock interview exercises in the Leadership Lab simulator.",
                "Join a hackathon crew using the Community team finder."
              ],
              status: "Upcoming"
            }
          ]
        };

        setResults(generatedStats);
        setOnboarding(generatedStats);
      } else {
        // Calling Spring Boot server which routes or falls back
        const response = await fetch("http://localhost:8081/api/opportunities/onboarding", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Failed to process onboarding profile");
        }

        setResults(data);
        setOnboarding(data);
      }
    } catch (err) {
      console.error(err);
      // Failover safely to local simulation if servers reject or are unreachable
      const backupStats: OnboardingDNA = {
        successScore: 80,
        growthIndex: 82,
        riskProfile: {
          level: "Medium",
          risks: [{ factor: "Server Timeout", level: "Low", description: "Auto-calculated local offline fallback." }]
        },
        dna: { leadership: 70, technical: 75, innovation: 80, resilience: 85, growth: 80, network: 70 },
        roadmap: [
          { phase: "Phase 1: Standard", title: "Local Onboarding Success", tasks: ["Explore modules on the dashboard."], status: "In Progress" }
        ]
      };
      setResults(backupStats);
      setOnboarding(backupStats);
    } finally {
      setLoading(false);
    }
  };

  const addSkill = () => {
    if (skillsInput && !formData.skills.includes(skillsInput)) {
      setFormData(prev => ({ ...prev, skills: [...prev.skills, skillsInput] }));
      setSkillsInput("");
    }
  };

  const removeSkill = (s: string) => {
    setFormData(prev => ({ ...prev, skills: prev.skills.filter(item => item !== s) }));
  };

  const addInterest = () => {
    if (interestsInput && !formData.interests.includes(interestsInput)) {
      setFormData(prev => ({ ...prev, interests: [...prev.interests, interestsInput] }));
      setInterestsInput("");
    }
  };

  const removeInterest = (i: string) => {
    setFormData(prev => ({ ...prev, interests: prev.interests.filter(item => item !== i) }));
  };

  return (
    <div className="relative min-h-screen bg-background flex flex-col items-center justify-center p-6">
      
      {/* Background blobs */}
      <div className="absolute top-[10%] -left-[10%] w-96 h-96 rounded-full bg-primary/10 blur-[80px] animate-pulse-glow" />
      <div className="absolute bottom-[10%] -right-[10%] w-96 h-96 rounded-full bg-accent/10 blur-[80px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="w-full max-w-3xl glass p-8 md:p-12 rounded-3xl border border-primary/20 z-10">
        
        {/* Results Screen */}
        {results ? (
          <div className="space-y-8">
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold mb-4">
                <Sparkles className="w-4 h-4 text-accent animate-spin-slow" />
                <span>Opportunity DNA™ Computed</span>
              </div>
              <h2 className="font-outfit text-3xl font-extrabold tracking-tight">Your Personal Roadmap is Ready</h2>
              <p className="text-xs text-muted-foreground mt-2">
                SHENova AI engine has analyzed your profile and projected growth indexes.
              </p>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-secondary/30 border border-primary/10 text-center">
                <h4 className="text-xs uppercase font-bold text-muted-foreground">Success Score™</h4>
                <div className="text-4xl font-extrabold text-primary font-mono mt-2">{results.successScore}%</div>
                <span className="text-[10px] text-muted-foreground block mt-1">Acceptance readiness likelihood</span>
              </div>
              <div className="p-5 rounded-2xl bg-secondary/30 border border-primary/10 text-center">
                <h4 className="text-xs uppercase font-bold text-muted-foreground">Growth Index™</h4>
                <div className="text-4xl font-extrabold text-accent font-mono mt-2">{results.growthIndex}%</div>
                <span className="text-[10px] text-muted-foreground block mt-1">Skill progression speed index</span>
              </div>
              <div className="p-5 rounded-2xl bg-secondary/30 border border-primary/10 text-center">
                <h4 className="text-xs uppercase font-bold text-muted-foreground">Risk Profile™</h4>
                <div className="text-lg font-bold text-foreground mt-3 flex items-center justify-center space-x-1.5">
                  <ShieldAlert className="w-5 h-5 text-red-500" />
                  <span>{results.riskProfile.level} Risk</span>
                </div>
                <span className="text-[10px] text-muted-foreground block mt-1">Target roadblocks level</span>
              </div>
            </div>

            {/* DNA Breakdown */}
            <div className="p-6 rounded-2xl glass border border-border">
              <h3 className="text-sm font-bold flex items-center space-x-2 mb-4">
                <Brain className="w-5 h-5 text-primary" />
                <span>Opportunity DNA Breakdown</span>
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
                {Object.entries(results.dna).map(([key, val]) => (
                  <div key={key} className="p-3 bg-background/50 rounded-xl text-center border border-border">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground block">{key}</span>
                    <span className="text-lg font-extrabold font-mono text-foreground">{val}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Roadmap Milestones */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold flex items-center space-x-2">
                <Compass className="w-5 h-5 text-accent" />
                <span>Personal AI Roadmap™ Milestones</span>
              </h3>
              
              <div className="space-y-4">
                {results.roadmap.map((phase, idx) => (
                  <div key={idx} className="p-6 rounded-2xl glass border border-border hover:border-primary/30 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-primary font-mono">{phase.phase}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-muted font-bold text-muted-foreground">{phase.status}</span>
                    </div>
                    <h4 className="font-bold text-foreground text-sm mb-3">{phase.title}</h4>
                    <ul className="space-y-2">
                      {phase.tasks.map((task, tidx) => (
                        <li key={tidx} className="text-xs text-muted-foreground flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Dashboard Redirect */}
            <button 
              onClick={() => router.push("/dashboard")}
              className="w-full py-4 rounded-xl bg-primary text-white font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-primary/20 hover:scale-102 active:scale-98 transition-all"
            >
              <span>Access Main Dashboard</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        ) : (
          /* Questionnaire Steps */
          <div className="space-y-8">
            
            {/* Wizard Header Progress */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-semibold text-muted-foreground">
                <span>Step {step} of 3</span>
                <span>{step === 1 ? "Demographics & Goal" : (step === 2 ? "Experience & Financials" : "Styles & Safety")}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-muted overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            {loading ? (
              <div className="py-20 flex flex-col items-center justify-center text-center space-y-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <h3 className="text-lg font-bold">Computing Opportunity DNA™</h3>
                <p className="text-xs text-muted-foreground max-w-xs">
                  Nova AI is auditing your goals, skills, and constraints against 100+ global scholarship benchmarks...
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Step 1 Form */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground">Your Age</label>
                        <input 
                          type="number"
                          value={formData.age}
                          onChange={(e) => setFormData(prev => ({ ...prev, age: parseInt(e.target.value) || 24 }))}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground">Country</label>
                        <input 
                          type="text"
                          value={formData.country}
                          onChange={(e) => setFormData(prev => ({ ...prev, country: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground flex items-center space-x-1">
                        <Brain className="w-3.5 h-3.5" />
                        <span>Education Background</span>
                      </label>
                      <input 
                        type="text"
                        value={formData.education}
                        onChange={(e) => setFormData(prev => ({ ...prev, education: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground flex items-center space-x-1">
                        <Target className="w-3.5 h-3.5" />
                        <span>Career Target Goal</span>
                      </label>
                      <input 
                        type="text"
                        value={formData.careerGoal}
                        onChange={(e) => setFormData(prev => ({ ...prev, careerGoal: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>
                )}

                {/* Step 2 Form */}
                {step === 2 && (
                  <div className="space-y-4">
                    {/* Skills Builder */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground flex items-center space-x-1">
                        <Wrench className="w-3.5 h-3.5" />
                        <span>Current Skills</span>
                      </label>
                      <div className="flex gap-2">
                        <input 
                          type="text"
                          placeholder="e.g. JavaScript, Public Speaking"
                          value={skillsInput}
                          onChange={(e) => setSkillsInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && addSkill()}
                          className="flex-grow px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        />
                        <button 
                          type="button"
                          onClick={addSkill}
                          className="px-4 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold text-xs border border-primary/20"
                        >
                          Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {formData.skills.map(s => (
                          <span key={s} className="px-2.5 py-1 rounded bg-primary/10 border border-primary/20 text-xs font-semibold text-primary flex items-center space-x-1">
                            <span>{s}</span>
                            <button type="button" onClick={() => removeSkill(s)} className="hover:text-accent font-bold">×</button>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interests Builder */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Topics of Interest</label>
                      <div className="flex gap-2">
                        <input 
                          type="text"
                          placeholder="e.g. AI Research, Startups"
                          value={interestsInput}
                          onChange={(e) => setInterestsInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && addInterest()}
                          className="flex-grow px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        />
                        <button 
                          type="button"
                          onClick={addInterest}
                          className="px-4 py-3 rounded-xl bg-secondary text-secondary-foreground font-semibold text-xs border border-primary/20"
                        >
                          Add
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {formData.interests.map(i => (
                          <span key={i} className="px-2.5 py-1 rounded bg-accent/10 border border-accent/20 text-xs font-semibold text-accent flex items-center space-x-1">
                            <span>{i}</span>
                            <button type="button" onClick={() => removeInterest(i)} className="hover:text-primary font-bold">×</button>
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground flex items-center space-x-1">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>Financial Status / Budget Scope</span>
                      </label>
                      <select 
                        value={formData.financialStatus}
                        onChange={(e) => setFormData(prev => ({ ...prev, financialStatus: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                      >
                        <option>Under $10,000 yearly</option>
                        <option>$10,000 - $30,000 yearly</option>
                        <option>Over $30,000 yearly</option>
                        <option>Seeking Full Financial Aid / Scholarships</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Step 3 Form */}
                {step === 3 && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-muted-foreground">Current Roadblocks or Challenges</label>
                      <textarea 
                        rows={3}
                        value={formData.currentChallenges}
                        onChange={(e) => setFormData(prev => ({ ...prev, currentChallenges: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground">Learning Style Preference</label>
                        <select 
                          value={formData.learningStyle}
                          onChange={(e) => setFormData(prev => ({ ...prev, learningStyle: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        >
                          <option>Hands-on projects</option>
                          <option>Video lectures & courses</option>
                          <option>Textbook & academic research papers</option>
                          <option>1-on-1 Mentorship discussions</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground flex items-center space-x-1">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Weekly Availability</span>
                        </label>
                        <select 
                          value={formData.availability}
                          onChange={(e) => setFormData(prev => ({ ...prev, availability: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        >
                          <option>Less than 5 hours</option>
                          <option>5-10 hours per week</option>
                          <option>10-15 hours per week</option>
                          <option>Full-time focus (20+ hours)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground">Dream Job</label>
                        <input 
                          type="text"
                          value={formData.dreamJob}
                          onChange={(e) => setFormData(prev => ({ ...prev, dreamJob: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground">Dream Company</label>
                        <input 
                          type="text"
                          value={formData.dreamCompany}
                          onChange={(e) => setFormData(prev => ({ ...prev, dreamCompany: e.target.value }))}
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-2 focus:ring-primary focus:outline-none text-sm font-medium"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Footer Controls */}
                <div className="flex justify-between items-center pt-6 border-t border-border">
                  <button 
                    type="button"
                    onClick={handlePrevStep}
                    disabled={step === 1}
                    className="px-6 py-3 rounded-xl border border-border text-foreground font-semibold hover:bg-muted text-xs disabled:opacity-30 disabled:pointer-events-none"
                  >
                    Previous
                  </button>

                  <button 
                    type="button"
                    onClick={handleNextStep}
                    className="px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:bg-primary/95 flex items-center space-x-1 text-xs"
                  >
                    <span>{step === 3 ? "Generate DNA Profile" : "Continue"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
