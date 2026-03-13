import React from "react";
import { Screen } from "./ARIATextInterview";
import { Lock } from "lucide-react";

export default function ARIAPanelMode({ onBack }) {
  return (
    <Screen onBack={onBack} title="Panel Simulation Mode – Premium">
      <div className="max-w-lg mx-auto text-center space-y-6 py-16">
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto text-4xl"
          style={{ background: "rgba(212,175,55,0.15)", border: "1px solid rgba(212,175,55,0.3)" }}>🏛️</div>
        <div>
          <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "rgba(212,175,55,0.15)", color: "#D4AF37", border: "1px solid rgba(212,175,55,0.3)" }}>PREMIUM</span>
          <h2 className="text-2xl font-bold mt-3" style={{ color: "white" }}>Panel Simulation Mode</h2>
          <p className="text-sm mt-2" style={{ color: "#94a3b8" }}>
            Face 3 AI interviewers simultaneously — Technical Expert, ARIA (HR), and Stress Interrogator.
            Rapid-fire questioning, cross-examination, and advanced exportable analytics.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[["🧑‍💻","Technical","Deep DSA & system design"], ["🤖","ARIA","HR & behavioral rounds"], ["💀","Stress","Pressure & ambiguity"]].map(([icon,name,desc]) => (
            <div key={name} className="rounded-xl p-3 space-y-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <span className="text-2xl">{icon}</span>
              <p className="text-xs font-semibold" style={{ color: "#D4AF37" }}>{name}</p>
              <p className="text-xs" style={{ color: "#64748b" }}>{desc}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.15)" }}>
          <Lock size={20} style={{ color: "#D4AF37", flexShrink: 0 }} />
          <p className="text-sm text-left" style={{ color: "#94a3b8" }}>This edition is coming soon. Join the waitlist to get early access when it launches.</p>
        </div>
        <button className="w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: "linear-gradient(135deg, #D4AF37, #c9a227)", color: "#0B1220" }}>
          Join Waitlist →
        </button>
      </div>
    </Screen>
  );
}