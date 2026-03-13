import React, { useEffect, useRef } from "react";
import { createPageUrl } from "@/utils";
import { Star, ArrowRight, Trophy } from "lucide-react";
import confetti from "canvas-confetti";

const MODULE_META = [
  { key: "aptitude",      label: "Aptitude",    icon: "🧮", color: "#f97316" },
  { key: "technical",     label: "Technical",   icon: "💻", color: "#2563eb" },
  { key: "communication", label: "Communication", icon: "🗣️", color: "#059669" },
  { key: "hr",            label: "HR Interview", icon: "🎯", color: "#7c3aed" },
];

export default function MasterCelebration({ moduleStatuses, studentRecord, onClose }) {
  const firedRef = useRef(false);

  const passedModules = MODULE_META.filter(m => moduleStatuses?.[m.key] === "passed");
  const totalPassed = passedModules.length;
  const isFullMaster = totalPassed === 4;
  const incompleteModules = MODULE_META.filter(m => moduleStatuses?.[m.key] !== "passed");

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;

    const fire = (particleRatio, opts) => {
      confetti({
        ...opts,
        origin: { y: 0.6 },
        particleCount: Math.floor(200 * particleRatio),
      });
    };

    if (isFullMaster) {
      // Big burst for full master
      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    } else {
      // Single burst for module pass
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#f97316", "#2563eb", "#16a34a", "#f59e0b"],
      });
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(8px)" }}>
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden"
        style={{ border: "2px solid #f97316" }}>

        {/* Banner */}
        <div className="px-6 pt-8 pb-5 text-center"
          style={{ background: isFullMaster
            ? "linear-gradient(135deg, #1e3a5f, #2563eb)"
            : "linear-gradient(135deg, #fff7ed, #eff6ff)" }}>

          {/* Big Star */}
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto text-5xl"
              style={{
                background: isFullMaster
                  ? "linear-gradient(135deg, #f59e0b, #f97316)"
                  : "linear-gradient(135deg, #fff7ed, #fef3c7)",
                border: isFullMaster ? "4px solid #fde68a" : "3px solid #fed7aa",
                boxShadow: isFullMaster ? "0 0 40px rgba(245,158,11,0.6)" : "none",
              }}>
              {isFullMaster ? "🏆" : "⭐"}
            </div>
            {isFullMaster && (
              <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-lg"
                style={{ background: "#f59e0b", border: "2px solid white" }}>✨</div>
            )}
          </div>

          <h2 className="text-2xl font-black mb-1"
            style={{ color: isFullMaster ? "white" : "#1e3a5f" }}>
            {isFullMaster ? "🎉 Placement Master!" : `🎊 Module Passed!`}
          </h2>
          <p className="text-sm font-semibold"
            style={{ color: isFullMaster ? "rgba(255,255,255,0.85)" : "#f97316" }}>
            {isFullMaster
              ? "You've conquered ALL 4 modules — Aptitude, Technical, Communication & HR!"
              : `${passedModules[passedModules.length - 1]?.label} module completed — keep going!`}
          </p>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-4">
          {/* Stars earned */}
          <div className="flex items-center justify-center gap-1 flex-wrap">
            {Array.from({ length: studentRecord?.total_stars || totalPassed }).map((_, i) => (
              <Star key={i} size={22} fill="#f59e0b" stroke="#f59e0b" />
            ))}
            <span className="text-sm font-bold ml-2" style={{ color: "#94a3b8" }}>
              / 5 Stars
            </span>
          </div>

          {/* Module status pills */}
          <div className="flex flex-wrap gap-2 justify-center">
            {MODULE_META.map(m => {
              const passed = moduleStatuses?.[m.key] === "passed";
              return (
                <div key={m.key} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                  style={{
                    background: passed ? `${m.color}15` : "#f1f5f9",
                    color: passed ? m.color : "#94a3b8",
                    border: `1.5px solid ${passed ? m.color + "40" : "#e2e8f0"}`,
                  }}>
                  {m.icon} {m.label} {passed ? "✅" : "🔒"}
                </div>
              );
            })}
          </div>

          {/* Incomplete modules nudge */}
          {incompleteModules.length > 0 && (
            <div className="rounded-2xl p-4" style={{ background: "#eff6ff", border: "1.5px solid #bfdbfe" }}>
              <p className="text-sm font-black mb-2" style={{ color: "#1e3a5f" }}>
                🎯 Complete these to become a full Placement Master:
              </p>
              <div className="space-y-1.5">
                {incompleteModules.map(m => (
                  <div key={m.key} className="flex items-center gap-2 text-xs font-semibold"
                    style={{ color: "#475569" }}>
                    <span>{m.icon}</span>
                    <span>{m.label} Module</span>
                    <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-bold"
                      style={{ background: `${m.color}15`, color: m.color }}>
                      Pending
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CRI Retake CTA */}
          <div className="rounded-2xl overflow-hidden" style={{ border: "2px solid #f97316" }}>
            <div className="px-4 py-3" style={{ background: "linear-gradient(135deg, #fff7ed, #fef3c7)" }}>
              <p className="text-sm font-black" style={{ color: "#1e3a5f" }}>
                🧠 Boost Your CRI Score Now!
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#92400e" }}>
                You've leveled up! Retake the Career Diagnosis to reflect your real progress and increase your placement probability.
              </p>
            </div>
            <a href={createPageUrl("CareerDiagnostic")}
              className="flex items-center justify-center gap-2 w-full py-3 text-sm font-black text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)" }}
              onClick={onClose}>
              Retake Career Diagnosis <ArrowRight size={15} />
            </a>
          </div>

          <button onClick={onClose}
            className="w-full py-2.5 rounded-2xl text-sm font-semibold transition-all hover:opacity-80"
            style={{ background: "#f8fafc", color: "#64748b", border: "1px solid #e2e8f0" }}>
            Continue to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}