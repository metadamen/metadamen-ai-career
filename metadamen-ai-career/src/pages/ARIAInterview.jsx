import React, { useState } from "react";
import { createPageUrl } from "@/utils";
import AuthGuard from "@/components/auth/AuthGuard";
import ARIATextInterview from "@/components/aria/ARIATextInterview";
import ARIAVoiceInterview from "@/components/aria/ARIAVoiceInterview";
import ARIAPanelMode from "@/components/aria/ARIAPanelMode";
import ARIAEuropeMode from "@/components/aria/ARIAEuropeMode";
import { Mic, MessageSquare, Users, Globe, Lock, Star, Zap, CheckCircle2, ArrowRight } from "lucide-react";

const EDITIONS = [
  {
    id: "text",
    icon: "💬",
    label: "Text Interview with AI",
    badge: "FREE",
    badgeColor: "#16a34a",
    badgeBg: "#dcfce7",
    title: "Text Response Mode",
    desc: "AI-generated questions, text answers, instant scoring feedback. No signup needed.",
    features: ["10 AI-generated questions", "Instant feedback", "Score + improvement tips"],
    cta: "Start Text Interview",
    color: "#059669",
    bg: "#f0fdf4",
    border: "#bbf7d0",
    locked: false,
  },
  {
    id: "voice",
    icon: "🎙️",
    label: "ARIA Voice Interview",
    badge: "FREE",
    badgeColor: "#2563eb",
    badgeBg: "#eff6ff",
    title: "ARIA Voice Interview",
    desc: "Speak your answers. ARIA scores Confidence, Clarity, STAR method, and Depth in real-time.",
    features: ["Voice response analysis", "Confidence & clarity scoring", "STAR method evaluation"],
    cta: "Start Voice Interview",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
    locked: false,
  },
  {
    id: "panel",
    icon: "🏛️",
    label: "Panel Simulation",
    badge: "PREMIUM",
    badgeColor: "#D4AF37",
    badgeBg: "#fef9c3",
    title: "Panel Simulation Mode",
    desc: "3 AI interviewers — Technical, ARIA, and Stress Interviewer. Rapid-fire cross-questioning with deep analytics.",
    features: ["3 simultaneous AI interviewers", "Stress interview simulation", "Cross-questioning dynamics"],
    cta: "Coming Soon",
    color: "#D4AF37",
    bg: "#fefce8",
    border: "#fde68a",
    locked: true,
  },
  {
    id: "europe",
    icon: "🇪🇺",
    label: "Europe HR Behavioral",
    badge: "ELITE",
    badgeColor: "#7c3aed",
    badgeBg: "#faf5ff",
    title: "Europe HR Behavioral Mode",
    desc: "European HR behavioral framework, STAR evaluation, cultural fit analysis and detailed assessment reports.",
    features: ["EU behavioral framework", "Cultural fit scoring", "Detailed PDF report"],
    cta: "Coming Soon",
    color: "#7c3aed",
    bg: "#faf5ff",
    border: "#e9d5ff",
    locked: true,
  },
];

