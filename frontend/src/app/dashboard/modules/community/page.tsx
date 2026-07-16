"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { 
  MessageCircle, 
  MessageSquare,
  Sparkles, 
  Search, 
  CheckCircle2, 
  Users, 
  ArrowRight,
  Plus
} from "lucide-react";

export default function CommunityModule() {
  const { addXP } = useApp();

  const [activeTab, setActiveTab] = useState("forum");

  // Forum states
  const [posts, setPosts] = useState([
    { id: 1, author: "Sarah J.", topic: "Research Fellowship Guidelines", body: "Has anyone completed the proposal submission checklist? Need tips for the ESG section.", comments: 3 },
    { id: 2, author: "Amani M.", topic: "Scaling React applications in local markets", body: "Sharing my recent open-source deployment templates. Let me know if you need feedback!", comments: 7 }
  ]);
  const [newTopic, setNewTopic] = useState("");
  const [newBody, setNewBody] = useState("");

  // Team finder states
  const [teams, setTeams] = useState([
    { id: 1, name: "EcoFem Devs", project: "Organic materials tracker app", lookingFor: "TypeScript Backend developer", contact: "sarah@ecofem.com" },
    { id: 2, name: "BioGen Tech", project: "BioTech data parsing pipeline", lookingFor: "Python Data Scientist", contact: "amani@biogen.org" }
  ]);
  const [newTeamName, setNewTeamName] = useState("");
  const [newTeamProject, setNewTeamProject] = useState("");
  const [newTeamLookingFor, setNewTeamLookingFor] = useState("");

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim() || !newBody.trim()) return;

    const post = {
      id: posts.length + 1,
      author: "Me",
      topic: newTopic,
      body: newBody,
      comments: 0
    };
    setPosts(prev => [post, ...prev]);
    setNewTopic("");
    setNewBody("");
    addXP(25);
  };

  const handleCreateTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim() || !newTeamProject.trim()) return;

    const team = {
      id: teams.length + 1,
      name: newTeamName,
      project: newTeamProject,
      lookingFor: newTeamLookingFor,
      contact: "me@shenova.one"
    };
    setTeams(prev => [team, ...prev]);
    setNewTeamName("");
    setNewTeamProject("");
    setNewTeamLookingFor("");
    addXP(30);
  };

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div>
        <h2 className="font-outfit text-2xl font-bold tracking-tight">AI Community Hub</h2>
        <p className="text-xs text-muted-foreground mt-1">
          Participate in open discussion forums, discover hackathon project team members, and check local volunteering schemes.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border space-x-6 text-xs font-bold uppercase tracking-wider">
        <button 
          onClick={() => setActiveTab("forum")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "forum" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Discussion Forums
        </button>
        <button 
          onClick={() => setActiveTab("teams")}
          className={`pb-3 hover:text-primary transition-all ${activeTab === "teams" ? "border-b-2 border-primary text-primary" : "text-muted-foreground"}`}
        >
          Hackathon Team Finder
        </button>
      </div>

      {/* Tab views */}
      
      {/* Discussion Forum */}
      {activeTab === "forum" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {posts.map(post => (
              <div key={post.id} className="glass p-5 rounded-2xl border border-border hover:border-primary/30 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-primary font-mono">{post.author}</span>
                  <span className="text-[9px] text-muted-foreground font-semibold flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    {post.comments} comments
                  </span>
                </div>
                <h4 className="font-bold text-foreground text-sm">{post.topic}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed mt-2">{post.body}</p>
              </div>
            ))}
          </div>

          {/* Create Post */}
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Plus className="w-5 h-5 text-primary" />
              <span>New Topic</span>
            </h3>

            <form onSubmit={handleCreatePost} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Topic Subject</label>
                <input 
                  type="text" 
                  value={newTopic}
                  onChange={(e) => setNewTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Discussion Description</label>
                <textarea 
                  rows={4}
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-3.5 rounded-xl bg-primary text-white text-xs font-bold shadow-md shadow-primary/20 hover:scale-102 transition-transform"
              >
                Publish Post
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Team Finder */}
      {activeTab === "teams" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {teams.map(team => (
              <div key={team.id} className="glass p-5 rounded-2xl border border-border hover:border-primary/30 transition-all">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-primary font-mono">{team.name}</span>
                  <span className="text-[9px] px-2 py-0.5 rounded bg-accent/20 text-accent font-bold">
                    Looking for: {team.lookingFor}
                  </span>
                </div>
                <h4 className="font-bold text-foreground text-sm">{team.project}</h4>
                <p className="text-[10px] text-muted-foreground mt-2 block">Contact: {team.contact}</p>
              </div>
            ))}
          </div>

          {/* Create Team listing */}
          <div className="glass p-6 rounded-3xl border border-border">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-1.5">
              <Users className="w-5 h-5 text-accent" />
              <span>Create Team Profile</span>
            </h3>

            <form onSubmit={handleCreateTeam} className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Team Name</label>
                <input 
                  type="text" 
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Project Concept</label>
                <input 
                  type="text" 
                  value={newTeamProject}
                  onChange={(e) => setNewTeamProject(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-muted-foreground">Role looking for</label>
                <input 
                  type="text" 
                  value={newTeamLookingFor}
                  onChange={(e) => setNewTeamLookingFor(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:ring-1 focus:ring-primary focus:outline-none text-xs font-medium"
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-3.5 rounded-xl bg-accent text-white text-xs font-bold shadow-md shadow-accent/20 hover:scale-102 transition-transform"
              >
                Create Listing
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
