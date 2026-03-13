import React from "react";
import { createPageUrl } from "@/utils";
import { Brain, ArrowRight, AlertCircle } from "lucide-react";

export default function NoCRIState({ name }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-6">
      {/* Pulsing icon */}
      <div className="relative">
        <div className="w-24 h-24 rounded-full flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #fff7ed, #dbeafe)", border: "3px solid #fed7aa" }}>
          <Brain size={40} style={{ color: "#f97316" }} />
        </div>
        <div className="absolute -top-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
          style={{ background: "#fef3c7", border: "2px solid #f59e0b" }}>
          <AlertCircle size={14} style={{ color: "#f59e0b" }} />
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2 max-w-md">
        <h2 className="text-2xl font-bold" style={{ color: "#1e3a5f" }}>
          Hi {name?.split(" ")[0]} 👋, your CRI is <span style={{ color: "#f97316" }}>0</span>
        </h2>
        <p className="text-base" style={{ color: "#64748b" }}>
          Kindly complete the <strong>Career Diagnostic Assessment</strong> to know your current CRI score and discover your personalized improvement roadmap.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
        {[
          { step: "1", icon: "🎯", title: "Take Assessment", desc: "Answer 16 diagnostic questions" },
          { step: "2", icon: "📊", title: "Get Your CRI", desc: "AI scores your readiness instantly" },
          { step: "3", icon: "🚀", title: "Start Improving", desc: "Follow your personalized roadmap" },
        ].map(({ step, icon, title, desc }) => (
          <div key={step} className="bg-white rounded-2xl p-4 text-left shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold mb-3"
              style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", color: "white" }}>
              {step}
            </div>
            <p className="font-semibold text-sm mb-1" style={{ color: "#1e3a5f" }}>{icon} {title}</p>
            <p className="text-xs" style={{ color: "#94a3b8" }}>{desc}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <a href={createPageUrl("CareerDiagnostic")}
        className="flex items-center gap-3 px-8 py-4 rounded-2xl text-white font-bold text-base transition-all hover:opacity-90 hover:shadow-xl"
        style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 6px 20px rgba(249,115,22,0.4)" }}>
        <Brain size={20} />
        Start Career Diagnostic Assessment
        <ArrowRight size={20} />
      </a>

      <p className="text-xs" style={{ color: "#94a3b8" }}>Takes only 10 minutes · Completely free · AI-powered analysis</p>
    </div>
  );
}