function ARIAInterviewInner() {
  const [activeEdition, setActiveEdition] = useState(null);

  if (activeEdition === "text") return <ARIATextInterview onBack={() => setActiveEdition(null)} />;
  if (activeEdition === "voice") return <ARIAVoiceInterview onBack={() => setActiveEdition(null)} />;
  if (activeEdition === "panel") return <ARIAPanelMode onBack={() => setActiveEdition(null)} />;
  if (activeEdition === "europe") return <ARIAEuropeMode onBack={() => setActiveEdition(null)} />;

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(160deg, #f8fafc 0%, #eff6ff 50%, #f0fdf4 100%)" }}>
      <div className="max-w-5xl mx-auto p-6 space-y-10">

        {/* Hero */}
        <div className="text-center space-y-6 pt-6">
          {/* ARIA Avatar */}
          <div className="relative inline-block">
            <div className="w-28 h-28 rounded-full mx-auto flex items-center justify-center text-5xl shadow-2xl"
              style={{ background: "linear-gradient(135deg, #D4AF37, #2563eb)", boxShadow: "0 0 40px rgba(212,175,55,0.3), 0 0 80px rgba(37,99,235,0.15)" }}>
              🤖
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: "#dcfce7", border: "2px solid white" }}>
              <Zap size={14} style={{ color: "#16a34a" }} />
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3"
              style={{ background: "#fef9c3", color: "#D4AF37", border: "1px solid #fde68a" }}>
              <Star size={11} /> Powered by Metadiamond Intelligence
            </div>
            <h1 className="text-5xl font-black tracking-tight" style={{ color: "#1e3a5f" }}>
              Meet <span style={{ background: "linear-gradient(90deg, #D4AF37, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>ARIA</span>
            </h1>
            <p className="text-xl font-semibold mt-2" style={{ color: "#475569" }}>Your AI Interview Coach — Practice, Score, Improve</p>
          </div>

          {/* Quick stats */}
          <div className="flex justify-center gap-8">
            {[["50K+","Interviews Done"],["4.9★","Avg Rating"],["89%","Placement Rate"]].map(([v,l]) => (
              <div key={l} className="text-center">
                <p className="text-xl font-black" style={{ color: "#1e3a5f" }}>{v}</p>
                <p className="text-xs" style={{ color: "#64748b" }}>{l}</p>
              </div>
            ))}
          </div>

          {/* Quick CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => setActiveEdition("text")}
              className="px-7 py-3.5 rounded-2xl font-bold text-sm text-white transition-all hover:opacity-90 hover:shadow-lg flex items-center gap-2 justify-center"
              style={{ background: "linear-gradient(135deg, #16a34a, #059669)", boxShadow: "0 4px 20px rgba(22,163,74,0.35)" }}>
              <MessageSquare size={16} /> Text Interview with AI
            </button>
            <button onClick={() => setActiveEdition("voice")}
              className="px-7 py-3.5 rounded-2xl font-bold text-sm text-white transition-all hover:opacity-90 hover:shadow-lg flex items-center gap-2 justify-center"
              style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", boxShadow: "0 4px 20px rgba(37,99,235,0.35)" }}>
              <Mic size={16} /> Practice real Mock Interview with ARIA Voice
            </button>
          </div>
        </div>

        {/* Edition Cards */}
        <div>
          <h2 className="text-xl font-black text-center mb-6" style={{ color: "#1e3a5f" }}>Choose Your Interview Mode</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {EDITIONS.map(ed => (
              <div key={ed.id}
                onClick={() => !ed.locked && setActiveEdition(ed.id)}
                className="bg-white rounded-2xl p-6 flex flex-col gap-4 shadow-sm transition-all"
                style={{
                  border: `1px solid ${ed.border}`,
                  cursor: ed.locked ? "default" : "pointer",
                  opacity: ed.locked ? 0.8 : 1,
                }}
                onMouseEnter={e => { if (!ed.locked) e.currentTarget.style.boxShadow = `0 8px 30px ${ed.color}20`; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = "none"; }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                      style={{ background: ed.bg, border: `1px solid ${ed.border}` }}>
                      {ed.icon}
                    </div>
                    <div>
                      <p className="font-black text-base" style={{ color: "#1e3a5f" }}>{ed.title}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0"
                    style={{ background: ed.badgeBg, color: ed.badgeColor, border: `1px solid ${ed.color}30` }}>
                    {ed.badge}
                  </span>
                </div>

                <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>{ed.desc}</p>

                <ul className="space-y-1.5">
                  {ed.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-xs" style={{ color: "#475569" }}>
                      <CheckCircle2 size={12} style={{ color: ed.color, flexShrink: 0 }} /> {f}
                    </li>
                  ))}
                </ul>

                <button
                  disabled={ed.locked}
                  onClick={e => { e.stopPropagation(); if (!ed.locked) setActiveEdition(ed.id); }}
                  className="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
                  style={{
                    background: ed.locked ? "#f1f5f9" : `linear-gradient(135deg, ${ed.color}, ${ed.color}cc)`,
                    color: ed.locked ? "#94a3b8" : "white",
                    cursor: ed.locked ? "not-allowed" : "pointer",
                  }}>
                  {ed.locked ? <><Lock size={13} /> {ed.cta}</> : <>{ed.cta} <ArrowRight size={13} /></>}
                </button>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-xs pb-6" style={{ color: "#94a3b8" }}>
          ARIA is part of Metadamen AI Career OS™ · Adaptive AI Interview Engine
        </p>
      </div>
    </div>
  );
}

export default function ARIAInterview() {
  return <AuthGuard><ARIAInterviewInner /></AuthGuard>;
}