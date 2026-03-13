import React from "react";
import { createPageUrl } from "@/utils";
import { TrendingUp, ArrowRight } from "lucide-react";

const ROADMAP_CRI_GAINS = {
  aptitude: 8,
  technical: 10,
  communication: 9,
  behavioral: 8,
};

export default function ProjectedCRI({ projected, current, scores }) {
  const gain = projected - current;

  // Speedometer gauge
  const radius = 75;
  const circ = 2 * Math.PI * radius;
  const arcFraction = 200 / 360;
  const arcLength = circ * arcFraction;

  // Current arc
  const filledCurrent = arcLength * (current / 100);
  // Projected arc
  const filledProjected = arcLength * (projected / 100);

  const toRad = (d) => (d * Math.PI) / 180;
  const needleAngle = -100 + (projected / 100) * 200;
  const nx = 90 + 62 * Math.sin(toRad(needleAngle));
  const ny = 100 - 62 * Math.cos(toRad(needleAngle));

  // Per-category gain breakdown
  const gainItems = scores ? Object.entries(ROADMAP_CRI_GAINS).map(([key, pts]) => ({
    key,
    label: key.charAt(0).toUpperCase() + key.slice(1),
    current: scores[key] || 0,
    gain: pts,
  })) : [];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col gap-4"
      style={{ border: "1px solid #e2e8f0" }}>

      <div>
        <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>📈 Predicted CRI (30 Days)</h3>
        <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>If you follow your recommended roadmap</p>
      </div>

      {/* Speedometer */}
      <div className="flex flex-col items-center">
        <div className="relative" style={{ width: 180, height: 110 }}>
          <svg width="180" height="110" viewBox="0 0 180 110">
            <defs>
              <linearGradient id="spGradBg" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#dc2626" />
                <stop offset="33%" stopColor="#f97316" />
                <stop offset="66%" stopColor="#22c55e" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
            </defs>
            {/* Background arc */}
            <circle cx="90" cy="100" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="14"
              strokeDasharray={`${arcLength} ${circ - arcLength}`}
              strokeDashoffset={circ * (80 / 360)}
              strokeLinecap="round" />
            {/* Current arc (dimmed) */}
            <circle cx="90" cy="100" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="14"
              strokeDasharray={`${filledCurrent} ${circ - filledCurrent}`}
              strokeDashoffset={circ * (80 / 360)}
              strokeLinecap="round" />
            {/* Projected arc */}
            <circle cx="90" cy="100" r={radius} fill="none" stroke="url(#spGradBg)" strokeWidth="14"
              strokeDasharray={`${filledProjected} ${circ - filledProjected}`}
              strokeDashoffset={circ * (80 / 360)}
              strokeLinecap="round"
              style={{ transition: "stroke-dasharray 1.2s ease" }} />
            {/* Needle */}
            <line x1="90" y1="100" x2={nx} y2={ny} stroke="#1e3a5f" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="90" cy="100" r="5" fill="#1e3a5f" />
          </svg>
          <div className="absolute text-center" style={{ bottom: 6, left: "50%", transform: "translateX(-50%)" }}>
            <span className="text-2xl font-black" style={{ color: "#2563eb" }}>{projected}</span>
            <span className="text-xs font-bold" style={{ color: "#94a3b8" }}>/100</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs mt-1">
          <span style={{ color: "#64748b" }}>Current: <b style={{ color: "#1e3a5f" }}>{current}</b></span>
          {gain > 0 && (
            <span className="flex items-center gap-1 font-bold px-2 py-0.5 rounded-full"
              style={{ background: "#dcfce7", color: "#16a34a" }}>
              <TrendingUp size={10} /> +{gain} pts
            </span>
          )}
          <span style={{ color: "#64748b" }}>Target: <b style={{ color: "#2563eb" }}>{projected}</b></span>
        </div>
      </div>

      {/* Gain breakdown */}
      {gainItems.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold" style={{ color: "#64748b" }}>Gains from completing roadmap:</p>
          {gainItems.map(({ key, label, current: cur, gain: g }) => (
            <div key={key} className="flex items-center gap-2 text-xs">
              <span className="w-24 font-medium truncate" style={{ color: "#475569" }}>{label}</span>
              <div className="flex-1 h-1.5 rounded-full" style={{ background: "#f1f5f9" }}>
                <div className="h-full rounded-full" style={{ width: `${Math.min(100, cur + g)}%`, background: "#22c55e" }} />
              </div>
              <span className="font-bold w-12 text-right" style={{ color: "#16a34a" }}>+{g} pts</span>
            </div>
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="flex flex-col gap-2">
        <a href={createPageUrl("LearningPaths")}
          className="w-full py-2.5 rounded-xl text-center text-sm font-bold text-white flex items-center justify-center gap-2 transition-all hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", boxShadow: "0 4px 12px rgba(37,99,235,0.35)" }}>
          Track My Growth <ArrowRight size={14} />
        </a>
        <a href={createPageUrl("SkillLab")}
          className="w-full py-2.5 rounded-xl text-center text-sm font-semibold transition-all hover:bg-blue-50"
          style={{ border: "1px solid #bfdbfe", color: "#2563eb", background: "#eff6ff" }}>
          Open Skill Lab
        </a>
      </div>
    </div>
  );
}