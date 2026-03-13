import React from "react";

export default function CRIRing({ score = 0, size = 180 }) {
  const radius = 70;
  const stroke = 8;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getColor = (s) => {
    if (s >= 80) return ["#16a34a", "#059669"];
    if (s >= 60) return ["#f97316", "#2563eb"];
    if (s >= 40) return ["#f97316", "#fb923c"];
    return ["#dc2626", "#f97316"];
  };
  const [c1, c2] = getColor(score);

  const getLabel = (s) => {
    if (s >= 80) return "Hire Ready";
    if (s >= 60) return "Near Ready";
    if (s >= 40) return "Developing";
    return "Not Ready";
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="cri-ring -rotate-90">
        <defs>
          <linearGradient id="criGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2} cy={size / 2} r={normalizedRadius}
          stroke="rgba(99,102,241,0.1)" strokeWidth={stroke} fill="none"
        />
        <circle
          cx={size / 2} cy={size / 2} r={normalizedRadius}
          stroke="url(#criGrad)" strokeWidth={stroke} fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-bold" style={{ color: "#1e3a5f" }}>{Math.round(score)}</span>
        <span className="text-xs mt-1" style={{ color: c1 }}>{getLabel(score)}</span>
        <span className="text-xs mt-0.5" style={{ color: "#64748b" }}>CRI Score</span>
      </div>
    </div>
  );
}