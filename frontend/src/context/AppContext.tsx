"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id?: number;
  name: string;
  email: string;
  role: string;
  onboardingCompleted: boolean;
}

export interface OnboardingDNA {
  successScore: number;
  growthIndex: number;
  riskProfile: {
    level: string;
    risks: Array<{ factor: string; level: string; description: string }>;
  };
  dna: {
    leadership: number;
    technical: number;
    innovation: number;
    resilience: number;
    growth: number;
    network: number;
  };
  roadmap: Array<{
    phase: string;
    title: string;
    tasks: string[];
    status: string;
  }>;
}

interface AppContextType {
  user: User | null;
  token: string | null;
  onboardingData: OnboardingDNA | null;
  theme: "dark" | "light";
  demoMode: boolean;
  xp: number;
  level: number;
  streak: number;
  dailyMissions: Array<{ id: number; task: string; xp: number; done: boolean }>;
  chatHistory: Array<{ sender: "USER" | "AI"; message: string; timestamp: Date }>;
  login: (userData: User, token: string) => void;
  logout: () => void;
  setOnboarding: (data: OnboardingDNA) => void;
  toggleTheme: () => void;
  toggleDemoMode: () => void;
  addXP: (amount: number) => void;
  completeMission: (id: number) => void;
  addChatMessage: (sender: "USER" | "AI", message: string) => void;
  updateUserOnboarding: (status: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [onboardingData, setOnboardingData] = useState<OnboardingDNA | null>(null);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [demoMode, setDemoMode] = useState<boolean>(true);
  const [xp, setXp] = useState<number>(350);
  const [level, setLevel] = useState<number>(2);
  const [streak, setStreak] = useState<number>(5);
  const [chatHistory, setChatHistory] = useState<Array<{ sender: "USER" | "AI"; message: string; timestamp: Date }>>([
    { sender: "AI", message: "Hi! I am Nova, your SHENova AI Companion. Let's start our journey!", timestamp: new Date() }
  ]);
  const [dailyMissions, setDailyMissions] = useState([
    { id: 1, task: "Complete your personal AI Onboarding Profile", xp: 100, done: false },
    { id: 2, task: "Run an ATS Resume analysis in Career Coach", xp: 50, done: false },
    { id: 3, task: "Validate a startup idea in Entrepreneurship Hub", xp: 75, done: false }
  ]);

  // Load state from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("she_user");
    const storedToken = localStorage.getItem("she_token");
    const storedDNA = localStorage.getItem("she_dna");
    const storedTheme = localStorage.getItem("she_theme") as "dark" | "light";
    const storedDemo = localStorage.getItem("she_demo");
    const storedXP = localStorage.getItem("she_xp");
    const storedLevel = localStorage.getItem("she_level");
    const storedStreak = localStorage.getItem("she_streak");
    const storedMissions = localStorage.getItem("she_missions");

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedToken) setToken(storedToken);
    if (storedDNA) setOnboardingData(JSON.parse(storedDNA));
    if (storedTheme) setTheme(storedTheme);
    if (storedDemo) setDemoMode(storedDemo === "true");
    if (storedXP) setXp(parseInt(storedXP));
    if (storedLevel) setLevel(parseInt(storedLevel));
    if (storedStreak) setStreak(parseInt(storedStreak));
    if (storedMissions) setDailyMissions(JSON.parse(storedMissions));
  }, []);

  const login = (userData: User, userToken: string) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem("she_user", JSON.stringify(userData));
    localStorage.setItem("she_token", userToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setOnboardingData(null);
    localStorage.removeItem("she_user");
    localStorage.removeItem("she_token");
    localStorage.removeItem("she_dna");
  };

  const setOnboarding = (data: OnboardingDNA) => {
    setOnboardingData(data);
    localStorage.setItem("she_dna", JSON.stringify(data));
    
    // Complete onboarding mission
    completeMission(1);
    addXP(100);
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("she_theme", newTheme);
  };

  const toggleDemoMode = () => {
    const newDemo = !demoMode;
    setDemoMode(newDemo);
    localStorage.setItem("she_demo", newDemo ? "true" : "false");
  };

  const addXP = (amount: number) => {
    const nextXP = xp + amount;
    const needed = level * 500;
    if (nextXP >= needed) {
      setLevel(level + 1);
      setXp(nextXP - needed);
      localStorage.setItem("she_level", (level + 1).toString());
      localStorage.setItem("she_xp", (nextXP - needed).toString());
    } else {
      setXp(nextXP);
      localStorage.setItem("she_xp", nextXP.toString());
    }
  };

  const completeMission = (id: number) => {
    const updated = dailyMissions.map(m => {
      if (m.id === id && !m.done) {
        addXP(m.xp);
        return { ...m, done: true };
      }
      return m;
    });
    setDailyMissions(updated);
    localStorage.setItem("she_missions", JSON.stringify(updated));
  };

  const addChatMessage = (sender: "USER" | "AI", message: string) => {
    const newMsg = { sender, message, timestamp: new Date() };
    setChatHistory(prev => [...prev, newMsg]);
  };

  const updateUserOnboarding = (status: boolean) => {
    if (user) {
      const updated = { ...user, onboardingCompleted: status };
      setUser(updated);
      localStorage.setItem("she_user", JSON.stringify(updated));
    }
  };

  // Sync classes to HTML element for Tailwind dark styling
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <AppContext.Provider
      value={{
        user,
        token,
        onboardingData,
        theme,
        demoMode,
        xp,
        level,
        streak,
        dailyMissions,
        chatHistory,
        login,
        logout,
        setOnboarding,
        toggleTheme,
        toggleDemoMode,
        addXP,
        completeMission,
        addChatMessage,
        updateUserOnboarding
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
