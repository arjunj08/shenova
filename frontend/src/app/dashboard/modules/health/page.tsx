"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Heart, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  AlertTriangle,
  Smile,
  Activity,
  Award
} from "lucide-react";

export default function HealthModule() {
  const { demoMode, token, addXP } = useApp();

  const [journalInput, setJournalInput] = useState("I am feeling really tired and stressed out about our upcoming launch deadlines. Sleep has been poor.");
  const [checking, setChecking] = useState(false);
  const [healthData, setHealthData] = useState<any>(null);

  const handleJournalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalInput.trim()) return;

    setChecking(true);
    setHealthData(null);

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        let score = 20;
        const textLower = journalInput.toLowerCase();
        const keywords = ["tired", "stressed", "stress", "anxious", "exhausted", "deadline", "sleep", "poor"];
        
        keywords.forEach(w => {
          if (textLower.includes(w)) score += 10;
        });

        score = Math.min(100, score);
        const burnoutRisk = score > 60 ? "High Risk" : (score > 30 ? "Medium Risk" : "Low Risk");

        setHealthData({
          stressLevel: score,
          workLifeBalance: Math.max(20, 100 - score),
          burnoutRisk,
          meditationRecommendations: ["10-Min Calming Focus Breathing", "Body Scan Sleep Induction"],
          habitTips: [
            "Take short walks outdoors or simple breathing cycles to restore oxygen levels.",
            "Utilize the SHENova community workspace to delegate or discuss project bottlenecks."
          ]
        });

        addXP(40);
      } else {
        const response = await fetch("http://localhost:8000/api/ai/health/check", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ journalText: journalInput })
        });
        const data = await response.json();
        if (response.ok) {
          setHealthData(data);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Health & Wellness</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Log daily journal entries to analyze stress indexes, assess burnout vulnerabilities, and discover wellness actions.
        </p>
      </div>

      {/* Critical Medical Disclaimer Alert */}
      <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-start space-x-3">
        <AlertTriangle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
        <div className="text-[11px] text-muted-foreground leading-relaxed">
          <span className="font-bold text-foreground block mb-0.5">Medical Disclaimer Notice</span>
          SHENova ONE provides wellness suggestions powered by AI models. This system is NOT a substitute for professional 
          medical diagnostic assessment, therapy, clinical advice, or prescriptions. Always consult a healthcare provider for medical requirements.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left: Journal text input */}
        <div className="md:col-span-2 glass p-6 rounded-3xl border border-border">
          <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
            <Heart className="w-5 h-5 text-primary" />
            <span>Mood & Stress Journal</span>
          </h3>

          <form onSubmit={handleJournalSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground">How are you feeling today?</label>
              <textarea 
                rows={6}
                value={journalInput}
                onChange={(e) => setJournalInput(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                placeholder="Log thoughts, stress signals, achievements..."
              />
            </div>

            <button 
              type="submit" 
              disabled={checking}
              className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-primary/20 hover:scale-102 transition-transform disabled:opacity-50"
            >
              {checking ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Scan Journal Logs</span>}
            </button>
          </form>
        </div>

        {/* Right: Results view */}
        <div className="space-y-4">
          <div className="glass p-6 rounded-3xl border border-border h-full flex flex-col justify-between min-h-[300px]">
            {checking ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-20">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <span className="text-xs text-muted-foreground">Analyzing journal sentiments...</span>
              </div>
            ) : healthData ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono uppercase">Sentiment Analytics</span>
                  <h3 className="font-bold text-foreground text-sm mt-1">Stress & Burnout Output</h3>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-3 text-center">
                  <div className="p-3 bg-secondary/30 rounded-xl border border-primary/10">
                    <span className="text-[9px] text-muted-foreground uppercase font-bold">Stress score</span>
                    <span className="text-xl font-extrabold text-primary font-mono block mt-1">{healthData.stressLevel}%</span>
                  </div>
                  <div className="p-3 bg-secondary/30 rounded-xl border border-primary/10">
                    <span className="text-[9px] text-muted-foreground uppercase font-bold">Work Life Bal</span>
                    <span className="text-xl font-extrabold text-accent font-mono block mt-1">{healthData.workLifeBalance}%</span>
                  </div>
                </div>

                <div className={`p-4 rounded-xl border text-center font-bold text-xs uppercase ${healthData.burnoutRisk.includes("High") ? "bg-red-500/10 border-red-500/20 text-red-500" : "bg-accent/10 border-accent/20 text-accent"}`}>
                  Burnout Risk: {healthData.burnoutRisk}
                </div>

                {/* Recommendations */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase font-mono block">AI Guided Wellness Tips</span>
                  <ul className="space-y-1 text-xs text-muted-foreground">
                    {healthData.habitTips.map((tip: string, idx: number) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                <Smile className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Wellness Diagnostics</h4>
                <p className="text-xs max-w-xs">
                  Fill in your feelings log on the left panel and click 'Scan Journal Logs' to map stress ratings.
                </p>
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
