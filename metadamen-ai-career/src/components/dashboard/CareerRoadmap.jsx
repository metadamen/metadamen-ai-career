import React, { useState } from "react";
import { createPageUrl } from "@/utils";
import { ChevronDown, ChevronUp, ArrowRight, BookOpen, Code2, Mic, Brain, CheckCircle2 } from "lucide-react";

const ROADMAP = {
  aptitude: {
    icon: "🧠", label: "Aptitude", color: "#f97316", bg: "#fff7ed", border: "#fed7aa",
    paths: [
      { title: "Quantitative Aptitude Sprint", type: "Aptitude Curriculum", href: "AptitudeCurriculum", impact: "+8 pts" },
      { title: "Logical Reasoning Daily Drills", type: "Aptitude Curriculum", href: "AptitudeCurriculum", impact: "+6 pts" },
      { title: "Data Interpretation Bootcamp", type: "Aptitude Curriculum", href: "AptitudeCurriculum", impact: "+5 pts" },
    ],
  },
  technical: {
    icon: "💻", label: "Technical", color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe",
    paths: [
      { title: "DSA Mastery: Zero to Hero", type: "Skill Lab", href: "SkillLab", impact: "+10 pts" },
      { title: "System Design Fundamentals", type: "Learning Path", href: "LearningPaths", impact: "+8 pts" },
      { title: "Core CS Fundamentals", type: "Learning Path", href: "LearningPaths", impact: "+5 pts" },
    ],
  },
  communication: {
    icon: "💬", label: "Communication", color: "#059669", bg: "#f0fdf4", border: "#bbf7d0",
    paths: [
      { title: "ARIA Voice Interview Practice", type: "Interview", href: "ARIAInterview", impact: "+9 pts" },
      { title: "Communication & HR Prep Path", type: "Learning Path", href: "LearningPaths", impact: "+7 pts" },
      { title: "Group Discussion Mastery", type: "Interview", href: "ARIAInterview", impact: "+5 pts" },
    ],
  },
  behavioral: {
    icon: "🎯", label: "Behavioral", color: "#7c3aed", bg: "#faf5ff", border: "#e9d5ff",
    paths: [
      { title: "STAR Method Interview Simulation", type: "Interview", href: "ARIAInterview", impact: "+8 pts" },
      { title: "Problem Solving Framework Path", type: "Learning Path", href: "LearningPaths", impact: "+6 pts" },
      { title: "Behavioral Mock Interviews", type: "Interview", href: "ARIAInterview", impact: "+5 pts" },
    ],
  },
};

function getStatus(score) {
  if (score >= 80) return { label: "Strong", color: "#16a34a", bg: "#dcfce7" };
  if (score >= 60) return { label: "Good", color: "#2563eb", bg: "#eff6ff" };
  if (score >= 40) return { label: "Needs Work", color: "#f97316", bg: "#fff7ed" };
  return { label: "Critical", color: "#dc2626", bg: "#fee2e2" };
}

function RoadmapRow({ category, score, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const meta = ROADMAP[category];
  const status = getStatus(score);
  const priority = score < 60;

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: `1.5px solid ${meta.border}` }}>
      {/* Header row */}
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between p-4 transition-all hover:opacity-90"
        style={{ background: meta.bg }}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">{meta.icon}</span>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm" style={{ color: meta.color }}>{meta.label}</span>
              {priority && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#fee2e2", color: "#dc2626" }}>
                  Priority
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <div className="w-24 h-1.5 rounded-full" style={{ background: "#e2e8f0" }}>
                <div className="h-full rounded-full" style={{ width: `${score}%`, background: meta.color }} />
              </div>
              <span className="text-xs font-bold" style={{ color: meta.color }}>{score}/100</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-2 py-1 rounded-full" style={{ background: status.bg, color: status.color }}>
            {status.label}
          </span>
          {open ? <ChevronUp size={16} style={{ color: "#94a3b8" }} /> : <ChevronDown size={16} style={{ color: "#94a3b8" }} />}
        </div>
      </button>

      {/* Expanded paths */}
      {open && (
        <div className="p-4 space-y-2.5" style={{ background: "white" }}>
          <p className="text-xs font-semibold mb-3" style={{ color: "#64748b" }}>
            📋 Recommended learning paths to boost your {meta.label} score:
          </p>
          {meta.paths.map((path, i) => (
            <a key={i} href={createPageUrl(path.href)}
              className="flex items-center justify-between p-3 rounded-xl transition-all hover:shadow-md group"
              style={{ background: meta.bg, border: `1px solid ${meta.border}` }}>
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: meta.color }}>
                  {i + 1}
                </div>
                <div>
                  <p className="text-xs font-semibold" style={{ color: "#1e3a5f" }}>{path.title}</p>
                  <p className="text-xs" style={{ color: "#94a3b8" }}>{path.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#dcfce7", color: "#16a34a" }}>
                  {path.impact}
                </span>
                <ArrowRight size={13} style={{ color: meta.color }} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CareerRoadmap({ scores }) {
  // Sort by weakest first
  const order = ["aptitude", "technical", "communication", "behavioral"]
    .sort((a, b) => (scores[a] || 0) - (scores[b] || 0));

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>🗺️ Your Career Roadmap</h3>
          <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>AI-recommended paths to boost each skill area</p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: "#eff6ff", color: "#2563eb" }}>
          Sorted by Priority
        </span>
      </div>
      <div className="space-y-3">
        {order.map((key, i) => (
          <RoadmapRow key={key} category={key} score={scores[key] || 0} defaultOpen={i === 0} />
        ))}
      </div>
    </div>
  );
}