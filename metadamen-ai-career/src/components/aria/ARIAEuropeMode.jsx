import React from "react";
import { Screen } from "./ARIATextInterview";
import { Lock } from "lucide-react";

export default function ARIAEuropeMode({ onBack }) {
  return (
    <Screen onBack={onBack} title="Europe HR Behavioral Mode – Elite">
      <div className="max-w-lg mx-auto text-center space-y-6 py-16">
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto text-4xl"
          style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)" }}>🇪🇺</div>
        <div>
          <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ background: "rgba(124,58,237,0.15)", color: "#a78bfa", border: "1px solid rgba(124,58,237,0.3)" }}>ELITE</span>
          <h2 className="text-2xl font-bold mt-3" style={{ color: "white" }}>Europe HR Behavioral Mode</h2>
          <p className="text-sm mt-2" style={{ color: "#94a3b8" }}>
            Tailored for European corporate hiring standards. STAR framework evaluation, cultural fit analysis,
            and a detailed downloadable report with actionable insights.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["🎯","STAR Evaluation","Structured answer scoring"],
            ["🌍","Cultural Fit","European workplace norms"],
            ["📊","Detailed Report","Downloadable PDF analytics"],
            ["🧠","Adaptive AI","Context-aware questioning"],
          ].map(([icon,name,desc]) => (
            <div key={name} className="rounded-xl p-3 text-left space-y-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <span className="text-2xl">{icon}</span>
              <p className="text-xs font-semibold" style={{ color: "#a78bfa" }}>{name}</p>
              <p className="text-xs" style={{ color: "#64748b" }}>{desc}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl p-4 flex items-center gap-3" style={{ background: "rgba(124,58,237,0.06)", border: "1px solid rgba(124,58,237,0.15)" }}>
          <Lock size={20} style={{ color: "#a78bfa", flexShrink: 0 }} />
          <p className="text-sm text-left" style={{ color: "#94a3b8" }}>This elite edition is coming soon for students targeting European companies.</p>
        </div>
        <button className="w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)", color: "white" }}>
          Join Waitlist →
        </button>
      </div>
    </Screen>
  );
}