import React, { useState } from "react";
import { createPageUrl } from "@/utils";
import { ArrowRight, Star } from "lucide-react";

const MODULES = [
  {
    key: "aptitude",
    label: "Aptitude",
    icon: "🧮",
    color: "#f97316",
    bg: "#fff7ed",
    border: "#fed7aa",
    maxStars: 1,
    maxPoints: 30,
    href: "AptitudeCurriculum",
    mockTests: 3,
  },
  {
    key: "technical",
    label: "Technical",
    icon: "💻",
    color: "#2563eb",
    bg: "#eff6ff",
    border: "#bfdbfe",
    maxStars: 2,
    maxPoints: 40,
    href: "TechnicalHub",
    mockTests: 3,
  },
  {
    key: "communication",
    label: "Communication",
    icon: "🗣️",
    color: "#059669",
    bg: "#f0fdf4",
    border: "#bbf7d0",
    maxStars: 1,
    maxPoints: 15,
    href: "ARIAInterview",
    mockTests: 1,
  },
  {
    key: "hr",
    label: "HR Interview",
    icon: "🎯",
    color: "#7c3aed",
    bg: "#faf5ff",
    border: "#e9d5ff",
    maxStars: 1,
    maxPoints: 15,
    href: "ARIAInterview",
    mockTests: 1,
  },
];

function StarRow({ earned, max, color }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < earned ? color : "none"}
          stroke={i < earned ? color : "#cbd5e1"}
        />
      ))}
    </div>
  );
}

function getGuidanceColor(guidance) {
  if (guidance?.includes("⭐")) return "#16a34a";
  if (guidance?.includes("Almost")) return "#2563eb";
  if (guidance?.includes("Pass")) return "#f97316";
  return "#dc2626";
}

function getBracketLabel(avgScore) {
  if (avgScore >= 88) return { label: "88+ → Star Earned ⭐", color: "#16a34a", bg: "#dcfce7" };
  if (avgScore >= 75) return { label: "75–87 → Pass Module", color: "#2563eb", bg: "#eff6ff" };
  if (avgScore >= 60) return { label: "60–74 → Pass 1 Mock", color: "#f97316", bg: "#fff7ed" };
  return { label: "0–60 → Needs Improvement", color: "#dc2626", bg: "#fee2e2" };
}

