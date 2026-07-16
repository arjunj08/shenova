"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Shield, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  EyeOff, 
  Lock,
  Compass
} from "lucide-react";

export default function SafetyModule() {
  const { demoMode, token, addXP } = useApp();

  const [activeTab, setActiveTab] = useState("scan");

  // Scanner State
  const [scanText, setScanText] = useState("We need an urgent security deposit of $150 via bank transfer to confirm your interview process. Telegram group: @fast_jobs_recruitment.");
  const [scanType, setScanType] = useState("job");
  const [scanning, setScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any>(null);

  // Password auditor
  const [passwordInput, setPasswordInput] = useState("");
  const [pwStrength, setPwStrength] = useState<any>(null);

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!scanText.trim()) return;

    setScanning(true);
    setScanResult(null);

    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        let riskScore = 15;
        let indicators = [];
        const lower = scanText.toLowerCase();

        if (lower.includes("deposit") || lower.includes("money") || lower.includes("transfer")) {
          riskScore += 45;
          indicators.push("Asks for advance fee deposit payment or banking transfers.");
        }
        if (lower.includes("telegram") || lower.includes("whatsapp")) {
          riskScore += 30;
          indicators.push("Redirects communications to non-secure chat applications (Telegram/WhatsApp).");
        }
        if (lower.includes("urgent") || lower.includes("immediate")) {
          riskScore += 10;
          indicators.push("Uses high-pressure language (urgency).");
        }

        const score = Math.min(100, riskScore);
        const verdict = score > 60 ? "Dangerous" : (score > 30 ? "Suspicious" : "Safe");

        setScanResult({
          verdict,
          riskScore: score,
          indicators,
          scanType,
          recommendation: verdict === "Dangerous" 
            ? "Do NOT share personal documents, credit card info, or bank details. Report this user profile."
            : "Standard caution applies, do not disclose sensitive login pins."
        });
        addXP(40);
      } else {
        const response = await fetch("http://localhost:8000/api/ai/safety/scan", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ textContent: scanText, scanType })
        });
        const data = await response.json();
        if (response.ok) {
          setScanResult(data);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setScanning(false);
    }
  };

  const handlePasswordCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordInput) return;

    let score = 0;
    let tips: string[] = [];

    if (passwordInput.length >= 8) score += 25;
    else tips.push("Should be at least 8 characters long.");
    
    if (/[A-Z]/.test(passwordInput)) score += 25;
    else tips.push("Add uppercase characters.");
    
    if (/[0-9]/.test(passwordInput)) score += 25;
    else tips.push("Add numbers.");
    
    if (/[^A-Za-z0-9]/.test(passwordInput)) score += 25;
    else tips.push("Add special characters (e.g. @, #, $, %).");

    setPwStrength({
      score,
      verdict: score === 100 ? "Excellent" : (score >= 50 ? "Moderate" : "Weak"),
      tips
    });
    addXP(15);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Digital Safety</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Scan suspicious listings for job scams, check phishing emails, and verify password strength benchmarks.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab("scan")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "scan" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Scam & Phishing Audit
        </button>
        <button 
          onClick={() => setActiveTab("password")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "password" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Password Auditor
        </button>
      </div>

      {/* Tab views */}
      
      {/* Scan view */}
      {activeTab === "scan" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Shield className="w-5 h-5 text-primary" />
              <span>Cyber Scam Scan Panel</span>
            </h3>

            <form onSubmit={handleScanSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground font-mono uppercase">Listing Type</label>
                <select 
                  value={scanType}
                  onChange={(e) => setScanType(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-semibold"
                >
                  <option value="job">Job Offer / Career Posting</option>
                  <option value="scholarship">Scholarship Offer / Grant Invitation</option>
                  <option value="email">Suspicious Email / SMS</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground font-mono uppercase">Suspicious content text</label>
                <textarea 
                  rows={6}
                  value={scanText}
                  onChange={(e) => setScanText(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                disabled={scanning}
                className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold flex items-center justify-center space-x-1.5 shadow-md shadow-primary/20 hover:scale-102 transition-transform disabled:opacity-50"
              >
                {scanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Scan Content</span>}
              </button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="glass p-6 rounded-3xl border border-border h-full flex flex-col justify-between min-h-[300px]">
              {scanning ? (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-20">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                  <span className="text-xs text-muted-foreground">Auditing content NLP safety signals...</span>
                </div>
              ) : scanResult ? (
                <div className="space-y-6">
                  <div>
                    <span className="text-[9px] font-bold text-primary font-mono uppercase font-extrabold">Audit Output</span>
                    <h3 className="font-bold text-foreground text-sm mt-1">Audit Score for: {scanResult.scanType} Scan</h3>
                  </div>

                  {/* Verdict Badge */}
                  <div className={`p-5 rounded-2xl text-center border ${scanResult.verdict === "Dangerous" ? "bg-red-500/10 border-red-500/20 text-red-500" : (scanResult.verdict === "Suspicious" ? "bg-orange-500/10 border-orange-500/20 text-orange-500" : "bg-accent/10 border-accent/20 text-accent")}`}>
                    <span className="text-xs font-bold uppercase font-mono">Scan Verdict</span>
                    <div className="text-3xl font-extrabold font-mono mt-1 flex items-center justify-center space-x-1.5">
                      <ShieldAlert className="w-6 h-6 animate-pulse" />
                      <span>{scanResult.verdict}</span>
                    </div>
                    <span className="text-[10px] mt-1.5 block font-semibold font-mono">Risk Level: {scanResult.riskScore}/100</span>
                  </div>

                  {/* Indicators List */}
                  {scanResult.indicators.length > 0 && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-muted-foreground uppercase font-mono block">Identified Hazard Indicators</span>
                      <ul className="space-y-1 text-xs text-muted-foreground">
                        {scanResult.indicators.map((ind: string) => (
                          <li key={ind} className="flex items-start space-x-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                            <span>{ind}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Recommendation */}
                  <div className="p-4 bg-muted rounded-2xl border border-border">
                    <span className="text-[10px] font-bold text-accent uppercase font-mono block mb-1">Safety Advisory</span>
                    <p className="text-xs text-muted-foreground leading-relaxed font-semibold">{scanResult.recommendation}</p>
                  </div>

                </div>
              ) : (
                <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                  <Shield className="w-12 h-12 text-primary opacity-20" />
                  <h4 className="text-sm font-bold">Safety Analyzer</h4>
                  <p className="text-xs max-w-xs">
                    Input your target suspicious listing parameters on the left and click 'Scan Content'.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Password Auditor view */}
      {activeTab === "password" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Lock className="w-5 h-5 text-accent" />
              <span>Password Checker</span>
            </h3>

            <form onSubmit={handlePasswordCheck} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Input Password</label>
                <input 
                  type="password" 
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                className="px-6 py-3 rounded-xl bg-primary text-white text-xs font-bold hover:scale-102 transition-transform"
              >
                Audit Strength
              </button>
            </form>
          </div>

          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
            {pwStrength ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono uppercase">Audit Feedback</span>
                  <h3 className="font-bold text-foreground text-sm mt-1">Local Password Strength Audit</h3>
                </div>

                {/* Score */}
                <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                  <span className="text-xs font-bold text-muted-foreground uppercase font-mono">Strength Rating</span>
                  <div className="text-3xl font-extrabold text-primary font-mono mt-1">{pwStrength.verdict}</div>
                  <div className="w-full h-2 rounded-full bg-muted overflow-hidden mt-3 max-w-xs mx-auto">
                    <div className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300" style={{ width: `${pwStrength.score}%` }} />
                  </div>
                </div>

                {/* Tips */}
                {pwStrength.tips.length > 0 ? (
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase font-mono block">Actionable Tips</span>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {pwStrength.tips.map((t: string) => <li key={t}>• {t}</li>)}
                    </ul>
                  </div>
                ) : (
                  <div className="p-4 bg-accent/15 border border-accent/20 rounded-2xl text-center flex items-center justify-center space-x-2 text-accent font-bold text-xs">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>This password meets all target safety guidelines!</span>
                  </div>
                )}

              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 text-muted-foreground">
                <EyeOff className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Standalone Privacy Check</h4>
                <p className="text-xs max-w-xs">
                  Inputs are audited locally. No password details are ever dispatched to remote network logs.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
