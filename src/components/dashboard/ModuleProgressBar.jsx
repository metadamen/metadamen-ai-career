import React from "react";
import { Star, Trophy, Brain, RefreshCcw } from "lucide-react";
import { createPageUrl } from "@/utils";

export default function ModuleProgressBar({ moduleStatuses, totalStars, totalPoints, currentCRI }) {
  const { aptitude, technical, communication, hr } = moduleStatuses || {};
  const passedCount = [aptitude, technical, communication, hr].filter(s => s === "passed").length;
  const pct = Math.round((passedCount / 4) * 100);
  const pointsPct = Math.min(100, Math.round((totalPoints / 100) * 100));
  const isFullyReady = passedCount === 4;
  const isTechnicalMaster = technical === "passed";

  const moduleList = [
    { key: "aptitude",      label: "Aptitude",    status: aptitude,      stars: 1, color: "#f97316", icon: "🧮" },
    { key: "technical",     label: "Technical",   status: technical,     stars: 2, color: "#2563eb", icon: "💻" },
    { key: "communication", label: "Comm",        status: communication, stars: 1, color: "#059669", icon: "🗣️" },
    { key: "hr",            label: "HR",          status: hr,            stars: 1, color: "#7c3aed", icon: "🎯" },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      {/* Header row */}
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h3 className="font-black text-sm flex items-center gap-2" style={{ color: "#1e3a5f" }}>
            <Trophy size={15} style={{ color: "#f59e0b" }} />
            Placement Readiness Progress
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>
            Complete more modules and retake the Career Diagnosis to increase your CRI score.
          </p>
        </div>
        {isFullyReady && (
          <span className="px-3 py-1.5 rounded-full text-xs font-black"
            style={{ background: "#dcfce7", color: "#16a34a", border: "1px solid #86efac" }}>
            🏆 Placement Ready Candidate!
          </span>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        <div className="rounded-xl p-3 text-center" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
          <p className="text-lg font-black" style={{ color: passedCount === 4 ? "#16a34a" : "#1e3a5f" }}>
            {passedCount}<span className="text-sm font-semibold text-gray-400"> / 4</span>
          </p>
          <p className="text-xs" style={{ color: "#94a3b8" }}>Modules Done</p>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: "#fefce8", border: "1px solid #fde68a" }}>
          <p className="text-lg font-black" style={{ color: "#ca8a04" }}>
            {"⭐".repeat(totalStars)}<span className="text-sm font-semibold text-gray-400 ml-1">/ 5</span>
          </p>
          <p className="text-xs" style={{ color: "#94a3b8" }}>Stars Earned</p>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: "#eff6ff", border: "1px solid #bfdbfe" }}>
          <p className="text-lg font-black" style={{ color: "#2563eb" }}>
            {currentCRI ?? "—"}<span className="text-sm font-semibold text-gray-400">%</span>
          </p>
          <p className="text-xs" style={{ color: "#94a3b8" }}>CRI Score</p>
        </div>
      </div>

      {/* Module pills */}
      <div className="flex gap-2 flex-wrap mb-4">
        {moduleList.map(m => (
          <div key={m.key} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={{
              background: m.status === "passed" ? `${m.color}15` : "#f1f5f9",
              color: m.status === "passed" ? m.color : "#94a3b8",
              border: `1px solid ${m.status === "passed" ? m.color + "40" : "#e2e8f0"}`,
            }}>
            {m.icon}
            <span>{m.label}</span>
            {m.status === "passed"
              ? <span>{"⭐".repeat(m.stars)}</span>
              : <span style={{ opacity: 0.5 }}>{"☆".repeat(m.stars)}</span>
            }
          </div>
        ))}
      </div>

      {/* Module progress bar */}
      <div className="mb-1.5">
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="font-semibold" style={{ color: "#1e3a5f" }}>Modules Completed</span>
          <span className="font-black" style={{ color: pct === 100 ? "#16a34a" : "#f97316" }}>{pct}%</span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${pct}%`,
              background: pct === 100 ? "linear-gradient(90deg,#16a34a,#4ade80)" : "linear-gradient(90deg,#f97316,#2563eb)",
            }} />
        </div>
      </div>

      {/* Points bar */}
      <div>
        <div className="flex items-center justify-between text-xs mb-1">
          <span className="font-semibold" style={{ color: "#1e3a5f" }}>CRI Points</span>
          <span className="font-black" style={{ color: totalPoints >= 100 ? "#16a34a" : "#2563eb" }}>
            {totalPoints} / 100
          </span>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${pointsPct}%`,
              background: pointsPct >= 100 ? "linear-gradient(90deg,#16a34a,#4ade80)" : "linear-gradient(90deg,#2563eb,#7c3aed)",
            }} />
        </div>
      </div>

      {/* Technical Master Banner */}
      {isTechnicalMaster && (
        <div className="mt-4 rounded-2xl p-4 flex items-start gap-3"
          style={{ background: "linear-gradient(135deg, #eff6ff, #f0fdf4)", border: "2px solid #2563eb30" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
            style={{ background: "#eff6ff", border: "1px solid #bfdbfe" }}>💻</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>🏆 Technical Master</p>
              <span className="flex items-center gap-0.5">
                {[0,1].map(i => <Star key={i} size={14} fill="#f59e0b" stroke="#f59e0b" />)}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                style={{ background: "#dcfce7", color: "#16a34a", border: "1px solid #86efac" }}>
                ⭐⭐ 2 Stars Earned
              </span>
            </div>
            <p className="text-xs mt-1" style={{ color: "#475569" }}>
              You've mastered all 7 Technical Hub modules — DSA, CN, OS, DBMS, SQL, C & OOP!
            </p>
          </div>
        </div>
      )}

      {/* CRI Retake CTA — always visible when any module passed */}
      {passedCount > 0 && (
        <div className="mt-4 rounded-2xl overflow-hidden" style={{ border: "1.5px solid #bfdbfe" }}>
          <div className="px-4 py-3 flex items-center gap-3"
            style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb)" }}>
            <Brain size={18} style={{ color: "white", flexShrink: 0 }} />
            <div className="flex-1">
              <p className="text-xs font-black text-white">Check Your Reality — Retake Career Diagnosis</p>
              <p className="text-xs text-white/70 mt-0.5">
                You've completed {passedCount} module{passedCount > 1 ? "s" : ""}. Your CRI score should be higher now — retake to reflect your real progress!
              </p>
            </div>
          </div>
          <a href={createPageUrl("CareerDiagnostic")}
            className="flex items-center justify-center gap-2 w-full py-2.5 text-xs font-black transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
            <RefreshCcw size={13} /> Retake CRI Diagnosis Now
          </a>
        </div>
      )}

      {!isFullyReady && passedCount === 0 && (
        <a href={createPageUrl("CareerDiagnostic")}
          className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold transition-all hover:opacity-90"
          style={{ background: "linear-gradient(135deg,#f97316,#2563eb)", color: "white" }}>
          🧠 Retake CRI Diagnosis to Boost Score
        </a>
      )}
    </div>
  );
}