"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Briefcase, 
  Sparkles, 
  Upload, 
  CheckCircle2, 
  Loader2, 
  Award, 
  MessageSquare,
  AlertTriangle,
  Play,
  RotateCcw,
  BadgeAlert,
  Coins
} from "lucide-react";

export default function CareerModule() {
  const { demoMode, token, addXP, completeMission } = useApp();

  const [activeSubTab, setActiveSubTab] = useState("ats");

  // ATS Section State
  const [resumeText, setResumeText] = useState("");
  const [targetRole, setTargetRole] = useState("React & Node Developer");
  const [atsLoading, setAtsLoading] = useState(false);
  const [atsResult, setAtsResult] = useState<any>(null);

  // Interview Simulator State
  const [interviewRole, setInterviewRole] = useState("Software Engineer");
  const [interviewType, setInterviewType] = useState("BEHAVIORAL");
  const [interviewActive, setInterviewActive] = useState(false);
  const [interviewLoading, setInterviewLoading] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState("");
  const [interviewLog, setInterviewLog] = useState<Array<{ q: string; a: string; feedback?: string; score?: number }>>([]);
  const [interviewCompleted, setInterviewCompleted] = useState(false);

  // Salary Predictor State
  const [predictingSalary, setPredictingSalary] = useState(false);
  const [salaryResult, setSalaryResult] = useState<any>(null);
  const [expYears, setExpYears] = useState(3);
  const [skillsSelected, setSkillsSelected] = useState<string[]>(["React", "Node.js"]);

  // 1. Submit ATS Analysis
  const handleAtsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeText.trim()) return;
    setAtsLoading(true);
    setAtsResult(null);

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        const mockAts = {
          score: 82,
          targetRole,
          missingSkills: ["Docker Containerization", "Tailwind CSS v4 Utilities", "Redis Caching Layers"],
          improvements: [
            "Quantify results in employment fields (e.g. 'boosted performance by 25%').",
            "Structure core technical skills section on top of employment details."
          ]
        };
        setAtsResult(mockAts);
        addXP(50);
        completeMission(2); // Complete mission
      } else {
        const response = await fetch("http://localhost:8081/api/career/ats", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ resumeText, targetRole })
        });
        const data = await response.json();
        if (response.ok) {
          setAtsResult(data);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setAtsLoading(false);
    }
  };

  // 2. Start Interview Simulator
  const handleStartInterview = async () => {
    setInterviewLoading(true);
    setInterviewActive(true);
    setInterviewCompleted(false);
    setInterviewLog([]);
    setQuestionIndex(0);

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setCurrentQuestion("Can you describe a situation where you had to lead a project under tight constraints and how you managed the scope?");
      } else {
        const response = await fetch("http://localhost:8081/api/career/interview/start", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ role: interviewRole, type: interviewType })
        });
        const data = await response.json();
        if (response.ok) {
          setCurrentQuestion(data.currentQuestion);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setInterviewLoading(false);
    }
  };

  // 3. Submit Interview Answer
  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerInput.trim()) return;

    setInterviewLoading(true);
    const userAnswer = answerInput;
    setAnswerInput("");

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 1200));
        
        let confidence = 85;
        let clarity = 80;
        if (userAnswer.toLowerCase().includes("um") || userAnswer.toLowerCase().includes("like")) {
          confidence -= 10;
        }

        const feedback = "Excellent structure using STAR format. You articulated conflict resolution well, but could specify key metrics achieved.";
        const nextQ = questionIndex < 2 
          ? "How do you handle technical disagreements when designing key backend API architectures with your colleagues?" 
          : "";
        
        setInterviewLog(prev => [...prev, { 
          q: currentQuestion, 
          a: userAnswer, 
          feedback, 
          score: (confidence + clarity) / 2 
        }]);

        if (questionIndex >= 2) {
          setInterviewCompleted(true);
          addXP(75);
        } else {
          setCurrentQuestion(nextQ);
          setQuestionIndex(prev => prev + 1);
        }
      } else {
        const response = await fetch("http://localhost:8081/api/career/interview/answer", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ answer: userAnswer, questionIndex })
        });
        const data = await response.json();
        if (response.ok) {
          setInterviewLog(prev => [...prev, {
            q: currentQuestion,
            a: userAnswer,
            feedback: data.feedback,
            score: (data.confidenceScore + data.clarityScore) / 2
          }]);
          if (data.isCompleted) {
            setInterviewCompleted(true);
          } else {
            setCurrentQuestion(data.nextQuestion);
            setQuestionIndex(prev => prev + 1);
          }
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setInterviewLoading(false);
    }
  };

  // 4. Run Salary Prediction
  const handleSalaryPredict = () => {
    setPredictingSalary(true);
    setTimeout(() => {
      let base = 65000;
      base += expYears * 8000;
      base += skillsSelected.length * 4000;
      
      setSalaryResult({
        low: base * 0.9,
        median: base,
        high: base * 1.15,
        careerForecast: "High demand in North America and Western Europe due to AI infrastructure expansions."
      });
      setPredictingSalary(false);
      addXP(20);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Career Coach</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Optimize resumes for Applicant Tracking Systems (ATS), rehearse interviews, and predict earning potentials.
        </p>
      </div>

      {/* Module Navigation Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveSubTab("ats")}
          className={`pb-3 hover:text-primary transition-all ${activeSubTab === "ats" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          ATS Resume Checker
        </button>
        <button 
          onClick={() => setActiveSubTab("interview")}
          className={`pb-3 hover:text-primary transition-all ${activeSubTab === "interview" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Interview Simulator
        </button>
        <button 
          onClick={() => setActiveSubTab("salary")}
          className={`pb-3 hover:text-primary transition-all ${activeSubTab === "salary" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Earning Forecasts
        </button>
      </div>

      {/* SUB-TABS VIEWS */}
      
      {/* ATS VIEW */}
      {activeSubTab === "ats" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Briefcase className="w-5 h-5 text-primary" />
              <span>ATS Scoring Sandbox</span>
            </h3>

            <form onSubmit={handleAtsSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Target Role</label>
                <input 
                  type="text" 
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Resume Plain Text</label>
                <textarea 
                  rows={8}
                  placeholder="Paste your resume text details here..."
                  value={resumeText}
                  onChange={(e) => setResumeText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary text-xs font-medium font-mono"
                />
              </div>

              <button 
                type="submit" 
                disabled={atsLoading}
                className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-semibold shadow-md shadow-primary/20 hover:scale-102 transition-transform flex items-center justify-center space-x-1.5 disabled:opacity-50"
              >
                {atsLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Scan Resume</span>}
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="glass p-6 rounded-3xl border border-border h-full flex flex-col justify-between min-h-[300px]">
              {atsLoading ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <span className="text-xs text-muted-foreground">Auditing resume skills...</span>
                </div>
              ) : atsResult ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-[9px] font-bold text-primary font-mono uppercase">Audit Feedback</span>
                    <h3 className="font-bold text-foreground text-sm mt-1">ATS Score for: {atsResult.targetRole}</h3>
                  </div>

                  {/* ATS gauge */}
                  <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                    <span className="text-xs font-bold text-muted-foreground uppercase">ATS Match Rating</span>
                    <div className="text-4xl font-extrabold text-primary font-mono mt-1">{atsResult.score}%</div>
                  </div>

                  {/* Skill Gap Warnings */}
                  <div className="p-4 bg-destructive/5 rounded-2xl border border-destructive/10">
                    <span className="text-[10px] font-bold text-destructive flex items-center gap-1 uppercase mb-2">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Identified Skill Gaps</span>
                    </span>
                    <ul className="space-y-1">
                      {atsResult.missingSkills.map((s: string) => (
                        <li key={s} className="text-xs text-muted-foreground flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Improvements List */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1 uppercase">
                      <Award className="w-4 h-4 text-accent" />
                      <span>Actionable Improvements</span>
                    </span>
                    <ul className="space-y-2">
                      {atsResult.improvements.map((imp: string, idx: number) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                  <Upload className="w-12 h-12 text-primary opacity-20" />
                  <h4 className="text-sm font-bold">No Audit Data</h4>
                  <p className="text-[10px] max-w-[200px]">
                    Paste your resume text details in the left panel and click 'Scan Resume' to calculate ATS parameters.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* INTERVIEW SIMULATOR VIEW */}
      {activeSubTab === "interview" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4">Simulator Configurations</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground font-mono uppercase">Target Role</label>
                <input 
                  type="text" 
                  value={interviewRole}
                  onChange={(e) => setInterviewRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-semibold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground font-mono uppercase">Interview Scope</label>
                <select 
                  value={interviewType}
                  onChange={(e) => setInterviewType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-semibold"
                >
                  <option value="BEHAVIORAL">Behavioral (STAR format)</option>
                  <option value="TECHNICAL">Technical Architecture</option>
                  <option value="HR">Mock HR/Negotiations</option>
                </select>
              </div>

              <button 
                onClick={handleStartInterview}
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-primary/20 hover:scale-102 active:scale-98 transition-transform"
              >
                <Play className="w-4 h-4" />
                <span>Start Practice Session</span>
              </button>
            </div>
          </div>

          {/* Sandbox workspace */}
          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border flex flex-col justify-between min-h-[400px]">
            {interviewActive ? (
              <div className="flex-grow flex flex-col justify-between space-y-6">
                
                {/* Chat feed */}
                <div className="flex-grow overflow-y-auto space-y-4 max-h-[300px] pr-1">
                  {interviewLog.map((log, idx) => (
                    <div key={idx} className="space-y-2.5">
                      <div className="p-3 bg-muted rounded-xl text-xs max-w-[85%] self-start rounded-tl-none border border-border">
                        <span className="text-[9px] font-bold text-primary font-mono block">Nova Question</span>
                        <p>{log.q}</p>
                      </div>
                      <div className="p-3 bg-primary/10 rounded-xl text-xs max-w-[85%] ml-auto rounded-tr-none border border-primary/20">
                        <span className="text-[9px] font-bold text-accent font-mono block">Your Answer</span>
                        <p>{log.a}</p>
                      </div>
                      {log.feedback && (
                        <div className="p-3 bg-secondary/30 rounded-xl text-xs border border-primary/10">
                          <span className="text-[9px] font-bold text-muted-foreground uppercase font-mono block">AI Performance Score: {log.score}%</span>
                          <p className="text-muted-foreground italic mt-1">{log.feedback}</p>
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {interviewLoading && (
                    <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                      <span>Nova is reviewing answer...</span>
                    </div>
                  )}

                  {!interviewCompleted && !interviewLoading && (
                    <div className="p-3 bg-muted rounded-xl text-xs max-w-[85%] border border-border">
                      <span className="text-[9px] font-bold text-primary font-mono block">Nova Question</span>
                      <p>{currentQuestion}</p>
                    </div>
                  )}
                </div>

                {/* Question Input Form */}
                {interviewCompleted ? (
                  <div className="p-6 bg-accent/10 border border-accent/20 rounded-2xl text-center space-y-3">
                    <CheckCircle2 className="w-8 h-8 text-accent mx-auto" />
                    <h4 className="text-sm font-bold">Interview Sandbox Completed</h4>
                    <p className="text-xs text-muted-foreground">
                      Excellent work! Check your feedback logs above. You have earned +75 XP.
                    </p>
                    <button 
                      onClick={() => setInterviewActive(false)}
                      className="px-5 py-2 rounded-xl bg-secondary text-secondary-foreground text-xs font-semibold border border-primary/20 hover:scale-102 transition-transform"
                    >
                      Reset Simulator
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmitAnswer} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Type your structured practice answer here..."
                      value={answerInput}
                      onChange={(e) => setAnswerInput(e.target.value)}
                      className="flex-grow px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary text-xs font-medium"
                    />
                    <button 
                      type="submit"
                      disabled={interviewLoading}
                      className="px-4 py-3 rounded-xl bg-primary text-white text-xs font-semibold hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
                    >
                      Submit Answer
                    </button>
                  </form>
                )}

              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 text-muted-foreground">
                <MessageSquare className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Start Interview Practice</h4>
                <p className="text-xs max-w-xs">
                  Configure role parameters on the left and click 'Start Practice Session' to begin.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SALARY PREDICTOR VIEW */}
      {activeSubTab === "salary" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4">Earning Parameters</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Years of Experience</label>
                <input 
                  type="number" 
                  value={expYears}
                  onChange={(e) => setExpYears(parseInt(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-semibold"
                />
              </div>

              {/* Skills selection checklists */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Selected Skills Gained</label>
                <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                  {["React", "Node.js", "Python", "Docker", "Kubernetes", "AWS Cloud"].map(s => {
                    const selected = skillsSelected.includes(s);
                    return (
                      <label key={s} className="flex items-center space-x-2 text-xs font-semibold text-muted-foreground cursor-pointer">
                        <input 
                          type="checkbox" 
                          checked={selected}
                          onChange={() => {
                            if (selected) {
                              setSkillsSelected(prev => prev.filter(item => item !== s));
                            } else {
                              setSkillsSelected(prev => [...prev, s]);
                            }
                          }}
                          className="rounded border-border text-primary focus:ring-primary w-4 h-4"
                        />
                        <span>{s}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <button 
                onClick={handleSalaryPredict}
                disabled={predictingSalary}
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-primary/20 hover:scale-102 active:scale-98 transition-transform disabled:opacity-50"
              >
                {predictingSalary ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Forecast Salary Range</span>}
              </button>
            </div>
          </div>

          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
            {salaryResult ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono uppercase">Earning Analytics</span>
                  <h3 className="font-bold text-foreground text-sm mt-1">Projected Annual Salary Forecast</h3>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                    <span className="text-[10px] text-muted-foreground uppercase">Low Range</span>
                    <div className="text-xl font-bold font-mono text-muted-foreground mt-2">
                      ${Math.floor(salaryResult.low).toLocaleString()}
                    </div>
                  </div>
                  <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 text-center">
                    <span className="text-[10px] text-primary uppercase font-bold">Median projected</span>
                    <div className="text-2xl font-extrabold font-mono text-primary mt-2">
                      ${Math.floor(salaryResult.median).toLocaleString()}
                    </div>
                  </div>
                  <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold">High Range</span>
                    <div className="text-xl font-bold font-mono text-accent mt-2">
                      ${Math.floor(salaryResult.high).toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-muted rounded-2xl border border-border flex items-start space-x-2">
                  <Coins className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    <span className="font-bold text-foreground block mb-1">AI Market Insight</span>
                    {salaryResult.careerForecast}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 text-muted-foreground">
                <Coins className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Forecast Earning Targets</h4>
                <p className="text-xs max-w-xs">
                  Fill in your experience levels on the left panel to trigger the AI forecaster.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
