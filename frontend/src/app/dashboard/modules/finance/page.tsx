"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  DollarSign, 
  Sparkles, 
  HelpCircle, 
  CheckCircle2, 
  TrendingUp, 
  AlertTriangle,
  Award,
  Wallet
} from "lucide-react";

export default function FinanceModule() {
  const { addXP } = useApp();

  const [activeTab, setActiveTab] = useState("budget");

  // Budget states
  const [income, setIncome] = useState(3000);
  const [expenses, setExpenses] = useState(1800);
  const [savingsGoal, setSavingsGoal] = useState(800);
  const [financialScore, setFinancialScore] = useState<number | null>(null);

  const handleBudgetCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (income <= 0 || expenses < 0) return;

    const remaining = income - expenses;
    let score = 50;

    if (remaining > savingsGoal) score += 30;
    else if (remaining > 0) score += 15;
    else score -= 20;

    if (expenses / income < 0.5) score += 20;
    else if (expenses / income > 0.8) score -= 15;

    setFinancialScore(Math.min(100, Math.max(10, score)));
    addXP(30);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Financial Empowerment</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Plan budgets, discover matched women-led government startup loan schemes, and learn investment fundamentals.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab("budget")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "budget" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Budget Planner
        </button>
        <button 
          onClick={() => setActiveTab("schemes")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "schemes" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Funding Schemes
        </button>
      </div>

      {/* Tab views */}
      
      {/* Budget Planner View */}
      {activeTab === "budget" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <DollarSign className="w-5 h-5 text-primary" />
              <span>Budget Inputs</span>
            </h3>

            <form onSubmit={handleBudgetCalculate} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Monthly Net Income ($)</label>
                <input 
                  type="number" 
                  value={income}
                  onChange={(e) => setIncome(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Monthly Expenses ($)</label>
                <input 
                  type="number" 
                  value={expenses}
                  onChange={(e) => setExpenses(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Target Savings Goal ($)</label>
                <input 
                  type="number" 
                  value={savingsGoal}
                  onChange={(e) => setSavingsGoal(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-semibold hover:scale-102 transition-transform shadow-md shadow-primary/20"
              >
                Compute Score
              </button>
            </form>
          </div>

          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
            {financialScore !== null ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono uppercase">Audit Feedback</span>
                  <h3 className="font-bold text-foreground text-sm mt-1">Financial Health Rating</h3>
                </div>

                {/* Score representation */}
                <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                  <span className="text-xs font-bold text-muted-foreground uppercase font-mono">Health Score</span>
                  <div className="text-4xl font-extrabold text-primary font-mono mt-1">{financialScore}%</div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-3 max-w-xs mx-auto">
                    <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${financialScore}%` }} />
                  </div>
                </div>

                {/* Feedback */}
                <div className="p-4 bg-muted rounded-2xl border border-border">
                  <span className="text-[10px] font-bold text-accent uppercase font-mono block mb-1">Financial Advisory</span>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {financialScore > 75 
                      ? "Your savings ratio is solid. Consider routing a percentage into low-risk investment vehicles."
                      : "Expenses are high relative to income. Focus on auditing minor recurring subscriptions."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                <Wallet className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Calculate Financial Rating</h4>
                <p className="text-xs max-w-xs">
                  Fill in your income and targets on the left form to calculate your financial health score.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Schemes tab */}
      {activeTab === "schemes" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass p-5 rounded-2xl border border-border">
            <span className="text-[9px] font-bold text-primary font-mono uppercase">LOAN SCHEME • STARTUP</span>
            <h4 className="font-bold text-foreground text-sm mt-1.5">Stand-Up India Women Loan Scheme</h4>
            <p className="text-xs text-muted-foreground leading-relaxed mt-2">
              Provides loans between 10 Lakhs to 1 Crore for setting up greenfield enterprises by women entrepreneurs.
            </p>
          </div>

          <div className="glass p-5 rounded-2xl border border-border">
            <span className="text-[9px] font-bold text-accent font-mono uppercase">VENTURE GRANT • TECH</span>
            <h4 className="font-bold text-foreground text-sm mt-1.5">Anita Borg Venture Accelerator Fund</h4>
            <p className="text-xs text-muted-foreground leading-relaxed mt-2">
              Grants up to $25,000 supporting initial staging servers validation testing for female innovators.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
