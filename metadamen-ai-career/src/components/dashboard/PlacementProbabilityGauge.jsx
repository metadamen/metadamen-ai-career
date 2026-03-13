import React from "react";
import { Target } from "lucide-react";

export function getPlacementProbability(cri) {
  if (cri >= 90) return { pct: 95, label: "Excellent", color: "#16a34a", description: "Top placement candidate" };
  if (cri >= 85) return { pct: 90, label: "Very High", color: "#16a34a", description: "Strong placement prospect" };
  if (cri >= 80) return { pct: 85, label: "High", color: "#3b82f6", description: "Good placement prospect" };
  if (cri >= 75) return { pct: 75, label: "Moderate", color: "#f97316", description: "Improving — keep going!" };
  if (cri >= 70) return { pct: 65, label: "Fair", color: "#f97316", description: "Complete more modules" };
  return { pct: 40, label: "Needs Work", color: "#dc2626", description: "Focus on fundamentals first" };
}

export function getReadinessStatus(cri) {
  if (cri >= 88) return { label: "Placement Ready", color: "#16a34a", bg: "#f0fdf4", border: "#86efac", emoji: "🏆" };
  if (cri >= 75) return { label: "Almost Ready", color: "#f97316", bg: "#fff7ed", border: "#fed7aa", emoji: "⚡" };
  return { label: "Needs Improvement", color: "#dc2626", bg: "#fef2f2", border: "#fecaca", emoji: "📚" };
}

// SVG Arc gauge
function ArcGauge({ pct, color }) {
  const radius = 70;
  const cx = 90, cy = 90;
  const startAngle = 210;
  const endAngle = 330; // total arc 300°
  const toRad = (deg) => (deg * Math.PI) / 180;

  const arc = (angle) => {
    const rad = toRad(angle);
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  const bgStart = arc(startAngle);
  const bgEnd = arc(startAngle + 300);

  const arcLen = 300 * (pct / 100);
  const fgEnd = arc(startAngle + arcLen);

  const largeArc = (sweep) => sweep > 180 ? 1 : 0;

  const bgPath = `M ${bgStart.x} ${bgStart.y} A ${radius} ${radius} 0 1 1 ${bgEnd.x} ${bgEnd.y}`;
  const fgPath = arcLen > 0
    ? `M ${bgStart.x} ${bgStart.y} A ${radius} ${radius} 0 ${largeArc(arcLen)} 1 ${fgEnd.x} ${fgEnd.y}`
    : "";

  return (
    <svg width="180" height="140" viewBox="0 0 180 140">
      {/* Track */}
      <path d={bgPath} fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
      {/* Fill */}
      {fgPath && (
        <path d={fgPath} fill="none" stroke={color} strokeWidth="14" strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color}60)` }} />
      )}
      {/* Center text */}
      <text x="90" y="82" textAnchor="middle" fontSize="26" fontWeight="900" fill={color}>{pct}%</text>
      <text x="90" y="100" textAnchor="middle" fontSize="10" fill="#94a3b8">Placement Probability</text>
    </svg>
  );
}

export default function PlacementProbabilityGauge({ cri }) {
  const { pct, label, color, description } = getPlacementProbability(cri || 0);
  const readiness = getReadinessStatus(cri || 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
      <div className="px-5 py-4 flex items-center gap-3"
        style={{ background: "linear-gradient(135deg, #eff6ff, #f0fdf4)", borderBottom: "1px solid #e2e8f0" }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #2563eb, #16a34a)" }}>
          <Target size={16} color="white" />
        </div>
        <div>
          <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Placement Probability</h3>
          <p className="text-xs" style={{ color: "#94a3b8" }}>Based on your CRI score</p>
        </div>
      </div>

      <div className="px-5 pb-5 flex flex-col items-center space-y-3 pt-2">
        <ArcGauge pct={pct} color={color} />

        {/* Label pill */}
        <span className="px-4 py-1.5 rounded-full font-black text-sm"
          style={{ background: `${color}15`, color, border: `1.5px solid ${color}40` }}>
          {readiness.emoji} {label}
        </span>

        {/* Description */}
        <p className="text-xs text-center" style={{ color: "#64748b" }}>{description}</p>

        {/* Readiness band */}
        <div className="w-full rounded-xl px-4 py-3 text-center"
          style={{ background: readiness.bg, border: `1px solid ${readiness.border}` }}>
          <p className="text-xs font-bold" style={{ color: readiness.color }}>
            {readiness.emoji} {readiness.label}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>
            Current CRI: {Math.round(cri || 0)}%
          </p>
        </div>

        {/* Probability bands reference */}
        <div className="w-full space-y-1.5 pt-1">
          {[
            [90, 100, "95%", "#16a34a"],
            [85, 89, "90%", "#16a34a"],
            [80, 84, "85%", "#3b82f6"],
            [75, 79, "75%", "#f97316"],
            [70, 74, "65%", "#f97316"],
            [0, 69, "Needs Work", "#dc2626"],
          ].map(([lo, hi, prob, c]) => {
            const active = (cri || 0) >= lo && (cri || 0) <= hi;
            return (
              <div key={lo} className="flex items-center justify-between text-xs px-2 py-1 rounded-lg"
                style={{ background: active ? `${c}12` : "transparent", border: active ? `1px solid ${c}30` : "1px solid transparent" }}>
                <span style={{ color: active ? c : "#94a3b8", fontWeight: active ? 700 : 400 }}>
                  CRI {lo === 0 ? `< 70` : `${lo}–${hi === 100 ? "100" : hi}`}
                </span>
                <span className="font-bold" style={{ color: active ? c : "#94a3b8" }}>{prob}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}