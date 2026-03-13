import React from "react";
import { createPageUrl } from "@/utils";

function getLabel(score) {
  if (score >= 80) return { text: "Excellent – Hire Ready", color: "#16a34a" };
  if (score >= 65) return { text: "Good – Ready in 8 Weeks", color: "#2563eb" };
  if (score >= 45) return { text: "Average – Needs Focus", color: "#f97316" };
  return { text: "Developing – Start Now", color: "#dc2626" };
}

export default function CRIGaugeCard({ score, college }) {
  const label = getLabel(score);
  const radius = 70;
  const circ = 2 * Math.PI * radius;
  // Show arc from 210deg to 330deg (150deg sweep on each side = 300deg total arc)
  const arcFraction = 300 / 360;
  const arcLength = circ * arcFraction;
  const filled = arcLength * (score / 100);
  const gap = arcLength - filled;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center gap-3"
      style={{ border: "1px solid #e2e8f0" }}>
      <h3 className="font-bold text-sm" style={{ color: "#1e3a5f" }}>Your Career Readiness Index</h3>

      {/* Gauge */}
      <div className="relative flex items-center justify-center" style={{ width: 160, height: 120 }}>
        <svg width="160" height="120" viewBox="0 0 160 120">
          <defs>
            <linearGradient id="criGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          {/* Background arc */}
          <circle
            cx="80" cy="90" r={radius}
            fill="none" stroke="#e2e8f0" strokeWidth="12"
            strokeDasharray={`${arcLength} ${circ - arcLength}`}
            strokeDashoffset={circ * (60 / 360)}
            strokeLinecap="round"
          />
          {/* Filled arc */}
          <circle
            cx="80" cy="90" r={radius}
            fill="none" stroke="url(#criGrad)" strokeWidth="12"
            strokeDasharray={`${filled} ${circ - filled}`}
            strokeDashoffset={circ * (60 / 360)}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 1s ease" }}
          />
        </svg>
        <div className="absolute text-center" style={{ bottom: 12 }}>
          <div className="text-4xl font-bold" style={{ color: "#1e3a5f" }}>{score}</div>
          <div className="text-xs" style={{ color: "#94a3b8" }}>/100</div>
        </div>
      </div>

      {/* Label badge */}
      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: label.color + "15", color: label.color, border: `1px solid ${label.color}30` }}>
        {label.text}
      </span>

      {/* College avg */}
      {college && (
        <div className="flex items-center gap-3 text-xs" style={{ color: "#64748b" }}>
          <span>📊 College Avg: <b>65</b></span>
          <span>📈 Top 25%</span>
        </div>
      )}

      <a href={createPageUrl("CareerDiagnostic")}
        className="w-full py-2.5 rounded-xl text-center text-sm font-bold text-white transition-all hover:opacity-90"
        style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 4px 12px rgba(249,115,22,0.35)" }}>
        Update CRI Now →
      </a>
    </div>
  );
}