import React from "react";
import { createPageUrl } from "@/utils";
import { ArrowRight, TrendingUp } from "lucide-react";

const ACTION_MAP = {
  aptitude: {
    icon: "🧮", label: "Aptitude", color: "#f97316", bg: "#fff7ed", border: "#fed7aa",
    weak: { action: "Practice Aptitude: Quant, Logical & Verbal", sub: "20 drills/day · Target +8 pts", href: "AptitudeCurriculum" },
    strong: { action: "Maintain with daily placement mock tests", sub: "5 problems/day · Stay sharp", href: "AptitudeCurriculum" },
  },
  quantitative: {
    icon: "🔢", label: "Quantitative", color: "#f97316", bg: "#fff7ed", border: "#fed7aa",
    weak: { action: "Practice Quant problems: Profit, Time & Work, %", sub: "20 drills/day · Target +8 pts", href: "AptitudeCurriculum" },
    strong: { action: "Maintain with daily placement mock tests", sub: "5 problems/day · Stay sharp", href: "AptitudeCurriculum" },
  },
  logical: {
    icon: "🧩", label: "Logical Reasoning", color: "#0891b2", bg: "#ecfeff", border: "#a5f3fc",
    weak: { action: "Practice series, coding-decoding & puzzles", sub: "15 puzzles/day · Target +8 pts", href: "AptitudeCurriculum" },
    strong: { action: "Attempt data interpretation sets", sub: "Advanced reasoning drills", href: "AptitudeCurriculum" },
  },
  verbal: {
    icon: "📝", label: "Verbal Ability", color: "#7c3aed", bg: "#faf5ff", border: "#e9d5ff",
    weak: { action: "Grammar rules + Vocabulary building", sub: "Read newspaper + 10 fill-in-blanks/day", href: "AptitudeCurriculum" },
    strong: { action: "Practice RC passages & advanced grammar", sub: "Mock verbal tests weekly", href: "AptitudeCurriculum" },
  },
  technical: {
    icon: "💻", label: "Technical", color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe",
    weak: { action: "Improve Technical: DSA, CN, OS, DBMS, SQL, C/C++", sub: "7 modules · Concepts + Practice + Mock Tests", href: "TechnicalHub" },
    strong: { action: "Continue Technical Mastery Program", sub: "Advanced topics + Mock Tests", href: "TechnicalHub" },
  },
  communication: {
    icon: "🗣️", label: "Communication", color: "#059669", bg: "#f0fdf4", border: "#bbf7d0",
    weak: { action: "Practice ARIA Voice Interview", sub: "Daily speaking · Target +9 pts", href: "ARIAInterview" },
    strong: { action: "Join weekly mock Group Discussions", sub: "Polish your delivery", href: "ARIAInterview" },
  },
  behavioral: {
    icon: "🎯", label: "Behavioral", color: "#dc2626", bg: "#fef2f2", border: "#fecaca",
    weak: { action: "STAR Method Interview Simulation", sub: "Behavioral mock prep · Target +8 pts", href: "ARIAInterview" },
    strong: { action: "Prepare 5 strong STAR stories", sub: "Refine your examples", href: "ARIAInterview" },
  },
};

function getLabel(score) {
  if (score >= 80) return { text: "Strong", color: "#16a34a", bg: "#dcfce7" };
  if (score >= 60) return { text: "Good", color: "#2563eb", bg: "#eff6ff" };
  if (score >= 40) return { text: "Needs Work", color: "#f97316", bg: "#fff7ed" };
  return { text: "Critical", color: "#dc2626", bg: "#fee2e2" };
}

export default function NextActionPanel({ scores }) {
  // Use sub-scores for aptitude; fall back to aptitude if sub-scores not available
  const hasSubScores = scores.quantitative || scores.logical || scores.verbal;
  const keys = hasSubScores
    ? ["quantitative", "logical", "verbal", "technical", "communication", "behavioral"]
    : ["aptitude", "technical", "communication", "behavioral"];
  // Sort weakest first
  const sorted = [...keys].sort((a, b) => (scores[a] || 0) - (scores[b] || 0));

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>⚡ Next Actions</h3>
          <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>Priority actions sorted by weakest area first</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "#fff7ed", color: "#f97316" }}>
          {keys.length} Areas
        </span>
      </div>

      <div className="space-y-3">
        {sorted.map((key, rank) => {
          const meta = ACTION_MAP[key];
          if (!meta) return null;
          const score = scores[key] || 0;
          const isWeak = score < 60;
          const info = isWeak ? meta.weak : meta.strong;
          const statusLabel = getLabel(score);

          return (
            <a key={key} href={createPageUrl(info.href)}
              className="flex items-center justify-between p-3.5 rounded-2xl transition-all hover:shadow-md group"
              style={{ background: meta.bg, border: `1.5px solid ${meta.border}` }}>

              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Rank */}
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                  style={{ background: rank === 0 ? "#dc2626" : rank === 1 ? "#f97316" : meta.color }}>
                  {rank + 1}
                </div>

                {/* Icon + labels */}
                <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                  style={{ background: "white", border: `1px solid ${meta.border}` }}>
                  {meta.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm" style={{ color: "#1e3a5f" }}>{meta.label}</span>
                    <span className="text-xs font-semibold px-1.5 py-0.5 rounded-full" style={{ background: statusLabel.bg, color: statusLabel.color }}>
                      {score}/100
                    </span>
                    {rank === 0 && (
                      <span className="text-xs font-bold px-1.5 py-0.5 rounded-full" style={{ background: "#fee2e2", color: "#dc2626" }}>
                        Priority #1
                      </span>
                    )}
                  </div>
                  <p className="text-xs mt-0.5 truncate" style={{ color: "#64748b" }}>{info.action}</p>
                  <p className="text-xs" style={{ color: isWeak ? meta.color : "#94a3b8", fontWeight: isWeak ? 600 : 400 }}>
                    {info.sub}
                  </p>
                </div>
              </div>

              <ArrowRight size={15} className="flex-shrink-0 ml-2 group-hover:translate-x-1 transition-transform" style={{ color: meta.color }} />
            </a>
          );
        })}
      </div>

      {/* Summary row */}
      <div className="mt-4 p-3 rounded-xl flex items-center gap-3" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
        <TrendingUp size={16} style={{ color: "#16a34a", flexShrink: 0 }} />
        <p className="text-xs" style={{ color: "#475569" }}>
          Complete all 4 actions and your CRI is projected to rise by <span className="font-black" style={{ color: "#16a34a" }}>+{8+10+9+8} points</span> across all categories.
        </p>
      </div>
    </div>
  );
}