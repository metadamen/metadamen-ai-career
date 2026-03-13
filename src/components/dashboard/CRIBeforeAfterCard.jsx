import React from "react";
import { ArrowRight, TrendingUp, Star } from "lucide-react";

function getReadiness(cri) {
  if (cri >= 88) return { label: "Placement Ready", color: "#16a34a", bg: "#f0fdf4", border: "#86efac" };
  if (cri >= 75) return { label: "Almost Ready", color: "#f97316", bg: "#fff7ed", border: "#fed7aa" };
  return { label: "Needs Improvement", color: "#dc2626", bg: "#fef2f2", border: "#fecaca" };
}

export default function CRIBeforeAfterCard({ criReports }) {
  if (!criReports || criReports.length === 0) return null;

  const sorted = [...criReports].sort((a, b) => (a.attempt_number || 0) - (b.attempt_number || 0));
  const latest = sorted[sorted.length - 1];

  // Use initial_cri_score stored on latest report (carried from first attempt), or fallback to first report's CRI
  const beforeCRI = Math.round(latest.initial_cri_score || sorted[0]?.overall_cri || 0);
  const afterCRI = Math.round(latest.overall_cri || 0);
  const improvement = afterCRI - beforeCRI;
  const hasImproved = criReports.length > 1;

  const beforeR = getReadiness(beforeCRI);
  const afterR = getReadiness(afterCRI);

  const modulesDone = sorted.reduce((acc, r) => r.module_completed ? [...acc, r.module_completed] : acc, []);

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
      {/* Header */}
      <div className="px-6 py-4 flex items-center gap-3"
        style={{ background: "linear-gradient(135deg, #eff6ff, #fff7ed)", borderBottom: "1px solid #e2e8f0" }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
          <TrendingUp size={16} color="white" />
        </div>
        <div>
          <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Career Readiness Improvement</h3>
          <p className="text-xs" style={{ color: "#94a3b8" }}>Before vs After Training</p>
        </div>
        {hasImproved && improvement > 0 && (
          <div className="ml-auto px-3 py-1 rounded-full font-black text-sm"
            style={{ background: "#f0fdf4", color: "#16a34a", border: "1px solid #86efac" }}>
            +{improvement}% ↑
          </div>
        )}
      </div>

      <div className="p-6 space-y-5">
        {/* Before / After Blocks */}
        <div className="flex items-center gap-3">
          {/* Before */}
          <div className="flex-1 rounded-2xl p-4 text-center space-y-2"
            style={{ background: beforeR.bg, border: `1.5px solid ${beforeR.border}` }}>
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: "#94a3b8" }}>Before Training</p>
            <p className="text-4xl font-black" style={{ color: beforeR.color }}>{beforeCRI}%</p>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: `${beforeR.color}20`, color: beforeR.color }}>{beforeR.label}</span>
            <p className="text-xs" style={{ color: "#94a3b8" }}>Diagnosis 1</p>
          </div>

          {/* Arrow */}
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <ArrowRight size={22} style={{ color: "#2563eb" }} />
            {hasImproved && improvement > 0 && (
              <span className="text-xs font-black" style={{ color: "#16a34a" }}>+{improvement}%</span>
            )}
          </div>

          {/* After */}
          <div className="flex-1 rounded-2xl p-4 text-center space-y-2"
            style={{ background: afterR.bg, border: `2px solid ${afterR.border}` }}>
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: "#94a3b8" }}>After Training</p>
            <p className="text-4xl font-black" style={{ color: afterR.color }}>{afterCRI}%</p>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: `${afterR.color}20`, color: afterR.color }}>{afterR.label}</span>
            <p className="text-xs" style={{ color: "#94a3b8" }}>Latest Diagnosis</p>
          </div>
        </div>

        {/* Progress Bar */}
        {hasImproved && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs" style={{ color: "#94a3b8" }}>
              <span>{beforeCRI}%</span><span>{afterCRI}%</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
              <div className="h-full rounded-full transition-all duration-1000 relative"
                style={{ width: `${afterCRI}%`, background: "linear-gradient(90deg, #2563eb, #f97316)" }}>
                <div className="absolute right-0 top-0 h-full w-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.6)" }} />
              </div>
            </div>
            <div className="flex justify-between text-xs" style={{ color: "#64748b" }}>
              <span>0%</span><span>100%</span>
            </div>
          </div>
        )}

        {/* Modules completed tags */}
        {modulesDone.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-semibold" style={{ color: "#64748b" }}>Modules completed:</p>
            <div className="flex flex-wrap gap-2">
              {modulesDone.map((m, i) => (
                <span key={i} className="px-2.5 py-1 rounded-full text-xs font-bold"
                  style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
                  ✅ {m.charAt(0).toUpperCase() + m.slice(1)}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Message */}
        <div className="rounded-xl px-4 py-3 text-xs leading-relaxed"
          style={{ background: improvement > 0 ? "#f0fdf4" : "#eff6ff", color: improvement > 0 ? "#15803d" : "#1d4ed8", border: `1px solid ${improvement > 0 ? "#bbf7d0" : "#bfdbfe"}` }}>
          {improvement > 0
            ? `🎉 Your career readiness has improved by ${improvement}% through training! Continue completing modules to reach Placement Ready status.`
            : hasImproved
              ? "Complete more modules to see CRI improvement after re-taking the Career Diagnosis."
              : "Complete your first training module, then retake Career Diagnosis to see your improvement here."}
        </div>
      </div>
    </div>
  );
}