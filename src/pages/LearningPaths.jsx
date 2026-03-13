import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Sparkles, Clock, CheckCircle2, ArrowRight, Brain, Zap, Filter, Play } from "lucide-react";
import { createPageUrl } from "@/utils";
import AuthGuard from "@/components/auth/AuthGuard";
import AptitudeModule from "@/components/learning/AptitudeModule";

const SKILL_META = {
  dsa:              { label: "DSA",              icon: "🧮", color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe" },
  communication:    { label: "Communication",    icon: "🗣️", color: "#059669", bg: "#f0fdf4", border: "#bbf7d0" },
  aptitude:         { label: "Aptitude",         icon: "🧠", color: "#f97316", bg: "#fff7ed", border: "#fed7aa" },
  domain_knowledge: { label: "Domain",           icon: "📚", color: "#0891b2", bg: "#ecfeff", border: "#a5f3fc" },
};

const MOCK_PATHS = [
  { id: "4", title: "Get Mastery in Aptitude", skill_focus: "aptitude", progress_percent: 80, status: "In Progress", ai_generated: false, estimated_hours: 20,
    modules: [
      { name: "Number System", done: true },
      { name: "Percentage & Ratios", done: true },
      { name: "Time & Work", done: false },
    ]
  },
  { id: "1", title: "Technical Mastery", skill_focus: "dsa", progress_percent: 45, status: "In Progress", ai_generated: true, estimated_hours: 40,
    modules: [
      { name: "Arrays & Strings", done: true },
      { name: "Linked Lists & Stacks", done: true },
      { name: "Trees & Graphs", done: false },
      { name: "Dynamic Programming", done: false },
    ]
  },
  { id: "3", title: "Communication & Confidence Building", skill_focus: "communication", progress_percent: 0, status: "Not Started", ai_generated: true, estimated_hours: 15, openARIA: true,
    modules: [
      { name: "STAR Method Mastery", done: false },
      { name: "Group Discussion Tactics", done: false },
      { name: "AI Mock Interview (ARIA)", done: false },
    ]
  },
  { id: "6", title: "HR Interview Preparation", skill_focus: "communication", progress_percent: 0, status: "Not Started", ai_generated: true, estimated_hours: 12, openARIA: true,
    modules: [
      { name: "Tell Me About Yourself", done: false },
      { name: "Strengths & Weaknesses", done: false },
      { name: "AI HR Mock Interview (ARIA)", done: false },
    ]
  },
];

const STATUS_CFG = {
  "In Progress": { color: "#2563eb", bg: "#eff6ff" },
  "Not Started":  { color: "#94a3b8", bg: "#f1f5f9" },
  "Completed":    { color: "#16a34a", bg: "#dcfce7" },
};

function PathCard({ path, onStart }) {
  const meta = SKILL_META[path.skill_focus] || SKILL_META.dsa;
  const sc = STATUS_CFG[path.status];
  const doneMods = path.modules.filter(m => m.done).length;

  return (
    <div className="bg-white rounded-2xl p-5 flex flex-col gap-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
      style={{ border: "1px solid #e2e8f0" }}>
      {/* Top */}
      <div className="flex items-start justify-between gap-2">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
          style={{ background: meta.bg, border: `1px solid ${meta.border}` }}>
          {meta.emoji || meta.icon}
        </div>
        <div className="flex flex-col items-end gap-1">
          {path.ai_generated && (
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold flex items-center gap-1"
              style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
              <Brain size={9} /> AI Generated
            </span>
          )}
          <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
            style={{ background: sc.bg, color: sc.color }}>{path.status}</span>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-base leading-snug" style={{ color: "#1e3a5f" }}>{path.title}</h3>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: meta.bg, color: meta.color }}>{meta.label}</span>
          <span className="text-xs flex items-center gap-1" style={{ color: "#94a3b8" }}>
            <Clock size={10} /> {path.estimated_hours}h
          </span>
          <span className="text-xs" style={{ color: "#94a3b8" }}>{doneMods}/{path.modules.length} modules</span>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span style={{ color: "#64748b" }}>Progress</span>
          <span className="font-bold" style={{ color: meta.color }}>{path.progress_percent}%</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{ width: `${path.progress_percent}%`, background: `linear-gradient(90deg, ${meta.color}, ${meta.color}cc)` }} />
        </div>
      </div>

      {/* Modules */}
      <div className="space-y-1.5">
        {path.modules.slice(0, 3).map((mod, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: mod.done ? "#dcfce7" : "#f1f5f9" }}>
              {mod.done
                ? <CheckCircle2 size={10} style={{ color: "#16a34a" }} />
                : <div className="w-2 h-2 rounded-full" style={{ background: "#cbd5e1" }} />}
            </div>
            <span className="text-xs" style={{ color: mod.done ? "#64748b" : "#94a3b8", textDecoration: mod.done ? "line-through" : "none" }}>
              {mod.name}
            </span>
          </div>
        ))}
        {path.modules.length > 3 && (
          <p className="text-xs pl-6" style={{ color: "#94a3b8" }}>+{path.modules.length - 3} more modules</p>
        )}
      </div>

      {/* CTA */}
      <button onClick={() => onStart(path)}
        className="w-full py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all hover:opacity-90"
        style={{
          background: path.status === "Completed" ? "#dcfce7" : `linear-gradient(135deg, ${meta.color}, ${meta.color}dd)`,
          color: path.status === "Completed" ? "#16a34a" : "white",
        }}>
        {path.status === "Completed" ? <><CheckCircle2 size={14} /> Completed</> :
          path.status === "In Progress" ? <><Play size={14} /> Continue Learning</> :
          <><ArrowRight size={14} /> Start Path</>}
      </button>
    </div>
  );
}

