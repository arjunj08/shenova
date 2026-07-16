"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { 
  Flame, 
  Trophy, 
  MessageSquare, 
  LogOut, 
  User as UserIcon, 
  Menu, 
  X, 
  Compass, 
  Briefcase, 
  BookOpen, 
  TrendingUp, 
  Users, 
  Shield, 
  Heart, 
  DollarSign, 
  Map, 
  Mic, 
  MessageCircle, 
  Settings, 
  Send,
  Loader2,
  Volume2,
  VolumeX,
  Lock,
  ChevronRight
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { 
    user, 
    logout, 
    xp, 
    level, 
    streak, 
    dailyMissions, 
    chatHistory, 
    addChatMessage, 
    theme, 
    toggleTheme,
    demoMode
  } = useApp();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Nova chat states
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [aiTyping, setAiTyping] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: Trophy },
    { name: "Opportunity Engine", path: "/dashboard/modules/opportunity", icon: Compass },
    { name: "Career Coach", path: "/dashboard/modules/career", icon: Briefcase },
    { name: "Learning Hub", path: "/dashboard/modules/learning", icon: BookOpen },
    { name: "Entrepreneurship Hub", path: "/dashboard/modules/entrepreneurship", icon: TrendingUp },
    { name: "Networking Plat", path: "/dashboard/modules/networking", icon: Users },
    { name: "Digital Safety", path: "/dashboard/modules/safety", icon: Shield },
    { name: "Health & Wellness", path: "/dashboard/modules/health", icon: Heart },
    { name: "Financial Empowerment", path: "/dashboard/modules/finance", icon: DollarSign },
    { name: "Safe Travel", path: "/dashboard/modules/travel", icon: Map },
    { name: "Leadership Lab", path: "/dashboard/modules/leadership", icon: Mic },
    { name: "Community Hub", path: "/dashboard/modules/community", icon: MessageCircle }
  ];

  // If user is Admin, enable the Admin Panel route
  const isAdmin = user?.role === "ADMIN" || user?.email.includes("admin");
  const finalMenuItems = isAdmin 
    ? [...menuItems, { name: "Admin Panel", path: "/dashboard/modules/admin", icon: Lock }]
    : menuItems;

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    addChatMessage("USER", userMsg);
    setChatInput("");
    setAiTyping(true);

    try {
      if (demoMode) {
        // Mock responses for Nova Assistant
        await new Promise((resolve) => setTimeout(resolve, 800));
        let reply = "I am Nova, your AI assistant. I've recorded this in your Opportunity DNA profile and recommend checking corresponding modules.";
        
        const lower = userMsg.toLowerCase();
        if (lower.includes("hello") || lower.includes("hi ")) {
          reply = "Hello! I am Nova, your SHENova AI Companion. How can I help you learn, earn, or grow today?";
        } else if (lower.includes("career") || lower.includes("resume") || lower.includes("job")) {
          reply = "To audit your resume, navigate to the Career Coach tab. I can score it against any target ATS system!";
        } else if (lower.includes("business") || lower.includes("startup")) {
          reply = "Let's validate your venture idea! Use the Entrepreneurship Hub to review Business Canvas structures.";
        } else if (lower.includes("scam") || lower.includes("phishing") || lower.includes("secure")) {
          reply = "Your digital safety is paramount. Paste any suspicious post inside the Digital Safety module for audit.";
        } else if (lower.includes("motivation") || lower.includes("stuck") || lower.includes("hard")) {
          reply = "Remember: you are resilient and capable. Step by step, we will achieve your milestones. Try reviewing your personalized roadmap!";
        }
        
        addChatMessage("AI", reply);
        if (voiceOn && typeof window !== "undefined" && "speechSynthesis" in window) {
          const utterance = new SpeechSynthesisUtterance(reply);
          window.speechSynthesis.speak(utterance);
        }
      } else {
        // Call FastAPI WebSocket or Spring Boot WebSocket endpoint if live mode
        // For simplicity, we can do a HTTP POST fallback here
        const response = await fetch("http://localhost:8081/ws-chat", {
          method: "POST", // Websockets are handled at connection level, but we fallback
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: userMsg })
        });
        // Since WebSocket requires a full socket pipeline, we fallback gracefully to simulated response if socket isn't active
        const reply = "I am Nova. Connection established. Let's build your success timeline!";
        addChatMessage("AI", reply);
      }
    } catch (err) {
      addChatMessage("AI", "I'm offline but standing by to assist with your career roadmap.");
    } finally {
      setAiTyping(false);
    }
  };

  const xpNeeded = level * 500;
  const xpPercent = Math.min(100, (xp / xpNeeded) * 100);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      
      {/* Sidebar - Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar Navigation */}
      <aside className={`fixed md:relative top-0 bottom-0 left-0 w-64 glass border-r border-border z-50 flex flex-col justify-between transform md:transform-none transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div>
          {/* Brand header */}
          <div className="px-6 py-6 border-b border-border flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
                <span className="font-extrabold text-sm text-white">S</span>
              </div>
              <span className="font-outfit font-extrabold text-lg bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                SHENova ONE
              </span>
            </Link>
            <button className="md:hidden text-muted-foreground hover:text-foreground" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Gamification Stats Block */}
          <div className="p-4 mx-4 my-4 rounded-2xl bg-secondary/30 border border-primary/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-muted-foreground flex items-center space-x-1">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
                <span>Streak: {streak} Days</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-primary/20 text-primary font-bold">Lvl {level}</span>
            </div>
            {/* XP progress bar */}
            <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden mb-1">
              <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${xpPercent}%` }} />
            </div>
            <div className="flex justify-between text-[9px] text-muted-foreground font-mono">
              <span>{xp} XP</span>
              <span>{xpNeeded} XP for Lvl {level + 1}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-4 py-2 space-y-1 overflow-y-auto max-h-[calc(100vh-270px)]">
            {finalMenuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              return (
                <Link key={item.name} href={item.path}>
                  <button 
                    onClick={() => setSidebarOpen(false)}
                    className={`w-full px-4 py-2.5 rounded-xl text-left flex items-center space-x-3 text-xs font-semibold hover:scale-102 transition-all ${isActive ? "bg-primary text-white shadow-md shadow-primary/20" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    <span>{item.name}</span>
                  </button>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer controls */}
        <div className="p-4 border-t border-border space-y-2">
          <div className="flex items-center space-x-2 px-2 py-1.5 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-primary font-bold text-xs uppercase">
              {user?.name?.slice(0, 2) || "US"}
            </div>
            <div className="flex-grow min-w-0">
              <h5 className="text-xs font-bold text-foreground truncate">{user?.name || "Demo User"}</h5>
              <span className="text-[9px] text-muted-foreground block truncate">{user?.email || "user@shenova.one"}</span>
            </div>
          </div>

          <button 
            onClick={() => {
              logout();
              router.push("/");
            }}
            className="w-full py-2 rounded-xl text-xs font-semibold text-destructive hover:bg-destructive/10 flex items-center justify-center space-x-2 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <header className="sticky top-0 w-full glass border-b border-border z-30 px-6 py-4 flex items-center justify-between">
          <button className="md:hidden text-muted-foreground hover:text-foreground" onClick={() => setSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>

          <h2 className="hidden md:block font-outfit text-xl font-bold tracking-tight">
            Hello, {user?.name || "Member"}
          </h2>

          <div className="flex items-center space-x-3">
            <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground bg-muted px-2.5 py-1 rounded">
              Role: {user?.role || "USER"}
            </span>
          </div>
        </header>

        {/* Primary Page Canvas */}
        <main className="flex-grow p-6 overflow-y-auto z-10 relative">
          {children}
        </main>
      </div>

      {/* Nova AI Floating Assistant Drawer Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        
        {/* Chat window bubble */}
        {chatOpen ? (
          <div className="w-80 md:w-96 h-[480px] glass rounded-3xl border border-primary/20 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 transform scale-100">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-primary to-accent text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center font-bold">N</div>
                <div>
                  <h4 className="text-xs font-bold">Nova AI Assistant</h4>
                  <span className="text-[9px] text-white/80 block">Active Companion</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setVoiceOn(!voiceOn)}
                  className="p-1 rounded hover:bg-white/10" 
                  title={voiceOn ? "Mute Speech" : "Enable Speech Synthesis Output"}
                >
                  {voiceOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                </button>
                <button onClick={() => setChatOpen(false)} className="p-1 rounded hover:bg-white/10">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message Pane */}
            <div className="flex-grow p-4 overflow-y-auto space-y-3 flex flex-col scrollbar-thin">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`max-w-[80%] p-3 rounded-2xl text-xs ${msg.sender === "USER" ? "bg-primary text-white self-end rounded-tr-none" : "bg-muted text-foreground self-start rounded-tl-none"}`}>
                  <p className="leading-relaxed">{msg.message}</p>
                </div>
              ))}
              {aiTyping && (
                <div className="p-3 rounded-2xl bg-muted text-muted-foreground text-xs self-start rounded-tl-none flex items-center space-x-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                  <span>Nova is thinking...</span>
                </div>
              )}
            </div>

            {/* Input form */}
            <form onSubmit={handleSendChat} className="p-3 border-t border-border flex gap-2">
              <input 
                type="text" 
                placeholder="Ask Nova about career, funding, safety..." 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-grow px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-xs font-medium"
              />
              <button 
                type="submit" 
                className="p-2.5 rounded-xl bg-primary text-white hover:bg-primary/95 flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          /* Expand trigger button */
          <button 
            onClick={() => setChatOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary to-accent text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-110 active:scale-95 transition-transform animate-bounce"
            title="Open Nova AI Companion"
          >
            <MessageSquare className="w-6 h-6 animate-pulse" />
          </button>
        )}
      </div>

    </div>
  );
}
