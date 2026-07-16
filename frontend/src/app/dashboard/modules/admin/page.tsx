"use client";

import React, { useState, useEffect } from "react";
import { useApp } from "@/context/AppContext";
import { 
  Lock, 
  Sparkles, 
  Loader2, 
  CheckCircle2, 
  AlertTriangle,
  UserCheck,
  TrendingUp,
  Settings
} from "lucide-react";

interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  onboardingCompleted: boolean;
}

export default function AdminModule() {
  const { demoMode, token, addXP } = useApp();

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [approvingId, setApprovingId] = useState<number | null>(null);

  useEffect(() => {
    fetchAdminData();
  }, [demoMode]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setUsers([
          { id: 1, name: "Dr. Sarah Jenkins", email: "sarah@mit.edu", role: "USER", onboardingCompleted: true },
          { id: 2, name: "Amani Mwangi", email: "amani@africatech.org", role: "USER", onboardingCompleted: true },
          { id: 3, name: "Admin Operator", email: "admin@shenova.one", role: "ADMIN", onboardingCompleted: true }
        ]);
        setLogs([
          { timestamp: new Date().toLocaleTimeString(), level: "INFO", message: "User login completed via simulated 2FA OTP." },
          { timestamp: new Date().toLocaleTimeString(), level: "INFO", message: "FastAPI AI onboarding success metrics generated." },
          { timestamp: new Date().toLocaleTimeString(), level: "WARN", message: "FastAPI Python engine connection timeout - using Spring Boot local rule calculations." }
        ]);
      } else {
        const usersRes = await fetch("http://localhost:8081/api/admin/users", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const usersData = await usersRes.json();
        if (usersRes.ok) setUsers(usersData);

        const logsRes = await fetch("http://localhost:8081/api/admin/logs", {
          headers: { "Authorization": `Bearer ${token}` }
        });
        const logsData = await logsRes.json();
        if (logsRes.ok) setLogs(logsData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApproveMentor = async (userId: number) => {
    setApprovingId(userId);
    try {
      if (demoMode) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: "MENTOR" } : u));
        addXP(30);
      } else {
        const response = await fetch("http://localhost:8081/api/admin/approve-mentor", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ userId })
        });
        if (response.ok) {
          setUsers(prev => prev.map(u => u.id === userId ? { ...u, role: "MENTOR" } : u));
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">Admin Control Panel</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Review system metrics, manage user roles, and audit security log outputs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* User list */}
        <div className="md:col-span-2 space-y-4">
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Settings className="w-5 h-5 text-primary" />
              <span>User Operations Management</span>
            </h3>

            {loading ? (
              <div className="py-12 text-center flex flex-col items-center justify-center space-y-2">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
                <span className="text-xs text-muted-foreground">Fetching profiles...</span>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="py-3 font-semibold">User Details</th>
                      <th className="py-3 font-semibold">Assigned Role</th>
                      <th className="py-3 font-semibold">Onboarding status</th>
                      <th className="py-3 font-semibold text-right">Approve</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                        <td className="py-3">
                          <span className="font-bold block text-foreground">{u.name}</span>
                          <span className="text-[10px] text-muted-foreground block">{u.email}</span>
                        </td>
                        <td className="py-3">
                          <span className="px-2 py-0.5 rounded bg-secondary text-secondary-foreground font-mono text-[9px] font-bold">
                            {u.role}
                          </span>
                        </td>
                        <td className="py-3">
                          <span className="text-muted-foreground">
                            {u.onboardingCompleted ? "Complete" : "Pending"}
                          </span>
                        </td>
                        <td className="py-3 text-right">
                          {u.role === "USER" && (
                            <button 
                              onClick={() => handleApproveMentor(u.id)}
                              disabled={approvingId === u.id}
                              className="px-3 py-1.5 rounded-lg bg-primary text-white text-[10px] font-bold flex items-center justify-center space-x-1.5 ml-auto hover:scale-105 active:scale-95 disabled:opacity-50 transition-all"
                            >
                              {approvingId === u.id ? <Loader2 className="w-3 h-3 animate-spin" /> : <span>Approve Mentor</span>}
                            </button>
                          )}
                          {u.role === "MENTOR" && (
                            <span className="text-accent font-bold flex items-center justify-end gap-1">
                              <UserCheck className="w-3.5 h-3.5" />
                              <span>Approved</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* System logs */}
        <div className="space-y-4">
          <div className="glass p-6 rounded-3xl border border-border h-full flex flex-col justify-between min-h-[300px]">
            <div>
              <h3 className="text-xs uppercase font-extrabold tracking-widest text-muted-foreground mb-4">Live System Logs</h3>
              
              <div className="space-y-3 font-mono text-[10px] text-muted-foreground max-h-60 overflow-y-auto pr-1">
                {logs.map((log, idx) => (
                  <div key={idx} className="p-2.5 bg-background/50 border border-border rounded-xl">
                    <div className="flex justify-between font-bold mb-1">
                      <span className={log.level === "WARN" ? "text-orange-500" : "text-primary"}>{log.level}</span>
                      <span>{log.timestamp}</span>
                    </div>
                    <p className="leading-relaxed">{log.message}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-start space-x-2 mt-6">
              <Lock className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-[10px] text-muted-foreground leading-relaxed">
                Security clearance level: **ADMIN**. Role-based path authorization filters are fully active on remote Spring Boot backend servers.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