function LearningPathsInner() {
  const [filter, setFilter] = useState("All");
  const [aiRec, setAiRec] = useState(null);
  const [loadingRec, setLoadingRec] = useState(false);
  const [aptitudeModuleTab, setAptitudeModuleTab] = useState(null); // null | "quantitative" | "logical" | "verbal"

  // Check URL params for deep-link from diagnostic (e.g. ?aptitude=logical)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("aptitude");
    if (tab && ["quantitative", "logical", "verbal"].includes(tab)) {
      setAptitudeModuleTab(tab);
    }
  }, []);

  const filtered = filter === "All" ? MOCK_PATHS : MOCK_PATHS.filter(p => p.skill_focus === filter);
  const stats = {
    total: MOCK_PATHS.length,
    inProgress: MOCK_PATHS.filter(p => p.status === "In Progress").length,
    completed: MOCK_PATHS.filter(p => p.status === "Completed").length,
    totalHours: MOCK_PATHS.reduce((s, p) => s + p.estimated_hours, 0),
  };

  const generateAIRecommendation = async () => {
    setLoadingRec(true);
    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `Based on a student's placement preparation profile with these learning paths and their progress:
- DSA: 45% complete
- System Design: 20% complete  
- Communication: 0% complete
- Aptitude: 80% complete
- Core CS: 60% complete

Generate a 2-sentence personalized AI recommendation for what to focus on next for maximum placement readiness impact. Be specific and motivating.`,
    });
    setAiRec(result);
    setLoadingRec(false);
  };

  return (
    <AuthGuard><div className="min-h-screen" style={{ background: "#f8fafc" }}>
      <div className="max-w-6xl mx-auto p-6 space-y-6">

        {/* Header */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7c3aed, #6d28d9)" }}>
              <Sparkles size={20} color="white" />
            </div>
            <div>
              <h1 className="text-2xl font-black" style={{ color: "#1e3a5f" }}>Adaptive Learning Paths</h1>
              <p className="text-sm" style={{ color: "#64748b" }}>AI-personalized tracks based on your diagnostic results</p>
            </div>
          </div>
          <a href={createPageUrl("CareerDiagnostic")}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
            <Brain size={15} /> Retake Diagnostic
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Paths", value: stats.total, color: "#7c3aed", bg: "#faf5ff" },
            { label: "In Progress", value: stats.inProgress, color: "#f97316", bg: "#fff7ed" },
            { label: "Completed", value: stats.completed, color: "#16a34a", bg: "#f0fdf4" },
            { label: "Est. Hours", value: `${stats.totalHours}h`, color: "#2563eb", bg: "#eff6ff" },
          ].map(({ label, value, color, bg }) => (
            <div key={label} className="rounded-2xl p-4 text-center" style={{ background: bg, border: `1px solid ${color}20` }}>
              <p className="text-2xl font-black" style={{ color }}>{value}</p>
              <p className="text-xs font-medium mt-1" style={{ color }}>{label}</p>
            </div>
          ))}
        </div>

        {/* AI Recommendation Banner */}
        <div className="rounded-2xl p-5 flex items-start gap-4"
          style={{ background: "linear-gradient(135deg, #eff6ff, #faf5ff)", border: "1px solid #c4b5fd" }}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-xl"
            style={{ background: "linear-gradient(135deg, #7c3aed, #2563eb)" }}>
            🤖
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm mb-1" style={{ color: "#1e3a5f" }}>AI Recommendation</p>
            {aiRec ? (
              <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>{aiRec}</p>
            ) : (
              <p className="text-sm" style={{ color: "#64748b" }}>
                Prioritize <strong style={{ color: "#7c3aed" }}>System Design</strong> and <strong style={{ color: "#059669" }}>Communication</strong> — these are your highest-impact gaps for placement season.
              </p>
            )}
          </div>
          <button onClick={generateAIRecommendation} disabled={loadingRec}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all flex-shrink-0 disabled:opacity-50"
            style={{ background: "white", color: "#7c3aed", border: "1px solid #c4b5fd" }}>
            {loadingRec ? <Zap size={11} className="animate-spin" /> : <Sparkles size={11} />}
            Refresh
          </button>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={14} style={{ color: "#94a3b8" }} />
          <button onClick={() => setFilter("All")}
            className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
            style={{ background: filter === "All" ? "#1e3a5f" : "#f1f5f9", color: filter === "All" ? "white" : "#64748b" }}>
            All
          </button>
          {Object.entries(SKILL_META).map(([key, meta]) => (
            <button key={key} onClick={() => setFilter(key)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={{
                background: filter === key ? meta.color : meta.bg,
                color: filter === key ? "white" : meta.color,
                border: `1px solid ${meta.border}`,
              }}>
              {meta.icon} {meta.label}
            </button>
          ))}
        </div>

        {/* Path Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(path => (
            <PathCard key={path.id} path={path} onStart={(p) => {
              if (p.skill_focus === "aptitude") {
                window.location.href = createPageUrl("AptitudeCurriculum");
              } else if (p.skill_focus === "dsa" || p.skill_focus === "technical") {
                window.location.href = createPageUrl("TechnicalHub");
              } else if (p.openARIA) {
                window.location.href = createPageUrl("ARIAInterview");
              } else {
                window.location.href = createPageUrl("ARIAInterview");
              }
            }} />
          ))}
        </div>




      </div>
    </div></AuthGuard>
  );
}

export default LearningPathsInner;