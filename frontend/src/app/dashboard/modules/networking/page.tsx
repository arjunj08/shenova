"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Users, 
  Sparkles, 
  Search, 
  MapPin, 
  MessageSquare, 
  CheckCircle2, 
  Loader2,
  Calendar,
  UserCheck
} from "lucide-react";

interface Mentor {
  id: number;
  name: string;
  role: string;
  company: string;
  country: string;
  expertise: string[];
}

export default function NetworkingModule() {
  const { addXP } = useApp();

  const [searchTerm, setSearchTerm] = useState("");
  const [connectingId, setConnectingId] = useState<number | null>(null);
  const [connectedIds, setConnectedIds] = useState<number[]>([]);

  const mentors: Mentor[] = [
    { id: 1, name: "Dr. Sarah Jenkins", role: "AI Ethics Specialist", company: "MIT Research Labs", country: "United States", expertise: ["Deep Learning", "Ethical AI", "BioTech"] },
    { id: 2, name: "Elena Rostova", role: "Venture Partner", company: "Alpen Ventures", country: "Switzerland", expertise: ["SaaS Scaling", "Venture Seed Funding", "B2B Sales"] },
    { id: 3, name: "Amani Mwangi", role: "Director of Product Engineering", company: "AfricaTech Hub", country: "Kenya", expertise: ["System Architecture", "React Frameworks", "Node APIs"] },
    { id: 4, name: "Dr. Chloe DuPont", role: "Senior Cyber Security Researcher", company: "Global Crypt Alliance", country: "France", expertise: ["Cyber Security", "Identity Auditing", "Password Encryption"] }
  ];

  const handleConnect = (mentorId: number) => {
    setConnectingId(mentorId);
    setTimeout(() => {
      setConnectedIds(prev => [...prev, mentorId]);
      setConnectingId(null);
      addXP(30);
    }, 1000);
  };

  const filtered = mentors.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Networking Hub</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Connect with vetted industry mentors, explore hackathons, and discover co-founders.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Left: Mentors search and listing */}
        <div className="md:col-span-2 space-y-4">
          
          <div className="glass p-4 rounded-2xl border border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search mentors by name, country, or expertise..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-border bg-background focus:outline-none focus:ring-1 focus:ring-primary text-xs font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filtered.map(m => {
              const isConnecting = connectingId === m.id;
              const isConnected = connectedIds.includes(m.id);

              return (
                <div key={m.id} className="glass p-5 rounded-2xl border border-border hover:border-primary/30 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase">
                        {m.name.slice(0, 2)}
                      </div>
                      <div>
                        <h4 className="font-bold text-foreground text-xs">{m.name}</h4>
                        <span className="text-[9px] text-muted-foreground block">{m.role} @ {m.company}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1 text-[9px] text-muted-foreground mt-3 font-semibold">
                      <MapPin className="w-3 h-3 text-accent" />
                      <span>{m.country}</span>
                    </div>

                    <div className="flex flex-wrap gap-1 mt-3">
                      {m.expertise.map(exp => (
                        <span key={exp} className="px-2 py-0.5 rounded bg-muted text-[8px] font-bold text-muted-foreground">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => handleConnect(m.id)}
                    disabled={isConnecting || isConnected}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold mt-4 flex items-center justify-center space-x-1.5 transition-all ${isConnected ? "bg-accent/15 text-accent border border-accent/20 cursor-default" : "bg-primary text-white hover:scale-102"}`}
                  >
                    {isConnecting ? (
                      <Loader2 className="w-4.5 h-4.5 animate-spin" />
                    ) : isConnected ? (
                      <>
                        <UserCheck className="w-4 h-4" />
                        <span>Connected</span>
                      </>
                    ) : (
                      <>
                        <Users className="w-4 h-4" />
                        <span>One-Click Connect</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right: Networking Events */}
        <div className="space-y-4">
          <div className="glass p-6 rounded-3xl border border-border h-full flex flex-col justify-between min-h-[350px]">
            <div>
              <h3 className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground mb-4">Upcoming Conferences & Hackathons</h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10">
                  <span className="text-[8px] font-bold text-primary font-mono block mb-1">CONFERENCE • ONLINE</span>
                  <h4 className="font-bold text-foreground text-xs mb-2">Global Women In AI Summit 2026</h4>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1.5 mt-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Sept 18, 2026 • 2,000+ Participants</span>
                  </p>
                </div>

                <div className="p-4 bg-secondary/30 rounded-2xl border border-primary/10">
                  <span className="text-[8px] font-bold text-accent font-mono block mb-1">HACKATHON • HYBRID</span>
                  <h4 className="font-bold text-foreground text-xs mb-2">SHENova DevSprint Hackathon 2026</h4>
                  <p className="text-[10px] text-muted-foreground flex items-center gap-1.5 mt-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Oct 05-07, 2026 • Match co-founders</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-start space-x-2 mt-6">
              <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Connect with mentors or sign up for hackathons to upgrade your **Networking Score** and claim XP.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
