"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Mic, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  Award, 
  MessageSquare,
  Volume2
} from "lucide-react";

export default function LeadershipModule() {
  const { demoMode, token, addXP } = useApp();

  const [activeTab, setActiveTab] = useState("speaking");

  // Speaking Coach States
  const [speechText, setSpeechText] = useState("Hello everyone. Today, um, I want to talk about, like, scaling bio-materials packaging, which is basically, uh, very important.");
  const [coaching, setCoaching] = useState(false);
  const [coachingResult, setCoachingResult] = useState<any>(null);

  // Speech Generator States
  const [prompt, setPrompt] = useState("Keynote presentation for women-led startup fundraising pitch.");
  const [generating, setGenerating] = useState(false);
  const [generatedSpeech, setGeneratedSpeech] = useState<string>("");

  const handleCoachSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!speechText.trim()) return;

    setCoaching(true);
    setCoachingResult(null);

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock public speaking review
        const mockRes = {
          confidenceScore: 78,
          clarityScore: 82,
          fillerWordsCount: { "um": 1, "like": 1, "basically": 1, "uh": 1 },
          suggestions: [
            "Structure sentences with definitive statements. Avoid questioning tones at the end.",
            "Maintain a pacing rate between 130 to 150 words per minute.",
            "Try to pause instead of using filler words ('like', 'um')."
          ]
        };
        setCoachingResult(mockRes);
        addXP(40);
      } else {
        const response = await fetch("http://localhost:8000/api/ai/leadership/speaking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ speechText })
        });
        const data = await response.json();
        if (response.ok) {
          setCoachingResult(data);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setCoaching(false);
    }
  };

  const handleGenerateSpeech = () => {
    setGenerating(true);
    setGeneratedSpeech("");

    setTimeout(() => {
      setGeneratedSpeech(
        "\"Respected board members and delegates. Today, we stand at the precipice of a sustainable materials revolution. Our technology is not merely a tool; it represents a commitment to zero-waste product delivery frameworks. With a TAM of $25B, we invite you to join us in scaling this ecosystem globally...\""
      );
      setGenerating(false);
      addXP(30);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Leadership Lab</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Polish public speaking scripts, evaluate vocal pacing filler words, and generate custom keynote speeches.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab("speaking")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "speaking" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Public Speaking Coach
        </button>
        <button 
          onClick={() => setActiveTab("generator")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "generator" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Speech Generator
        </button>
      </div>

      {/* Tab views */}
      
      {/* Speaking Coach */}
      {activeTab === "speaking" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Mic className="w-5 h-5 text-primary" />
              <span>Speech Coach Inputs</span>
            </h3>

            <form onSubmit={handleCoachSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Speech Script / Transcript</label>
                <textarea 
                  rows={6}
                  value={speechText}
                  onChange={(e) => setSpeechText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                disabled={coaching}
                className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-primary/20 hover:scale-102 transition-transform disabled:opacity-50"
              >
                {coaching ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Analyze Speech script</span>}
              </button>
            </form>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
              {coaching ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-20">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <span className="text-xs text-muted-foreground">Evaluating speech metrics, filler words...</span>
                </div>
              ) : coachingResult ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-[9px] font-bold text-primary font-mono uppercase">Audit Feedback</span>
                    <h3 className="font-bold text-foreground text-sm mt-1">Public Speaking Coach Ratings</h3>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-3 text-center">
                    <div className="p-3 bg-secondary/30 rounded-xl border border-primary/10">
                      <span className="text-[9px] text-muted-foreground uppercase font-bold">Confidence Index</span>
                      <span className="text-xl font-extrabold text-primary font-mono block mt-1">{coachingResult.confidenceScore}%</span>
                    </div>
                    <div className="p-3 bg-secondary/30 rounded-xl border border-primary/10">
                      <span className="text-[9px] text-muted-foreground uppercase font-bold">Clarity Rating</span>
                      <span className="text-xl font-extrabold text-accent font-mono block mt-1">{coachingResult.clarityScore}%</span>
                    </div>
                  </div>

                  {/* Filler words counts */}
                  <div className="p-4 bg-muted rounded-2xl border border-border">
                    <span className="text-[10px] font-bold text-accent uppercase font-mono block mb-2">Filler Words Counted</span>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {Object.entries(coachingResult.fillerWordsCount).map(([word, val]: [string, any]) => (
                        <span key={word} className="px-2 py-1 rounded bg-background border border-border font-semibold font-mono">
                          "{word}": {val}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Suggestions */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase font-mono block">Actionable suggestions</span>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {coachingResult.suggestions.map((s: string, idx: number) => (
                        <li key={idx} className="flex items-start space-x-1.5">
                          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                  <Volume2 className="w-12 h-12 text-primary opacity-20" />
                  <h4 className="text-sm font-bold">Speech Audit Standby</h4>
                  <p className="text-xs max-w-xs">
                    Input your target speech script on the left panel to analyze vocal pacing metrics.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Speech Generator */}
      {activeTab === "generator" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4">Speech Generator</h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Prompt Description</label>
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                onClick={handleGenerateSpeech}
                disabled={generating}
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-primary/20 hover:scale-102 transition-transform disabled:opacity-50"
              >
                {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Generate Speech</span>}
              </button>
            </div>
          </div>

          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
            {generatedSpeech ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono uppercase">Speech Outline Output</span>
                  <h3 className="font-bold text-foreground text-sm mt-1">Generated Keynote Template</h3>
                </div>

                <div className="p-5 rounded-2xl bg-secondary/20 border border-primary/10 italic text-xs text-muted-foreground leading-relaxed">
                  {generatedSpeech}
                </div>
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                <Sparkles className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Generate Custom Speech Outline</h4>
                <p className="text-xs max-w-xs">
                  Fill in your target presentation topic on the left form to trigger AI content creations.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
