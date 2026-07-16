"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import { 
  Globe, 
  Sparkles, 
  Shield, 
  Briefcase, 
  BookOpen, 
  Users, 
  TrendingUp, 
  ChevronRight, 
  Play, 
  Compass, 
  CheckCircle2, 
  ArrowRight,
  Sun,
  Moon,
  ToggleLeft,
  ToggleRight
} from "lucide-react";

export default function LandingPage() {
  const { theme, toggleTheme, demoMode, toggleDemoMode } = useApp();
  const [emailInput, setEmailInput] = useState("");
  const [newsError, setNewsError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Counter animations state
  const [stats, setStats] = useState({
    womenHelped: 12000,
    scholarships: 450,
    jobs: 1800,
    mentors: 85,
    startups: 320,
    scamsPrevented: 9500
  });

  useEffect(() => {
    // Animate stats incrementing slightly over time for a dynamic feel
    const interval = setInterval(() => {
      setStats(prev => ({
        womenHelped: prev.womenHelped + Math.floor(Math.random() * 3),
        scholarships: prev.scholarships + (Math.random() > 0.8 ? 1 : 0),
        jobs: prev.jobs + (Math.random() > 0.7 ? 1 : 0),
        mentors: prev.mentors,
        startups: prev.startups + (Math.random() > 0.95 ? 1 : 0),
        scamsPrevented: prev.scamsPrevented + Math.floor(Math.random() * 2)
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes("@")) {
      setNewsError("Please enter a valid email address.");
      return;
    }
    setNewsError("");
    setSubscribed(true);
    setEmailInput("");
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
      
      {/* Background glowing particles/blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-primary/10 blur-[80px] animate-pulse-glow" />
        <div className="absolute top-[40%] -right-[10%] w-[600px] h-[600px] rounded-full bg-accent/8 blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
        <div className="absolute -bottom-[10%] left-[20%] w-[450px] h-[450px] rounded-full bg-primary/10 blur-[70px] animate-pulse-glow" style={{ animationDelay: "4s" }} />
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 w-full glass z-50 px-6 py-4 flex items-center justify-between transition-all">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="font-extrabold text-xl text-white tracking-tighter">S</span>
          </div>
          <span className="font-outfit font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-accent">
            SHENova <span className="text-foreground text-xs font-mono font-semibold px-2 py-0.5 rounded bg-muted">ONE</span>
          </span>
        </div>

        <div className="flex items-center space-x-4">
          {/* Demo mode Switch */}
          <button 
            onClick={toggleDemoMode}
            className="flex items-center space-x-2 text-xs px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground border border-primary/20 hover:scale-105 transition-all"
            title="Toggle between Simulated Data and actual FastAPI/Spring Boot server connection"
          >
            <span className="font-mono">Demo: {demoMode ? "ON" : "OFF"}</span>
            {demoMode ? <ToggleRight className="w-5 h-5 text-primary" /> : <ToggleLeft className="w-5 h-5 text-muted-foreground" />}
          </button>

          {/* Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-lg bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all"
          >
            {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <Link href="/auth/login">
            <button className="px-5 py-2.5 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 hover:scale-105 shadow-md shadow-primary/25 active:scale-95 transition-all text-sm">
              Sign In
            </button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-grow z-10 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center text-center pt-20 pb-16">
        
        {/* Small Highlight Tag */}
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full glass border border-primary/20 text-primary text-xs font-semibold mb-6 animate-bounce">
          <Sparkles className="w-4 h-4 text-accent animate-spin-slow" />
          <span>The World's First Women's AI Operating System</span>
        </div>

        {/* Large Elegant Headline */}
        <h1 className="font-outfit text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-8 max-w-4xl">
          Empowering Every Woman <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-accent">
            with Artificial Intelligence.
          </span>
        </h1>

        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-light">
          An all-in-one companion platform designed to help you learn advanced skills, predict opportunities, 
          launch businesses, audit resume portfolios, and protect your online identity.
        </p>

        {/* Hero CTA buttons */}
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-5 mb-20">
          <Link href="/auth/login">
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold flex items-center justify-center space-x-2 shadow-lg shadow-primary/20 hover:scale-105 active:scale-98 transition-all">
              <span>Start Free</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>

          <Link href="/dashboard">
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl glass border border-border text-foreground font-semibold flex items-center justify-center space-x-2 hover:bg-muted hover:scale-105 active:scale-98 transition-all">
              <Compass className="w-5 h-5 text-accent" />
              <span>Explore AI Platform</span>
            </button>
          </Link>
        </div>

        {/* Custom CSS animated globe representation with 3D multi-axis orbit */}
        <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto mb-24 flex items-center justify-center perspective-container">
          {/* Outer Ring - X Axis */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 sphere-axis-x" />
          {/* Middle Ring - Y Axis */}
          <div className="absolute w-[85%] h-[85%] rounded-full border-2 border-dashed border-accent/30 sphere-axis-y" />
          {/* Inner Ring - Z Axis */}
          <div className="absolute w-[70%] h-[70%] rounded-full border-2 border-dotted border-purple-500/40 sphere-axis-z" />
          
          {/* Inner Glowing Core */}
          <div className="absolute w-[50%] h-[50%] rounded-full bg-gradient-to-tr from-primary/30 via-purple-500/20 to-accent/30 blur-md flex items-center justify-center card-3d-deep">
            <div className="w-[90%] h-[90%] rounded-full bg-background flex items-center justify-center shadow-2xl border border-primary/10">
              <Globe className="w-16 h-16 text-primary animate-pulse" />
            </div>
          </div>
          {/* Orbiting particles */}
          <div className="absolute top-[10%] left-[20%] w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/80 animate-float" />
          <div className="absolute bottom-[20%] right-[15%] w-3 h-3 rounded-full bg-accent shadow-lg shadow-accent/80 animate-float" style={{ animationDelay: "1.5s" }} />
        </div>

        {/* statistics grid */}
        <section className="w-full py-12 border-t border-b border-border mb-24">
          <h3 className="text-xs uppercase font-bold tracking-widest text-muted-foreground mb-10">Real-Time Impact Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 md:gap-4">
            <div className="glass p-6 rounded-2xl flex flex-col justify-center">
              <span className="text-2xl md:text-3xl font-extrabold text-primary font-mono">{stats.womenHelped.toLocaleString()}+</span>
              <span className="text-xs text-muted-foreground mt-2 font-medium">Women Helped</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col justify-center">
              <span className="text-2xl md:text-3xl font-extrabold text-accent font-mono">${stats.scholarships.toLocaleString()}K+</span>
              <span className="text-xs text-muted-foreground mt-2 font-medium">Scholarships Found</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col justify-center">
              <span className="text-2xl md:text-3xl font-extrabold text-foreground font-mono">{stats.jobs.toLocaleString()}+</span>
              <span className="text-xs text-muted-foreground mt-2 font-medium">Jobs Verified</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col justify-center">
              <span className="text-2xl md:text-3xl font-extrabold text-primary font-mono">{stats.mentors}</span>
              <span className="text-xs text-muted-foreground mt-2 font-medium">Industry Mentors</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col justify-center">
              <span className="text-2xl md:text-3xl font-extrabold text-accent font-mono">{stats.startups}</span>
              <span className="text-xs text-muted-foreground mt-2 font-medium">Startups Created</span>
            </div>
            <div className="glass p-6 rounded-2xl flex flex-col justify-center">
              <span className="text-2xl md:text-3xl font-extrabold text-foreground font-mono">{stats.scamsPrevented.toLocaleString()}+</span>
              <span className="text-xs text-muted-foreground mt-2 font-medium">Scams Blocked</span>
            </div>
          </div>
        </section>

        {/* Feature Cards Grid (Learn, Earn, Grow, Stay Safe) */}
        <section className="w-full mb-24 text-left">
          <h2 className="font-outfit text-3xl font-bold tracking-tight text-center mb-12">
            The AI Companion Designed For Every Aspect of Life
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 perspective-container">
            <div className="glass p-8 rounded-3xl hover:border-primary/50 transition-all group card-3d-interactive">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-6">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">AI Learning Hub</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Generate custom curriculum syllabi, take coding challenges, and study research papers tailored to your pace.
              </p>
            </div>
            <div className="glass p-8 rounded-3xl hover:border-accent/50 transition-all group card-3d-interactive">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform mb-6">
                <Briefcase className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">AI Opportunity Engine</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Predict acceptance probabilities, prepare document check-lists, and track deadlines for global programs.
              </p>
            </div>
            <div className="glass p-8 rounded-3xl hover:border-primary/50 transition-all group card-3d-interactive">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">AI Entrepreneurship Hub</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Validate startup logic, export Lean Business Canvas, build brand templates and calculate revenue pathways.
              </p>
            </div>
            <div className="glass p-8 rounded-3xl hover:border-accent/50 transition-all group card-3d-interactive">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent group-hover:scale-110 transition-transform mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-3">Digital Safety Scan</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Scan suspicious web linkages and jobs to guard against phishing attempts, fraud, and cyber abuse.
              </p>
            </div>
          </div>
        </section>

        {/* Partners & Testimonial Carousel */}
        <section className="w-full mb-24">
          <h3 className="text-xs uppercase font-bold tracking-widest text-muted-foreground mb-12">Trusted in collaboration with</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all mb-16">
            <span className="font-outfit font-extrabold text-xl">HARVARD UNIVERSITY</span>
            <span className="font-outfit font-extrabold text-xl">MIT LABS</span>
            <span className="font-outfit font-extrabold text-xl">STANFORD INITIATIVE</span>
            <span className="font-outfit font-extrabold text-xl">WOMEN IN TECH NGO</span>
          </div>

          <div className="glass max-w-4xl mx-auto p-10 rounded-3xl text-left border border-primary/20 relative">
            <Users className="absolute right-8 top-8 w-16 h-16 text-primary/10" />
            <p className="text-lg italic mb-6 text-foreground/90 font-light leading-relaxed">
              "SHENova ONE completely changed my approach to transition into tech. The ATS Analysis tool improved my interview callback rate within two weeks, and the Onboarding Success Score gave me a realistic, structured blueprint."
            </p>
            <div>
              <h4 className="font-bold text-primary">Dr. Sarah Jenkins</h4>
              <span className="text-xs text-muted-foreground">Post-doctoral Researcher at MIT & Tech Founder</span>
            </div>
          </div>
        </section>

        {/* Newsletter Signup Form */}
        <section className="w-full max-w-3xl glass p-10 md:p-12 rounded-3xl border border-primary/20 mb-12">
          <h2 className="font-outfit text-3xl font-bold mb-4">Stay Empowered & Connected</h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mb-8">
            Subscribe to our weekly dispatch containing verified international scholarships, career accelerator tips, and entrepreneurship funding opportunities.
          </p>

          {subscribed ? (
            <div className="flex items-center justify-center space-x-2 text-primary font-medium">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>Congratulations! You have subscribed to SHENova updates.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch justify-center gap-3">
              <div className="flex-grow flex flex-col items-start">
                <input 
                  type="text" 
                  placeholder="Enter your email address" 
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full px-5 py-4 rounded-xl border border-border bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium"
                />
                {newsError && <span className="text-destructive text-xs mt-1.5 font-medium">{newsError}</span>}
              </div>
              <button 
                type="submit" 
                className="px-8 py-4 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 text-sm hover:scale-102 transition-all"
              >
                Subscribe
              </button>
            </form>
          )}
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-border py-12 px-6 bg-card">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center">
              <span className="font-bold text-sm text-white">S</span>
            </div>
            <span className="font-outfit font-bold text-lg">SHENova ONE</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-primary transition-colors">Contact Support</Link>
          </div>

          <p className="text-xs text-muted-foreground">
            &copy; 2026 SHENova ONE. All rights reserved. Empowering women globally.
          </p>
        </div>
      </footer>

    </div>
  );
}