export default function CRIStarsPanel({ moduleCRI, totalPoints, totalStars, placementReady, nextActionHint }) {
  const [hoveredModule, setHoveredModule] = useState(null);

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
      {/* Header */}
      <div className="px-5 pt-5 pb-4 flex items-start justify-between gap-3 flex-wrap"
        style={{ borderBottom: "1px solid #f1f5f9", background: "linear-gradient(135deg, #f8fafc, #eff6ff)" }}>
        <div>
          <h3 className="font-black text-base flex items-center gap-2" style={{ color: "#1e3a5f" }}>
            ⭐ Candidate Readiness Index
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>Earn all 5 stars to become Placement-Ready</p>
        </div>
        {/* Total Stars */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={18}
                fill={i < totalStars ? "#f59e0b" : "none"}
                stroke={i < totalStars ? "#f59e0b" : "#cbd5e1"} />
            ))}
          </div>
          <span className="text-xs font-bold px-2 py-1 rounded-full"
            style={{ background: placementReady ? "#dcfce7" : "#fff7ed", color: placementReady ? "#16a34a" : "#f97316" }}>
            {totalStars}/5 Stars
          </span>
        </div>
      </div>

      {/* Points Progress Bar */}
      <div className="px-5 py-3" style={{ borderBottom: "1px solid #f1f5f9" }}>
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-semibold" style={{ color: "#1e3a5f" }}>CRI Points</span>
          <span className="font-black" style={{ color: totalPoints >= 100 ? "#16a34a" : "#f97316" }}>
            {totalPoints} / 100 pts
          </span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${totalPoints}%`,
              background: totalPoints >= 100
                ? "linear-gradient(90deg, #16a34a, #4ade80)"
                : "linear-gradient(90deg, #f97316, #2563eb)",
            }} />
        </div>
        <div className="flex justify-between text-xs mt-1" style={{ color: "#94a3b8" }}>
          <span>0</span><span>25</span><span>50</span><span>75</span><span>100</span>
        </div>
      </div>

      {/* Module Grid */}
      <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {MODULES.map((mod) => {
          const data = moduleCRI?.[mod.key];
          const avg = data?.avg_score || 0;
          const pts = data?.points || 0;
          const star = data?.star || false;
          const starsEarned = data?.stars_earned || 0;
          const guidance = data?.guidance || "Complete mock tests to unlock";
          const bracketInfo = getBracketLabel(avg);
          const isHovered = hoveredModule === mod.key;

          return (
            <div key={mod.key}
              className="rounded-xl p-3.5 cursor-pointer transition-all"
              style={{
                background: isHovered ? mod.bg : "#f8fafc",
                border: `1.5px solid ${isHovered ? mod.color : "#e2e8f0"}`,
                transform: isHovered ? "translateY(-1px)" : "none",
                boxShadow: isHovered ? `0 4px 16px ${mod.color}20` : "none",
              }}
              onMouseEnter={() => setHoveredModule(mod.key)}
              onMouseLeave={() => setHoveredModule(null)}>

              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{mod.icon}</span>
                  <div>
                    <p className="font-bold text-sm" style={{ color: "#1e3a5f" }}>{mod.label}</p>
                    <StarRow earned={starsEarned} max={mod.maxStars} color={mod.color} />
                  </div>
                </div>
                <div className="text-right">
                  {star ? (
                    <span className="text-xs font-black px-2 py-0.5 rounded-full"
                      style={{ background: "#dcfce7", color: "#16a34a", border: "1px solid #86efac" }}>
                      ✅ Passed
                    </span>
                  ) : (
                    <p className="text-xs font-black" style={{ color: mod.color }}>{pts}/{mod.maxPoints} pts</p>
                  )}
                  <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>{mod.mockTests} mock{mod.mockTests > 1 ? "s" : ""}</p>
                </div>
              </div>

              {/* Score bar */}
              <div className="mb-2">
                <div className="flex justify-between text-xs mb-1">
                  <span style={{ color: "#64748b" }}>Avg Score</span>
                  <span className="font-bold" style={{ color: mod.color }}>{avg}%</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: "#e2e8f0" }}>
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${avg}%`, background: `linear-gradient(90deg, ${mod.color}, ${mod.color}cc)` }} />
                </div>
              </div>

              {/* Bracket badge */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: bracketInfo.bg, color: bracketInfo.color }}>
                  {bracketInfo.label}
                </span>
                {isHovered && (
                  <a href={createPageUrl(mod.href)}
                    className="flex items-center gap-1 text-xs font-bold transition-all"
                    style={{ color: mod.color }}>
                    Practice <ArrowRight size={11} />
                  </a>
                )}
              </div>

              {/* Guidance on hover */}
              {isHovered && (
                <p className="text-xs mt-2 font-medium" style={{ color: getGuidanceColor(guidance) }}>
                  {guidance}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Next Action Hint */}
      <div className="mx-4 mb-4 px-4 py-3 rounded-xl"
        style={{
          background: placementReady ? "#dcfce7" : "linear-gradient(135deg, #fff7ed, #eff6ff)",
          border: `1px solid ${placementReady ? "#86efac" : "#fed7aa"}`,
        }}>
        <p className="text-xs font-bold mb-0.5" style={{ color: placementReady ? "#16a34a" : "#f97316" }}>
          {placementReady ? "🏆 Placement Ready!" : "💡 Next Action"}
        </p>
        <p className="text-xs leading-relaxed" style={{ color: "#475569" }}>
          {nextActionHint || "Complete mock tests across all modules to earn your stars."}
        </p>
      </div>
    </div>
  );
}