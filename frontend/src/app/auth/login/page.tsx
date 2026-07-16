"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Link from "next/link";
import { 
  Globe, 
  GitBranch, 
  Mail, 
  Key, 
  ArrowRight, 
  Sparkles, 
  Lock,
  Loader2,
  Fingerprint,
  Smartphone
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, demoMode } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otpCode, setOtpCode] = useState("");
  
  const [isSignup, setIsSignup] = useState(false);
  const [requires2FA, setRequires2FA] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isSignup && !name)) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    setErrorMsg("");
    setLoading(true);

    try {
      if (demoMode) {
        // Simulated local authentication
        await new Promise((resolve) => setTimeout(resolve, 800));
        if (isSignup) {
          const mockUser = {
            name,
            email,
            role: email.includes("admin") ? "ADMIN" : "USER",
            onboardingCompleted: false
          };
          login(mockUser, "mock_jwt_token_key_12345");
          router.push("/onboarding");
        } else {
          // If login, require 2FA OTP verification
          setRequires2FA(true);
        }
      } else {
        // Call actual Spring Boot server
        const endpoint = isSignup ? "/signup" : "/login";
        const body = isSignup 
          ? { name, email, password }
          : { email, password };

        const response = await fetch(`http://localhost:8081/api/auth${endpoint}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Authentication failed");
        }

        if (isSignup) {
          login(data.user, data.token);
          router.push("/onboarding");
        } else {
          if (data.require2FA) {
            setRequires2FA(true);
          } else {
            login(data.user, data.token);
            router.push(data.user.onboardingCompleted ? "/dashboard" : "/onboarding");
          }
        }
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred during auth.");
    } finally {
      setLoading(false);
    }
  };

  const handle2FAVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length !== 6 || isNaN(Number(otpCode))) {
      setErrorMsg("Please enter a valid 6-digit verification code.");
      return;
    }
    setErrorMsg("");
    setLoading(true);

    try {
      if (demoMode) {
        await new Promise((resolve) => setTimeout(resolve, 800));
        const mockUser = {
          name: name || "Demo User",
          email,
          role: email.includes("admin") ? "ADMIN" : "USER",
          onboardingCompleted: false
        };
        login(mockUser, "mock_jwt_token_key_12345");
        router.push("/onboarding");
      } else {
        const response = await fetch("http://localhost:8081/api/auth/verify-2fa", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, code: otpCode })
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "2FA verification failed.");
        }
        login(data.user, data.token);
        router.push(data.user.onboardingCompleted ? "/dashboard" : "/onboarding");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "2FA validation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleOAuthSimulate = (provider: string) => {
    setLoading(true);
    setErrorMsg("");
    setTimeout(() => {
      const mockUser = {
        name: `${provider} User`,
        email: `${provider.toLowerCase()}@shenova.one`,
        role: "USER",
        onboardingCompleted: false
      };
      login(mockUser, `mock_oauth_token_${provider.toLowerCase()}`);
      setLoading(false);
      router.push("/onboarding");
    }, 1000);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background px-4 overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-[10%] -left-[10%] w-96 h-96 rounded-full bg-primary/10 blur-[80px] animate-pulse-glow" />
      <div className="absolute bottom-[10%] -right-[10%] w-96 h-96 rounded-full bg-accent/10 blur-[80px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="w-full max-w-md glass p-8 rounded-3xl border border-primary/20 z-10">
        
        {/* Brand header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center mx-auto shadow-md shadow-primary/20 mb-4">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h2 className="font-outfit text-2xl font-bold tracking-tight">
            {requires2FA ? "Verify Identity" : (isSignup ? "Create Account" : "Welcome Back")}
          </h2>
          <p className="text-xs text-muted-foreground mt-2">
            {requires2FA 
              ? "We've sent a 6-digit code to your registered contact." 
              : "Access the SHENova ONE operating system."}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        {/* 2FA Form */}
        {requires2FA ? (
          <form onSubmit={handle2FAVerify} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-muted-foreground flex items-center space-x-1">
                <Smartphone className="w-3.5 h-3.5" />
                <span>6-Digit Verification Code</span>
              </label>
              <input 
                type="text"
                maxLength={6}
                placeholder="123456"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-center font-mono text-xl tracking-widest font-bold"
              />
              <span className="text-[10px] text-muted-foreground block text-center mt-1">
                (For demo mode, input any 6 digits e.g. 123456)
              </span>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold flex items-center justify-center space-x-2 shadow-md shadow-primary/20 hover:scale-102 active:scale-98 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <span>Confirm Verification</span>}
            </button>

            <button 
              type="button"
              onClick={() => setRequires2FA(false)}
              className="w-full text-center text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              Back to Credentials Login
            </button>
          </form>
        ) : (
          /* Signin/Signup Form */
          <>
            <form onSubmit={handleCredentialsSubmit} className="space-y-4">
              {isSignup && (
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground">Full Name</label>
                  <input 
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email Address</span>
                </label>
                <input 
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-muted-foreground flex items-center space-x-1.5">
                  <Key className="w-3.5 h-3.5" />
                  <span>Password</span>
                </label>
                <input 
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary text-sm font-medium"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold flex items-center justify-center space-x-2 shadow-md shadow-primary/20 hover:scale-102 active:scale-98 transition-all disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <span>{isSignup ? "Sign Up" : "Log In"}</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6 text-center">
              <hr className="border-border" />
              <span className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 px-2 bg-card text-[10px] uppercase font-bold tracking-widest text-muted-foreground">
                Or Continue With
              </span>
            </div>

            {/* OAuth buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button 
                onClick={() => handleOAuthSimulate("Google")}
                className="py-3 rounded-xl border border-border bg-background/50 hover:bg-muted flex items-center justify-center space-x-2 transition-all hover:scale-102"
              >
                <Globe className="w-4 h-4 text-red-500" />
                <span className="text-xs font-semibold">Google</span>
              </button>
              <button 
                onClick={() => handleOAuthSimulate("GitHub")}
                className="py-3 rounded-xl border border-border bg-background/50 hover:bg-muted flex items-center justify-center space-x-2 transition-all hover:scale-102"
              >
                <GitBranch className="w-4 h-4 text-foreground" />
                <span className="text-xs font-semibold">GitHub</span>
              </button>
            </div>

            {/* Future Scope (Face Scan Simulation Link) */}
            <div className="mb-6">
              <button 
                type="button"
                onClick={() => handleOAuthSimulate("FaceScan")}
                className="w-full py-3 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/10 flex items-center justify-center space-x-2 transition-all hover:scale-102 text-primary"
              >
                <Fingerprint className="w-4 h-4 animate-pulse" />
                <span className="text-xs font-bold">Face Login (Beta Simulation)</span>
              </button>
            </div>

            {/* Signup Toggle */}
            <div className="text-center">
              <button 
                onClick={() => setIsSignup(!isSignup)}
                className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {isSignup ? "Already have an account? Log In" : "Don't have an account? Sign Up"}
              </button>
            </div>
          </>
        )}

      </div>
    </div>
  );
}
