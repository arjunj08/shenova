"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Compass, 
  Sparkles, 
  HelpCircle, 
  Loader2, 
  CheckCircle2, 
  Search, 
  Calendar,
  AlertTriangle,
  Award
} from "lucide-react";

interface Opportunity {
  id: number;
  title: string;
  type: string;
  provider: string;
  acceptanceProb: number;
  difficulty: string;
  deadline: string;
}

export default function OpportunityModule() {
  const { demoMode, token, addXP } = useApp();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [loadingList, setLoadingList] = useState(false);
  
  // Predictor state
  const [predicting, setPredicting] = useState(false);
  const [predictionResult, setPredictionResult] = useState<any>(null);

  // Search filter
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    fetchOpportunities();
  }, [demoMode]);

  const fetchOpportunities = async () => {
    setLoadingList(true);
    try {
      if (demoMode) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        setOpportunities([
          { id: 1, title: "Tech Women Scholarship 2026", type: "SCHOLARSHIP", provider: "Google Women Techmakers", acceptanceProb: 85, difficulty: "Medium", deadline: "2026-09-30" },
          { id: 2, title: "AI Research Fellowship", type: "FELLOWSHIP", provider: "Meta AI Lab", acceptanceProb: 62, difficulty: "Hard", deadline: "2026-10-15" },
          { id: 3, title: "SheStarts Incubator Grant", type: "GRANT", provider: "Global Women Founders Fund", acceptanceProb: 74, difficulty: "Medium", deadline: "2026-11-01" },
          { id: 4, title: "NextGen BioTech Fellowship", type: "FELLOWSHIP", provider: "EBI Europe", acceptanceProb: 55, difficulty: "Hard", deadline: "2026-09-12" },
          { id: 5, title: "UN Women Leadership Grant", type: "GRANT", provider: "United Nations", acceptanceProb: 80, difficulty: "Easy", deadline: "2026-12-05" }
        ]);
      } else {
        const response = await fetch("http://localhost:8081/api/opportunities", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const data = await response.json();
        if (response.ok) {
          setOpportunities(data);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingList(false);
    }
  };

  const handlePredict = async (opp: Opportunity) => {
    setSelectedOpp(opp);
    setPredicting(true);
    setPredictionResult(null);

    try {
      if (demoMode) {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        
        // Mock prediction response
        const mockResult = {
          title: opp.title,
          acceptanceProbability: opp.acceptanceProb,
          competitionLevel: opp.difficulty === "Hard" ? "High Competition" : "Moderate Competition",
          preparationWeeksNeeded: opp.difficulty === "Hard" ? 6 : 3,
          missingSkills: opp.difficulty === "Hard" 
            ? ["Scientific Research Writing", "Advanced ML Deployment Models"] 
            : ["Advanced System Architectures"],
          actionPlan: [
            "Week 1: Draft initial proposal details matching key guidelines.",
            "Week 2: Review missing skill modules on learning tracks.",
            "Week 3: Secure two formal academic/professional reference emails.",
            "Week 4: Final audit of CV & documents and upload target request."
          ]
        };
        setPredictionResult(mockResult);
        addXP(30);
      } else {
        const response = await fetch("http://localhost:8081/api/opportunities/predict", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ title: opp.title })
        });
        const data = await response.json();
        if (response.ok) {
          setPredictionResult(data);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setPredicting(false);
    }
  };

  const filtered = opportunities.filter(opp => {
    const matchesSearch = opp.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          opp.provider.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "all" || opp.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Opportunity Engine</h2>
          <p className="text-xs text-muted-foreground mt-1">
            Predict acceptance probabilities and receive custom, structured timelines for top scholarships & grants.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left Side: Search & Opportunities list */}
        <div className="md:col-span-2 space-y-4">
          
          {/* Filters Bar */}
          <div className="glass p-4 rounded-2xl border border-border flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-grow w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search scholarships, grants, providers..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold"
              />
            </div>
            
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 rounded-xl border border-border bg-background text-xs font-bold focus:outline-none"
            >
              <option value="all">All Types</option>
              <option value="scholarship">Scholarship</option>
              <option value="grant">Venture Grant</option>
              <option value="fellowship">Fellowship</option>
            </select>
          </div>

          {/* List display */}
          <div className="space-y-3">
            {loadingList ? (
              <div className="p-20 text-center flex flex-col items-center justify-center space-y-2">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <span className="text-xs text-muted-foreground">Searching opportunities...</span>
              </div>
            ) : filtered.length === 0 ? (
              <div className="glass p-12 rounded-3xl text-center text-xs text-muted-foreground border border-border">
                No matching opportunities found.
              </div>
            ) : (
              filtered.map(opp => (
                <div 
                  key={opp.id} 
                  className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 ${selectedOpp?.id === opp.id ? "bg-primary/5 border-primary" : "glass hover:border-primary/40"}`}
                >
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 rounded bg-secondary text-secondary-foreground text-[9px] font-bold font-mono">
                        {opp.type}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-medium flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Deadline: {opp.deadline}
                      </span>
                    </div>
                    <h4 className="font-bold text-foreground text-sm mt-1.5">{opp.title}</h4>
                    <span className="text-[10px] text-muted-foreground mt-0.5 block">{opp.provider}</span>
                  </div>

                  <button 
                    onClick={() => handlePredict(opp)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-semibold shadow-md shadow-primary/20 hover:scale-102 transition-transform flex items-center justify-center space-x-1"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Run AI Predictor</span>
                  </button>
                </div>
              ))
            )}
          </div>

        </div>

        {/* Right Side: Prediction results panel */}
        <div className="space-y-4">
          <div className="glass p-6 rounded-3xl border border-border h-full flex flex-col justify-between min-h-[400px]">
            
            {predicting ? (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16">
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <h4 className="text-sm font-bold">Predicting Success Score</h4>
                <p className="text-[10px] text-muted-foreground max-w-[200px]">
                  Nova AI is comparing your Onboarding DNA against past application approval datasets...
                </p>
              </div>
            ) : predictionResult ? (
              <div className="space-y-6 flex-grow">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono uppercase">AI Forecast Output</span>
                  <h3 className="font-bold text-foreground text-base mt-1">{predictionResult.title}</h3>
                </div>

                {/* Score gauge representation */}
                <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase">Acceptance Probability</span>
                  <div className="text-4xl font-extrabold text-primary font-mono mt-1">
                    {predictionResult.acceptanceProbability}%
                  </div>
                  <span className="text-[9px] text-muted-foreground block mt-1">
                    {predictionResult.competitionLevel} • Requires {predictionResult.preparationWeeksNeeded} weeks prep
                  </span>
                </div>

                {/* Missing Skills Warning */}
                {predictionResult.missingSkills?.length > 0 && (
                  <div className="p-4 bg-destructive/5 rounded-2xl border border-destructive/10">
                    <span className="text-[10px] font-bold text-destructive flex items-center gap-1 uppercase mb-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Identified Skill Gaps</span>
                    </span>
                    <ul className="space-y-1">
                      {predictionResult.missingSkills.map((s: string) => (
                        <li key={s} className="text-xs text-muted-foreground flex items-center space-x-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-destructive" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Action timeline */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-muted-foreground flex items-center gap-1 uppercase">
                    <Award className="w-4 h-4 text-accent" />
                    <span>Personal Action Plan</span>
                  </span>
                  <div className="space-y-2">
                    {predictionResult.actionPlan.map((step: string, idx: number) => (
                      <div key={idx} className="text-[11px] text-muted-foreground flex items-start space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                <Compass className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Select Opportunity</h4>
                <p className="text-[10px] max-w-[200px]">
                  Choose any opportunity from the left panel and click 'Run AI Predictor' to analyze success metrics.
                </p>
              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
