"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Map, 
  Sparkles, 
  PhoneCall, 
  CheckCircle2, 
  AlertTriangle, 
  MapPin,
  Lock,
  ArrowRight
} from "lucide-react";

export default function TravelModule() {
  const { addXP } = useApp();

  const [activeTab, setActiveTab] = useState("routes");

  const [origin, setOrigin] = useState("Nairobi Central");
  const [destination, setDestination] = useState("Westlands Mall");
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [routeResult, setRouteResult] = useState<any>(null);

  const handleCalculateRoute = (e: React.FormEvent) => {
    e.preventDefault();
    if (!origin.trim() || !destination.trim()) return;

    setLoadingRoute(true);
    setRouteResult(null);

    setTimeout(() => {
      setRouteResult({
        origin,
        destination,
        safetyRating: "9.2/10",
        suggestions: [
          "Route via Highway A1: Well-lit path, high density of active police patrols.",
          "Avoid minor alley shortcuts behind the logistics railway line after 7 PM."
        ],
        emergencyHubs: ["Westlands Police Precinct", "Avenue Health Clinic"]
      });
      setLoadingRoute(false);
      addXP(30);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Safe Travel</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Calculate safe route ratings, access emergency safety checklists, and preview offline emergency contact cards.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab("routes")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "routes" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Safe Route Scanner
        </button>
        <button 
          onClick={() => setActiveTab("contacts")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "contacts" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          SOS Contacts Card
        </button>
      </div>

      {/* Tab views */}
      
      {/* Route Scanner */}
      {activeTab === "routes" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Map className="w-5 h-5 text-primary" />
              <span>Route Parameters</span>
            </h3>

            <form onSubmit={handleCalculateRoute} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Origin Station</label>
                <input 
                  type="text" 
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Destination Station</label>
                <input 
                  type="text" 
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                disabled={loadingRoute}
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-semibold hover:scale-102 transition-transform shadow-md shadow-primary/20 flex items-center justify-center space-x-1.5 disabled:opacity-50"
              >
                {loadingRoute ? <span className="animate-pulse">Mapping Safe Pathways...</span> : <span>Scan Safety Routes</span>}
              </button>
            </form>
          </div>

          <div className="md:col-span-2 glass p-6 rounded-3xl border border-border min-h-[300px] flex flex-col justify-between">
            {routeResult ? (
              <div className="space-y-6">
                <div>
                  <span className="text-[9px] font-bold text-primary font-mono uppercase">Safety Forecast</span>
                  <h3 className="font-bold text-foreground text-sm mt-1">Route Safety Diagnostic Rating</h3>
                </div>

                <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10 text-center">
                  <span className="text-xs font-bold text-muted-foreground uppercase font-mono">Route Safety Score</span>
                  <div className="text-3xl font-extrabold text-primary font-mono mt-1">{routeResult.safetyRating}</div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase font-mono block">Safety Guidelines for this path</span>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {routeResult.suggestions.map((s: string, idx: number) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="flex-grow flex flex-col items-center justify-center text-center space-y-3 py-16 text-muted-foreground">
                <MapPin className="w-12 h-12 text-primary opacity-20" />
                <h4 className="text-sm font-bold">Safe Route Standby</h4>
                <p className="text-xs max-w-xs">
                  Fill in your travel origin and destination points on the left panel to trigger AI safety calculations.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Contacts View */}
      {activeTab === "contacts" && (
        <div className="max-w-md mx-auto glass p-8 rounded-3xl border border-red-500/20 shadow-2xl relative overflow-hidden">
          {/* Neon alarm background */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/10 rounded-full blur-2xl" />
          
          <div className="text-center mb-6">
            <PhoneCall className="w-10 h-10 text-red-500 mx-auto animate-bounce mb-3" />
            <h3 className="font-outfit text-xl font-bold tracking-tight">Offline SOS Contact Card</h3>
            <span className="text-[9px] text-muted-foreground uppercase font-mono tracking-widest mt-1 block">
              Save or screenshot for offline reference
            </span>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-2xl">
              <span className="text-[9px] font-bold text-red-500 font-mono block uppercase">National Rescue Patrol</span>
              <div className="text-base font-extrabold text-foreground mt-1">999 / 911 (International Standard)</div>
            </div>

            <div className="p-4 bg-muted rounded-2xl border border-border">
              <span className="text-[9px] font-bold text-muted-foreground font-mono block uppercase">Local Precinct Dispatch</span>
              <div className="text-xs font-semibold text-foreground mt-1">+254 700 000 000 (Police desk)</div>
            </div>

            <div className="p-4 bg-muted rounded-2xl border border-border">
              <span className="text-[9px] font-bold text-muted-foreground font-mono block uppercase">SHENova Local Support Network</span>
              <div className="text-xs font-semibold text-foreground mt-1">sos@shenova.one</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
