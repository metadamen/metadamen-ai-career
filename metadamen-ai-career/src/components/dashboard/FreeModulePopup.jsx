import React from "react";
import { X, Brain, Zap, BarChart3 } from "lucide-react";
import { createPageUrl } from "@/utils";

export default function FreeModulePopup({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }}>
      <div className="w-full max-w-md rounded-3xl shadow-2xl overflow-hidden relative" style={{ background: "white" }}>
        {/* Header */}
        <div className="px-8 pt-8 pb-6 text-center" style={{ background: "linear-gradient(135deg, #fff7ed 0%, #eff6ff 100%)" }}>
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/70 transition-all">
            <X size={16} style={{ color: "#94a3b8" }} />
          </button>

          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", boxShadow: "0 8px 25px rgba(249,115,22,0.35)" }}>
            <span className="text-3xl">🚀</span>
          </div>

          <h2 className="text-2xl font-bold mb-2" style={{ color: "#1e3a5f" }}>Welcome to Metadamen AI-Career OS™</h2>
          <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
            Your AI-powered career operating system. Let's set up your profile and diagnose your skills.
          </p>
        </div>

        {/* Body */}
        <div className="px-8 py-6 space-y-3">
          {/* Feature pills */}
          <div className="grid grid-cols-3 gap-3 mb-2">
            {[
              { icon: Brain, label: "Skill Diagnosis", color: "#f97316" },
              { icon: Zap, label: "Mock Interviews", color: "#2563eb" },
              { icon: BarChart3, label: "Progress Track", color: "#7c3aed" },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center"
                style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
                <Icon size={18} style={{ color }} />
                <span className="text-xs font-medium" style={{ color: "#475569" }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Primary CTA */}
          <a
            href={createPageUrl("CareerDiagnostic")}
            onClick={onClose}
            className="w-full py-3.5 rounded-xl text-white font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-all"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", boxShadow: "0 4px 20px rgba(249,115,22,0.4)" }}
          >
            <Brain size={16} /> Getting Started with AI Career Diagnosis
          </a>

          {/* Secondary CTA */}
          <a
            href={createPageUrl("InterviewSimulator")}
            onClick={onClose}
            className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all hover:bg-blue-50"
            style={{ border: "1.5px solid #2563eb", color: "#2563eb", background: "white" }}
          >
            <Zap size={15} /> Practice Mock Interview
          </a>

          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl text-sm font-medium transition-all hover:bg-gray-50"
            style={{ border: "1px solid #e2e8f0", color: "#94a3b8" }}
          >
            Explore Dashboard First
          </button>
        </div>
      </div>
    </div>
  );
}