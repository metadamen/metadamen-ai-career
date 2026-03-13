import React from "react";
import { BarChart3, Target } from "lucide-react";

export default function CRIEngineHeader({ name }) {
  return (
    <div className="rounded-2xl px-6 py-5 text-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 50%, #f97316 100%)", boxShadow: "0 8px 32px rgba(37,99,235,0.3)" }}>
      {/* Decorative */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-40">
        <BarChart3 size={48} color="white" />
      </div>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-40">
        <Target size={48} color="white" />
      </div>
      <h1 className="text-2xl font-bold text-white">Career Readiness Index (CRI) Engine</h1>
      <p className="text-blue-200 text-sm mt-1">Your Unified Score for Placement Readiness</p>
    </div>
  );
}