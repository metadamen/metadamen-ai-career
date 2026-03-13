import React from "react";
import { createPageUrl } from "@/utils";
import { Brain, Clock, Star } from "lucide-react";

const MODULE_META = {
  aptitude:      { label: "Aptitude",      icon: "🧮", badge: "Aptitude Master",   stars: 1, points: 30,  color: "#f97316" },
  technical:     { label: "Technical Hub", icon: "💻", badge: "Tech Champion",      stars: 2, points: 40,  color: "#2563eb" },
  communication: { label: "Communication", icon: "🗣️", badge: "Communication Pro",  stars: 1, points: 15,  color: "#059669" },
  hr:            { label: "HR Interview",  icon: "🎯", badge: "Interview Ready",    stars: 1, points: 15,  color: "#7c3aed" },
};

export default function CRIRetakePrompt({ moduleKey, onRetake, onLater }) {
  const meta = MODULE_META[moduleKey] || MODULE_META.aptitude;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.55)", backdropFilter: "blur(6px)" }}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
        style={{ border: "1px solid #e2e8f0" }}>

        {/* Top banner */}
        <div className="px-6 pt-7 pb-5 text-center"
          style={{ background: `linear-gradient(135deg, ${meta.color}15, ${meta.color}05)` }}>
          <div className="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center text-3xl"
            style={{ background: `${meta.color}15`, border: `2px solid ${meta.color}30` }}>
            {meta.icon}
          </div>

          {/* Stars earned */}
          <div className="flex justify-center gap-1 mb-3">
            {Array.from({ length: meta.stars }).map((_, i) => (
              <Star key={i} size={22} fill="#f59e0b" stroke="#f59e0b" />
            ))}
          </div>

          <h2 className="text-xl font-black mb-1" style={{ color: "#1e3a5f" }}>
            🎉 Module Passed!
          </h2>
          <p className="text-sm font-semibold" style={{ color: meta.color }}>
            {meta.label} — {meta.badge}
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          {/* Points & Stars row */}
          <div className="flex gap-3 mb-5">
            <div className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
              <p className="text-2xl font-black" style={{ color: "#f97316" }}>+{meta.points}</p>
              <p className="text-xs font-semibold" style={{ color: "#94a3b8" }}>CRI Points</p>
            </div>
            <div className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: "#fefce8", border: "1px solid #fde68a" }}>
              <p className="text-2xl font-black" style={{ color: "#ca8a04" }}>
                {"⭐".repeat(meta.stars)}
              </p>
              <p className="text-xs font-semibold" style={{ color: "#94a3b8" }}>Star{meta.stars > 1 ? "s" : ""} Earned</p>
            </div>
          </div>

          {/* Message */}
          <div className="rounded-2xl p-4 mb-5"
            style={{ background: "#eff6ff", border: "1px solid #bfdbfe" }}>
            <div className="flex items-start gap-3">
              <Brain size={18} style={{ color: "#2563eb", flexShrink: 0, marginTop: 1 }} />
              <div>
                <p className="text-sm font-bold mb-1" style={{ color: "#1e3a5f" }}>
                  Boost Your CRI Score!
                </p>
                <p className="text-xs leading-relaxed" style={{ color: "#475569" }}>
                  Congratulations! You have completed a module successfully.
                  To improve your Career Readiness Index (CRI), please retake the Career Diagnosis and reflect your latest progress.
                </p>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <button
            onClick={onRetake}
            className="w-full py-3.5 rounded-2xl font-black text-sm text-white mb-3 transition-all hover:opacity-90 hover:scale-[1.01]"
            style={{ background: `linear-gradient(135deg, ${meta.color}, #2563eb)` }}>
            🧠 Retake CRI Diagnosis
          </button>
          <button
            onClick={onLater}
            className="w-full py-3 rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:opacity-80"
            style={{ background: "#f8fafc", color: "#64748b", border: "1px solid #e2e8f0" }}>
            <Clock size={14} />
            Remind Me Later
          </button>
        </div>
      </div>
    </div>
  );
}