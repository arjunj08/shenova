"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import Link from "next/link";
import { 
  Compass, 
  Flame, 
  Sparkles, 
  Target, 
  ShieldAlert, 
  CheckCircle2, 
  TrendingUp, 
  BookOpen, 
  Users, 
  Shield, 
  Briefcase,
  Play,
  ArrowRight,
  Plus
} from "lucide-react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid 
} from "recharts";

export default function DashboardOverview() {
  const { onboardingData, xp, level, dailyMissions, completeMission, addXP, demoMode } = useApp();

  const [activeTab, setActiveTab] = useState("all");

  const analyticsData = [
    { name: "Mon", skills: 45, energy: 70 },
    { name: "Tue", skills: 50, energy: 65 },
    { name: "Wed", skills: 62, energy: 80 },
    { name: "Thu", skills: 68, energy: 75 },
    { name: "Fri", skills: 75, energy: 85 },
    { name: "Sat", skills: 82, energy: 90 },
    { name: "Sun", skills: 90, energy: 92 }
  ];

  // Default DNA data fallback if onboarding not completed
  const defaultDNA = {
    successScore: 82,
    growthIndex: 85,
    riskProfile: {
      level: "Medium",
      risks: [
        { factor: "Mentorship Gap", level: "High", description: "Need direct executive channels." },
        { factor: "Skill Alignment", level: "Low", description: "Good core, needs DevOps." }
      ]
    },
    dna: {
      leadership: 75,
      technical: 80,
      innovation: 85,
      resilience: 90,
      growth: 80,
      network: 70
    },
    roadmap: [
      {
        phase: "Phase 1: Foundation",
        title: "Upskill & AI Literacy Setup",
        tasks: ["Master React hooks & next-gen routing templates.", "Attend tech network seminars."],
        status: "In Progress"
      }
    ]
  };

  const dna = onboardingData || defaultDNA;

  return (
    <div className="space-y-6">
      
      {/* Top Banner Widget */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-primary/10 via-purple-500/10 to-accent/10 border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent animate-pulse" />
            <span>Welcome to your AI Operating System</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-1 max-w-xl">
            SHENova ONE coordinates your path. Check your Opportunity DNA™, track daily challenges, and consult Nova for updates.
          </p>
        </div>
        {!onboardingData && (
          <Link href="/onboarding">
            <button className="px-5 py-2.5 rounded-xl bg-primary text-white font-semibold text-xs shadow-md shadow-primary/25 hover:scale-105 active:scale-95 transition-all flex items-center space-x-1">
              <span>Complete AI Onboarding</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        )}
      </div>

      {/* Primary Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 perspective-container">
        {/* Success Score Card */}
        <div className="glass p-6 rounded-3xl border border-primary/20 flex flex-col justify-between card-3d-interactive">
          <div>
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider font-mono">Success Score™</h4>
            <div className="text-4xl font-extrabold text-primary font-mono mt-3 card-3d-deep">{dna.successScore}%</div>
          </div>
          <span className="text-[10px] text-muted-foreground mt-3 block">Probability of program application approvals</span>
        </div>

        {/* Growth Index Card */}
        <div className="glass p-6 rounded-3xl border border-primary/20 flex flex-col justify-between card-3d-interactive">
          <div>
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider font-mono">Growth Index™</h4>
            <div className="text-4xl font-extrabold text-accent font-mono mt-3 card-3d-deep">{dna.growthIndex}%</div>
          </div>
          <span className="text-[10px] text-muted-foreground mt-3 block">Skill gain momentum index</span>
        </div>

        {/* Risk Level Card */}
        <div className="glass p-6 rounded-3xl border border-primary/20 flex flex-col justify-between card-3d-interactive">
          <div>
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider font-mono">Risk Level</h4>
            <div className="text-lg font-bold text-foreground mt-4 flex items-center space-x-1.5 card-3d-deep">
              <ShieldAlert className="w-5 h-5 text-red-500" />
              <span>{dna.riskProfile.level} Risk</span>
            </div>
          </div>
          <span className="text-[10px] text-muted-foreground mt-3 block">Mitigating career roadblocks</span>
        </div>

        {/* Level XP Card */}
        <div className="glass p-6 rounded-3xl border border-primary/20 flex flex-col justify-between card-3d-interactive">
          <div>
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider font-mono">Gamification Status</h4>
            <div className="flex items-baseline space-x-1.5 mt-3 card-3d-deep">
              <span className="text-3xl font-extrabold text-foreground font-mono">{xp}</span>
              <span className="text-xs text-muted-foreground font-mono">/ {level * 500} XP</span>
            </div>
          </div>
          <div className="text-[10px] text-muted-foreground mt-3 flex items-center justify-between">
            <span>Level {level} Operator</span>
            <button 
              onClick={() => addXP(25)}
              className="text-[9px] text-primary hover:text-accent font-bold uppercase"
              title="Simulate adding XP points"
            >
              + Add Mock XP
            </button>
          </div>
        </div>
      </div>

      {/* Middle Row: Analytics Graph & Daily Missions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Recharts Analytics widget */}
        <div className="glass p-6 rounded-3xl border border-border md:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-bold">Skill Growth & Resiliency Analytics</h3>
              <span className="text-[10px] text-muted-foreground">Weekly tracking of technical skills gained and mental energy levels</span>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="colorSkills" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorEnergy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" stroke="currentColor" opacity={0.5} fontSize={10} />
                <YAxis stroke="currentColor" opacity={0.5} fontSize={10} />
                <Tooltip contentStyle={{ background: "rgba(10, 10, 15, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", fontSize: "11px" }} />
                <Area type="monotone" dataKey="skills" name="Skills Mastered" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorSkills)" strokeWidth={2} />
                <Area type="monotone" dataKey="energy" name="Mental Energy" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorEnergy)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Daily Missions Checklist */}
        <div className="glass p-6 rounded-3xl border border-border">
          <h3 className="text-sm font-bold flex items-center space-x-1.5 mb-6">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
            <span>Active Quests & Missions</span>
          </h3>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
            {dailyMissions.map((m) => (
              <div 
                key={m.id} 
                className={`p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-2 ${m.done ? "bg-muted/30 border-muted opacity-60" : "bg-secondary/20 border-primary/10 hover:border-primary/30"}`}
              >
                <div className="min-w-0">
                  <h5 className={`text-xs font-bold truncate ${m.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                    {m.task}
                  </h5>
                  <span className="text-[9px] text-accent font-bold font-mono block mt-1">+{m.xp} XP</span>
                </div>
                {!m.done && (
                  <button 
                    onClick={() => completeMission(m.id)}
                    className="p-1 rounded-lg bg-primary text-white hover:scale-105 active:scale-95 transition-transform"
                    title="Mark Mission as Complete"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Third Row: DNA & Roadmap Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* DNA radar card */}
        <div className="glass p-6 rounded-3xl border border-border">
          <h3 className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground mb-4">Opportunity DNA™ Metrics</h3>
          <div className="space-y-3">
            {Object.entries(dna.dna).map(([key, val]) => (
              <div key={key} className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-semibold uppercase">
                  <span>{key}</span>
                  <span className="font-mono text-primary">{val}%</span>
                </div>
                <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary" style={{ width: `${val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Roadmap Phase */}
        <div className="glass p-6 rounded-3xl border border-border md:col-span-2">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground">Active Roadmap Milestone</h3>
            <Link href="/onboarding" className="text-xs text-primary hover:text-accent font-semibold">View DNA Quiz</Link>
          </div>
          
          <div className="p-5 rounded-2xl bg-secondary/20 border border-primary/10">
            <span className="text-[10px] font-bold text-primary font-mono block mb-1">
              {dna.roadmap[0]?.phase || "Phase 1: Setup"}
            </span>
            <h4 className="font-bold text-foreground text-sm mb-3">
              {dna.roadmap[0]?.title || "Build Skill Portfolio"}
            </h4>
            <ul className="space-y-2">
              {(dna.roadmap[0]?.tasks || []).map((task, idx) => (
                <li key={idx} className="text-xs text-muted-foreground flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

    </div>
  );
}
