"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  BookOpen, 
  Sparkles, 
  Play, 
  CheckCircle2, 
  Loader2, 
  Code, 
  Bookmark, 
  Terminal,
  Award,
  AlertCircle
} from "lucide-react";

export default function LearningModule() {
  const { demoMode, token, addXP } = useApp();

  const [activeTab, setActiveTab] = useState("course");

  // Course Builder State
  const [courseTopic, setCourseTopic] = useState("TypeScript App Architecture");
  const [courseDifficulty, setCourseDifficulty] = useState("Intermediate");
  const [generatingCourse, setGeneratingCourse] = useState(false);
  const [courseResult, setCourseResult] = useState<any>(null);

  // Coding Sandbox State
  const [selectedChallenge, setSelectedChallenge] = useState<any>({
    id: 1,
    title: "Reverse a String",
    description: "Write a JavaScript function `reverseString(str)` that returns the reversed input string. Example: `reverseString('hello')` should return `'olleh'`.",
    starterCode: "function reverseString(str) {\n  // Write your code here\n  return str;\n}",
    testCases: [
      { input: "hello", expected: "olleh" },
      { input: "SHENova", expected: "avoNEHS" }
    ]
  });
  const [codeAnswer, setCodeAnswer] = useState(selectedChallenge.starterCode);
  const [sandboxEvaluating, setSandboxEvaluating] = useState(false);
  const [sandboxResult, setSandboxResult] = useState<{ success: boolean; output: string } | null>(null);

  // Handle course generation
  const handleGenerateCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTopic.trim()) return;
    setGeneratingCourse(true);
    setCourseResult(null);

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        const mockSyllabus = {
          topic: courseTopic,
          difficulty: courseDifficulty,
          estimatedDays: 7,
          totalModules: 3,
          syllabus: [
            { id: 1, title: `Module 1: Foundations of ${courseTopic}`, duration: "2 hours", concepts: ["Syntax & types setup", "Compiler options configurations"], project: "Create an initial workspace config package." },
            { id: 2, title: `Module 2: Advanced Design Patterns`, duration: "3.5 hours", concepts: ["Generics patterns", "Decorator architectures", "Asynchronous data streams"], project: "Build a generic database connector component." },
            { id: 3, title: `Module 3: Testing & Deployment`, duration: "2 hours", concepts: ["Jest mock tests validation", "CI pipeline configurations"], project: "Deploy package to staging registry." }
          ]
        };
        setCourseResult(mockSyllabus);
        addXP(40);
      } else {
        const response = await fetch("http://localhost:8081/api/opportunities/onboarding", { // Use general onboarding logic or fallback
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ topic: courseTopic, difficulty: courseDifficulty })
        });
        const data = await response.json();
        // Since custom course generator endpoint is mocked, we load standard syllabus fallback
        setCourseResult(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingCourse(false);
    }
  };

  // Evaluate Sandbox Code locally
  const handleRunCode = () => {
    setSandboxEvaluating(true);
    setSandboxResult(null);

    setTimeout(() => {
      try {
        // Create sandbox evaluator using Function constructor
        // Safe enough for basic console validations locally
        const evaluator = new Function(`${codeAnswer}; return reverseString;`)();
        
        let allPass = true;
        let logs: string[] = [];

        selectedChallenge.testCases.forEach((tc: any) => {
          const res = evaluator(tc.input);
          if (res === tc.expected) {
            logs.push(`Test case input "${tc.input}" matched expected result "${tc.expected}".`);
          } else {
            allPass = false;
            logs.push(`Test case input "${tc.input}" failed. Returned: "${res}" | Expected: "${tc.expected}"`);
          }
        });

        setSandboxResult({
          success: allPass,
          output: logs.join("\n")
        });

        if (allPass) {
          addXP(50);
        }
      } catch (err: any) {
        setSandboxResult({
          success: false,
          output: `Syntax/Runtime Error: ${err.message}`
        });
      } finally {
        setSandboxEvaluating(false);
      }
    }, 1000);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Learning Hub</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Instruct Nova to construct custom syllabus courses, solve active coding sandboxes, and map certification options.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab("course")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "course" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          AI Course Builder
        </button>
        <button 
          onClick={() => setActiveTab("sandbox")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "sandbox" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Coding Sandbox
        </button>
      </div>

      {/* Course Builder View */}
      {activeTab === "course" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <BookOpen className="w-5 h-5 text-primary" />
              <span>Syllabus Config</span>
            </h3>

            <form onSubmit={handleGenerateCourse} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">What topic do you want to learn?</label>
                <input 
                  type="text" 
                  value={courseTopic}
                  onChange={(e) => setCourseTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Difficulty Level</label>
                <select 
                  value={courseDifficulty}
                  onChange={(e) => setCourseDifficulty(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                >
                  <option value="Beginner">Beginner Overview</option>
                  <option value="Intermediate">Intermediate Practitioner</option>
                  <option value="Advanced">Advanced Architect</option>
                </select>
              </div>

              <button 
                type="submit" 
                disabled={generatingCourse}
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-semibold shadow-md shadow-primary/20 hover:scale-102 transition-transform flex items-center justify-center space-x-1.5 disabled:opacity-50"
              >
                {generatingCourse ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Build Course Structure</span>}
              </button>
            </form>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
              {generatingCourse ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-20">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <span className="text-xs text-muted-foreground">Structuring syllabus roadmap milestones...</span>
                </div>
              ) : courseResult ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-[9px] font-bold text-primary font-mono uppercase">Course Blueprint</span>
                    <h3 className="font-bold text-foreground text-sm mt-1">{courseResult.topic} ({courseResult.difficulty})</h3>
                    <span className="text-[10px] text-muted-foreground block mt-1">Estimated duration: {courseResult.estimatedDays} days</span>
                  </div>

                  <div className="space-y-4">
                    {courseResult.syllabus.map((mod: any) => (
                      <div key={mod.id} className="p-4 bg-secondary/20 border border-primary/10 rounded-2xl">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-bold text-primary">{mod.title}</span>
                          <span className="text-[9px] text-muted-foreground font-mono">{mod.duration}</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed mb-3">
                          Concepts covered: {mod.concepts.join(", ")}
                        </p>
                        <div className="p-3 bg-background/50 rounded-xl border border-border flex items-center space-x-2">
                          <Bookmark className="w-4 h-4 text-accent" />
                          <span className="text-[10px] font-bold text-foreground">Project: {mod.project}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                  <BookOpen className="w-12 h-12 text-primary opacity-20" />
                  <h4 className="text-sm font-bold">No Syllabus Active</h4>
                  <p className="text-xs max-w-xs">
                    Choose a learning target topic on the left parameters and click 'Build Course Structure' to design path details.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sandbox Coding View */}
      {activeTab === "sandbox" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Challenge parameters */}
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1">
              <Terminal className="w-5 h-5 text-accent" />
              <span>Target Challenge</span>
            </h3>

            <div className="space-y-4">
              <div className="p-4 bg-accent/5 border border-accent/15 rounded-2xl">
                <span className="text-[10px] font-bold text-accent font-mono block mb-1">Challenge 1</span>
                <h4 className="font-bold text-foreground text-sm mb-2">{selectedChallenge.title}</h4>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {selectedChallenge.description}
                </p>
              </div>

              <div className="p-4 bg-muted rounded-2xl border border-border">
                <span className="text-[10px] font-bold text-muted-foreground uppercase font-mono block mb-2">Target Test Cases</span>
                <div className="space-y-1.5 font-mono text-[10px] text-muted-foreground">
                  {selectedChallenge.testCases.map((tc: any, idx: number) => (
                    <div key={idx} className="flex justify-between">
                      <span>input: "{tc.input}"</span>
                      <span>expected: "{tc.expected}"</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Code Editor */}
          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border flex flex-col justify-between min-h-[400px]">
            <div className="space-y-4 flex-grow">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-muted-foreground font-mono">JavaScript Editor</span>
                <button 
                  onClick={() => setCodeAnswer(selectedChallenge.starterCode)}
                  className="text-[10px] text-primary hover:text-accent font-bold"
                >
                  Reset Template Code
                </button>
              </div>

              <textarea 
                rows={10}
                value={codeAnswer}
                onChange={(e) => setCodeAnswer(e.target.value)}
                className="w-full p-4 rounded-2xl bg-black text-green-400 font-mono text-xs focus:outline-none focus:ring-1 focus:ring-accent border border-border"
              />

              {sandboxResult && (
                <div className={`p-4 rounded-2xl border ${sandboxResult.success ? "bg-accent/10 border-accent/20 text-accent" : "bg-destructive/10 border-destructive/20 text-destructive"}`}>
                  <div className="flex items-center space-x-1.5 mb-1">
                    {sandboxResult.success ? <Award className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                    <span className="text-xs font-bold uppercase">{sandboxResult.success ? "All Test Cases Passed! (+50 XP)" : "Test Evaluation Failed"}</span>
                  </div>
                  <pre className="font-mono text-[10px] leading-relaxed whitespace-pre-line mt-2">{sandboxResult.output}</pre>
                </div>
              )}
            </div>

            <button 
              onClick={handleRunCode}
              disabled={sandboxEvaluating}
              className="px-6 py-3 rounded-xl bg-accent text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-accent/20 hover:scale-102 transition-transform disabled:opacity-50 mt-4"
            >
              {sandboxEvaluating ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Evaluate Code Sandbox</span>}
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
