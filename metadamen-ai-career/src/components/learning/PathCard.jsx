import React from "react";
import { BookOpen, Clock, ChevronRight, Zap } from "lucide-react";

const SKILL_COLORS = {
  dsa: "#6366f1",
  system_design: "#06b6d4",
  communication: "#10b981",
  aptitude: "#f59e0b",
  domain_knowledge: "#a855f7",
  problem_solving: "#ef4444"
};

export default function PathCard({ path, onStart }) {
  const color = SKILL_COLORS[path.skill_focus] || "#6366f1";
  const progress = path.progress_percent || 0;

  return (
    <div className="glass rounded-2xl p-5 card-hover cursor-pointer group" onClick={() => onStart?.(path)}>
      <div className="flex items-start justify-between mb-4">
        <div className="rounded-xl p-3" style={{ background: `${color}20` }}>
          <BookOpen size={18} style={{ color }} />
        </div>
        {path.ai_generated && (
          <span className="text-xs px-2 py-1 rounded-full flex items-center gap-1" style={{ background: "rgba(99,102,241,0.1)", color: "#818cf8" }}>
            <Zap size={10} /> AI Generated
          </span>
        )}
      </div>

      <h3 className="font-semibold text-white mb-1 group-hover:text-indigo-300 transition-colors">{path.title}</h3>
      <p className="text-xs text-gray-500 mb-4 capitalize">{path.skill_focus?.replace("_", " ")} · {path.estimated_hours}h</p>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-gray-500">{progress}% complete</span>
          <span style={{ color }}>{path.status}</span>
        </div>
        <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${color}, ${color}88)` }}
          />
        </div>
      </div>

      <div className="flex items-center gap-1 mt-4 text-xs" style={{ color }}>
        <Clock size={11} />
        <span>{path.estimated_hours}h estimated</span>
        <ChevronRight size={12} className="ml-auto" />
      </div>
    </div>
  );
}