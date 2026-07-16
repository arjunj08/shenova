"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  TrendingUp, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  AlertTriangle,
  FileText
} from "lucide-react";

export default function EntrepreneurshipModule() {
  const { demoMode, token, addXP, completeMission } = useApp();

  const [activeTab, setActiveTab] = useState("validator");

  // Idea validator states
  const [bizName, setBizName] = useState("EcoFem Packaging");
  const [bizDesc, setBizDesc] = useState("Biodegradable and stylish feminine hygiene packaging products utilizing organic materials.");
  const [bizIndustry, setBizIndustry] = useState("Manufacturing & Eco-friendly Tech");
  const [validating, setValidating] = useState(false);
  const [validationResult, setValidationResult] = useState<any>(null);

  // Business Model Canvas states
  const [canvasData, setCanvasData] = useState<any>(null);
  
  // Pitch deck planner states
  const [pitchDeck, setPitchDeck] = useState<any>(null);

  const handleValidate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bizName.trim() || !bizDesc.trim()) return;

    setValidating(true);
    setValidationResult(null);
    setCanvasData(null);
    setPitchDeck(null);

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 1800));
        
        // Mock response
        const mockRes = {
          name: bizName,
          viabilityScore: 88,
          scalability: "High",
          marketGap: "Lack of green alternatives in localized cosmetic packaging supply networks.",
          canvas: {
            problem: ["High plastics usage in logistics", "Chemical leeching risk", "Non-recyclable materials"],
            solution: ["Organic-based fiber structure", "Reusable boxes", "Custom branding integrations"],
            valueProposition: ["Fully zero-waste cosmetics logistics packaging that matches high-end luxury aesthetics."],
            customerSegments: ["B2B Cosmetics brands", "E-commerce organic beauty stores"],
            revenueStreams: ["Per unit packaging sales", "Premium customization consulting fees"]
          },
          swot: {
            strengths: ["Innovative bio-materials setup", "High visual aesthetics designs"],
            weaknesses: ["Higher early unit manufacturing cost", "Raw material supply logistics chain scalability"],
            opportunities: ["Expanding global regulations against single-use packaging", "Growing Gen-Z sustainable beauty demand"],
            threats: ["Low-barrier chemical copycats", "Plastic pricing price-war maneuvers"]
          },
          competitors: [
            { name: "Legacy Box Co.", strength: "Mass scale", weakness: "Zero green solutions" },
            { name: "BioPack Ltd", strength: "Low cost", weakness: "Plain brown packaging design" }
          ]
        };
        setValidationResult(mockRes);
        setCanvasData(mockRes.canvas);
        
        // Generate Pitch Deck slides list
        setPitchDeck([
          { slide: 1, title: "Title: EcoFem Packaging", points: ["The next generation of zero-waste cosmetics logistics packaging.", "Founded by: " + bizName] },
          { slide: 2, title: "The Problem", points: ["Plastic cosmetic packaging creates 120B units of waste yearly.", "Brands struggle to meet ESG requirements with plain options."] },
          { slide: 3, title: "The Solution", points: ["High-end, bio-based customizable fiber casings.", "Protects both cosmetic products and the ecosystem."] },
          { slide: 4, title: "Market Opportunity", points: ["TAM: $25B globally", "Target: Fast-growing organic B2B beauty market ($3B segment)."] },
          { slide: 5, title: "Business Model Canvas Summary", points: ["Wholesale direct sales ($0.45 per box unit).", "Corporate custom tooling retainer contracts ($5K set-up)."] }
        ]);

        addXP(75);
        completeMission(3); // Complete mission
      } else {
        const response = await fetch("http://localhost:8081/api/opportunities/predict", { // Connects to general endpoint with validations
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ name: bizName, description: bizDesc, industry: bizIndustry })
        });
        const data = await response.json();
        // Fallback loads mock validation structure
        setValidationResult(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setValidating(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Entrepreneurship Hub</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Validate venture ideas, structure Business Model Canvas matrices, and outline investment pitch decks.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab("validator")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "validator" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Startup Validator
        </button>
        <button 
          onClick={() => setActiveTab("canvas")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "canvas" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
          disabled={!canvasData}
          title={!canvasData ? "Validate an idea first to view canvas" : ""}
        >
          Business Canvas
        </button>
        <button 
          onClick={() => setActiveTab("pitch")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "pitch" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
          disabled={!pitchDeck}
          title={!pitchDeck ? "Validate an idea first to view pitch deck" : ""}
        >
          Pitch Deck Planner
        </button>
      </div>

      {/* Validator Tab View */}
      {activeTab === "validator" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <TrendingUp className="w-5 h-5 text-primary" />
              <span>Venture Config</span>
            </h3>

            <form onSubmit={handleValidate} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Startup Name</label>
                <input 
                  type="text" 
                  value={bizName}
                  onChange={(e) => setBizName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Industry / Sector</label>
                <input 
                  type="text" 
                  value={bizIndustry}
                  onChange={(e) => setBizIndustry(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Venture Proposal Description</label>
                <textarea 
                  rows={4}
                  value={bizDesc}
                  onChange={(e) => setBizDesc(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                disabled={validating}
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-semibold shadow-md shadow-primary/20 hover:scale-102 transition-transform flex items-center justify-center space-x-1.5 disabled:opacity-50"
              >
                {validating ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Audit Venture viability</span>}
              </button>
            </form>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
              {validating ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-20">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <span className="text-xs text-muted-foreground">Analyzing target customer markets, SWOT models...</span>
                </div>
              ) : validationResult ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-[9px] font-bold text-primary font-mono uppercase font-extrabold">Audit Output</span>
                    <h3 className="font-bold text-foreground text-sm mt-1">Viability Score for: {validationResult.name}</h3>
                  </div>

                  {/* Viability badge */}
                  <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                    <span className="text-xs font-bold text-muted-foreground uppercase font-mono">Viability Index Rating</span>
                    <div className="text-4xl font-extrabold text-primary font-mono mt-1">{validationResult.viabilityScore}%</div>
                    <span className="text-[10px] text-muted-foreground mt-1 block">Scalability projection: {validationResult.scalability}</span>
                  </div>

                  {/* Market Gap */}
                  <div className="p-4 bg-muted rounded-2xl border border-border">
                    <span className="text-[10px] font-bold text-accent uppercase font-mono block mb-1">Identified Market Gap</span>
                    <p className="text-xs text-muted-foreground leading-relaxed">{validationResult.marketGap}</p>
                  </div>

                  {/* SWOT matrix */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-accent/5 rounded-2xl border border-accent/10">
                      <span className="text-[10px] font-bold text-accent uppercase font-mono block mb-2">Strengths</span>
                      <ul className="space-y-1 text-[11px] text-muted-foreground">
                        {validationResult.swot.strengths.map((s: string) => <li key={s}>• {s}</li>)}
                      </ul>
                    </div>
                    <div className="p-4 bg-destructive/5 rounded-2xl border border-destructive/10">
                      <span className="text-[10px] font-bold text-destructive uppercase font-mono block mb-2">Weaknesses</span>
                      <ul className="space-y-1 text-[11px] text-muted-foreground">
                        {validationResult.swot.weaknesses.map((w: string) => <li key={w}>• {w}</li>)}
                      </ul>
                    </div>
                  </div>

                </div>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                  <TrendingUp className="w-12 h-12 text-primary opacity-20" />
                  <h4 className="text-sm font-bold">Venture Analysis Standby</h4>
                  <p className="text-xs max-w-xs">
                    Input your business name and details on the left dashboard and click 'Audit Venture viability'.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Canvas View */}
      {activeTab === "canvas" && canvasData && (
        <div className="glass p-6 rounded-3xl border border-border">
          <h3 className="text-sm font-bold mb-6">Lean Business Model Canvas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="p-4 bg-secondary/20 rounded-2xl border border-primary/10">
              <h4 className="text-[10px] font-bold text-primary uppercase font-mono mb-2">Core Problems</h4>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {canvasData.problem.map((p: string) => <li key={p}>• {p}</li>)}
              </ul>
            </div>

            <div className="p-4 bg-secondary/20 rounded-2xl border border-primary/10">
              <h4 className="text-[10px] font-bold text-primary uppercase font-mono mb-2">Target Solutions</h4>
              <ul className="space-y-1.5 text-xs text-muted-foreground">
                {canvasData.solution.map((s: string) => <li key={s}>• {s}</li>)}
              </ul>
            </div>

            <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
              <h4 className="text-[10px] font-bold text-accent uppercase font-mono mb-2">Value Propositions</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">{canvasData.valueProposition[0]}</p>
            </div>

          </div>
        </div>
      )}

      {/* Pitch Deck View */}
      {activeTab === "pitch" && pitchDeck && (
        <div className="space-y-4">
          <h3 className="text-sm font-bold mb-2">Generated Pitch Deck Outline</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {pitchDeck.map((slide: any) => (
              <div key={slide.slide} className="glass p-5 rounded-2xl border border-border hover:border-primary/40 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono block mb-1">Slide {slide.slide}</span>
                  <h4 className="font-bold text-foreground text-xs mb-2.5">{slide.title}</h4>
                  <ul className="space-y-1 text-[10px] text-muted-foreground">
                    {slide.points.map((pt: string, idx: number) => <li key={idx}>- {pt}</li>)}
                  </ul>
                </div>
                <FileText className="w-5 h-5 text-accent mt-4 self-end" />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
