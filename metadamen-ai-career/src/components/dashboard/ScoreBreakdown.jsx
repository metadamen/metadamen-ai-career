import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const ITEMS = [
  { key: "aptitude", label: "Aptitude", icon: "🧮", color: "#f97316",
    subItems: [
      { key: "quantitative", label: "Quantitative", icon: "🔢", color: "#f97316" },
      { key: "logical", label: "Logical Reasoning", icon: "🧩", color: "#0891b2" },
      { key: "verbal", label: "Verbal Ability", icon: "📝", color: "#7c3aed" },
    ]
  },
  { key: "technical", label: "Technical", icon: "💻", color: "#2563eb" },
  { key: "communication", label: "Communication", icon: "💬", color: "#059669" },
  { key: "behavioral", label: "Behavioral", icon: "🎯", color: "#dc2626" },
];

export default function ScoreBreakdown({ scores }) {
  const [aptitudeExpanded, setAptitudeExpanded] = useState(true);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3" style={{ border: "1px solid #e2e8f0" }}>
      <h3 className="font-bold text-sm flex items-center gap-2" style={{ color: "#1e3a5f" }}>
        🎯 Score Breakdown
      </h3>
      {ITEMS.map(({ key, label, icon, color, subItems }) => {
        const score = scores[key] || 0;
        return (
          <div key={key} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <button
                className="flex items-center gap-1.5 font-semibold"
                style={{ color: "#374151" }}
                onClick={() => subItems && setAptitudeExpanded(e => !e)}
              >
                {icon} {label}
                {subItems && (aptitudeExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />)}
              </button>
              <span style={{ color, fontWeight: 700 }}>{score}/100</span>
            </div>
            <div className="h-2 rounded-full" style={{ background: "#f1f5f9" }}>
              <div className="h-full rounded-full transition-all duration-700"
                style={{ width: `${score}%`, background: `linear-gradient(90deg, ${color}, ${color}cc)` }} />
            </div>
            {/* Sub-items for Aptitude */}
            {subItems && aptitudeExpanded && (
              <div className="ml-3 pl-3 space-y-1.5 pt-1" style={{ borderLeft: `2px solid ${color}40` }}>
                {subItems.map(({ key: sk, label: sl, icon: si, color: sc }) => {
                  const sub = scores[sk] || 0;
                  return (
                    <div key={sk} className="space-y-0.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 font-medium" style={{ color: "#64748b" }}>{si} {sl}</span>
                        <span style={{ color: sc, fontWeight: 600 }}>{sub}/100</span>
                      </div>
                      <div className="h-1.5 rounded-full" style={{ background: "#f1f5f9" }}>
                        <div className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${sub}%`, background: sc }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}