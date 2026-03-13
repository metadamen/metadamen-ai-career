import React, { useState } from "react";
import { ChevronLeft, TrendingUp, Users, BarChart3, Download } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from "recharts";
import { createPageUrl } from "@/utils";
import AuthGuard from "@/components/auth/AuthGuard";

const CRI_HISTORY = [
  { month: "Sep", cri: 42 }, { month: "Oct", cri: 48 }, { month: "Nov", cri: 53 },
  { month: "Dec", cri: 58 }, { month: "Jan", cri: 63 }, { month: "Feb", cri: 67 },
];

const SKILL_PROGRESS = [
  { skill: "DSA", score: 72, prev: 58 },
  { skill: "System Design", score: 45, prev: 30 },
  { skill: "Communication", score: 68, prev: 61 },
  { skill: "Aptitude", score: 80, prev: 72 },
  { skill: "Domain", score: 55, prev: 45 },
  { skill: "Problem Solving", score: 70, prev: 60 },
];

const WEEKLY_ACTIVITY = [
  { day: "Mon", problems: 4, sessions: 1 }, { day: "Tue", problems: 7, sessions: 0 },
  { day: "Wed", problems: 3, sessions: 2 }, { day: "Thu", problems: 5, sessions: 1 },
  { day: "Fri", problems: 8, sessions: 1 }, { day: "Sat", problems: 12, sessions: 0 },
  { day: "Sun", problems: 2, sessions: 1 },
];

const CHART_TOOLTIP_STYLE = {
  contentStyle: { background: "#1e1e35", border: "1px solid rgba(99,102,241,0.3)", borderRadius: "10px", color: "#f0f0ff" },
  labelStyle: { color: "#818cf8" }
};

function AnalyticsInner() {
  const [tab, setTab] = useState("personal"); // personal | college

  return (
    <AuthGuard><div className="min-h-screen p-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center gap-4">
          <a href={createPageUrl("Dashboard")} className="p-2 rounded-xl glass hover:bg-white/5 transition-colors">
            <ChevronLeft size={18} style={{ color: "#818cf8" }} />
          </a>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <BarChart3 size={20} style={{ color: "#ef4444" }} /> Analytics & Reports
            </h1>
            <p className="text-xs text-gray-500">Track your growth and placement readiness</p>
          </div>
          <div className="glass rounded-xl p-1 flex gap-1">
            {["personal", "college"].map((t) => (
              <button key={t} onClick={() => setTab(t)} className="px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all"
                style={{ background: tab === t ? "#6366f1" : "transparent", color: tab === t ? "white" : "#8b8bac" }}>
                {t === "college" ? "🏫 College View" : "👤 My Progress"}
              </button>
            ))}
          </div>
        </div>

        {tab === "personal" && (
          <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Current CRI", value: "67", sub: "↑ 25 pts growth", color: "#6366f1" },
                { label: "Problems Solved", value: "127", sub: "127/500 target", color: "#06b6d4" },
                { label: "Mock Interviews", value: "18", sub: "Avg: 71% score", color: "#a855f7" },
                { label: "Study Streak", value: "12d", sub: "Personal best: 18d", color: "#f59e0b" },
              ].map(({ label, value, sub, color }) => (
                <div key={label} className="glass rounded-2xl p-5">
                  <p className="text-xs text-gray-500 mb-1">{label}</p>
                  <p className="text-2xl font-bold" style={{ color }}>{value}</p>
                  <p className="text-xs text-gray-500 mt-1">{sub}</p>
                </div>
              ))}
            </div>

            {/* CRI Trend */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-white flex items-center gap-2"><TrendingUp size={16} style={{ color: "#6366f1" }} /> CRI Growth Over Time</h2>
                <span className="text-xs text-green-400">+25 points in 6 months</span>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={CRI_HISTORY}>
                  <defs>
                    <linearGradient id="criGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" tick={{ fill: "#8b8bac", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: "#8b8bac", fontSize: 11 }} axisLine={false} tickLine={false} domain={[30, 100]} />
                  <Tooltip {...CHART_TOOLTIP_STYLE} />
                  <Area type="monotone" dataKey="cri" stroke="#6366f1" strokeWidth={2} fill="url(#criGrad2)" dot={{ fill: "#6366f1", r: 4 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Skill Progress */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-white">Skill-by-Skill Progress</h2>
              <div className="space-y-4">
                {SKILL_PROGRESS.map(({ skill, score, prev }) => (
                  <div key={skill}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-400">{skill}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-gray-600">was {prev}%</span>
                        <span className="font-semibold" style={{ color: score >= 70 ? "#10b981" : score >= 50 ? "#f59e0b" : "#ef4444" }}>{score}%</span>
                        <span className="text-xs text-green-400">+{score - prev}%</span>
                      </div>
                    </div>
                    <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${score}%`, background: score >= 70 ? "linear-gradient(90deg, #10b981, #06b6d4)" : score >= 50 ? "linear-gradient(90deg, #f59e0b, #fb923c)" : "linear-gradient(90deg, #ef4444, #f97316)" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Activity */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-white">Weekly Activity</h2>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={WEEKLY_ACTIVITY} barGap={4}>
                  <XAxis dataKey="day" tick={{ fill: "#8b8bac", fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip {...CHART_TOOLTIP_STYLE} />
                  <Bar dataKey="problems" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={30}>
                    {WEEKLY_ACTIVITY.map((_, i) => <Cell key={i} fill={i === 5 ? "#06b6d4" : "#6366f1"} fillOpacity={i === 5 ? 1 : 0.7} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {tab === "college" && (
          <div className="space-y-6">
            <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.15), rgba(6,182,212,0.1))", border: "1px solid rgba(99,102,241,0.2)" }}>
              <span className="text-4xl">🏫</span>
              <div>
                <h2 className="font-semibold text-white">BITS Pilani — Batch Analytics</h2>
                <p className="text-sm text-gray-400">2025 Placement Season · CSE Branch · 120 students</p>
              </div>
              <button className="ml-auto flex items-center gap-2 px-4 py-2 rounded-xl text-sm glass hover:bg-white/10 transition-all" style={{ color: "#818cf8" }}>
                <Download size={14} /> Export Report
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Avg CRI Score", value: "58.4", color: "#6366f1" },
                { label: "Hire Ready", value: "23", sub: "19.2% of batch", color: "#10b981" },
                { label: "Near Ready", value: "41", sub: "34.2% of batch", color: "#f59e0b" },
                { label: "Active Students", value: "98", sub: "81.7% engaged", color: "#06b6d4" },
              ].map(({ label, value, sub, color }) => (
                <div key={label} className="glass rounded-2xl p-5">
                  <p className="text-xs text-gray-500 mb-1">{label}</p>
                  <p className="text-2xl font-bold" style={{ color }}>{value}</p>
                  {sub && <p className="text-xs text-gray-500 mt-1">{sub}</p>}
                </div>
              ))}
            </div>

            {/* Skill Heatmap */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-white">Batch Skill Gap Heatmap</h2>
              <div className="space-y-3">
                {[
                  { skill: "DSA", avg: 61, critical: 18 },
                  { skill: "System Design", avg: 38, critical: 47 },
                  { skill: "Communication", avg: 55, critical: 29 },
                  { skill: "Aptitude", avg: 72, critical: 12 },
                  { skill: "Domain Knowledge", avg: 48, critical: 35 },
                  { skill: "Problem Solving", avg: 57, critical: 24 },
                ].map(({ skill, avg, critical }) => (
                  <div key={skill} className="flex items-center gap-4">
                    <span className="text-sm text-gray-400 w-36">{skill}</span>
                    <div className="flex-1 h-3 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <div className="h-full rounded-full" style={{ width: `${avg}%`, background: avg >= 65 ? "#10b981" : avg >= 50 ? "#f59e0b" : "#ef4444" }} />
                    </div>
                    <span className="text-sm font-medium w-10 text-right" style={{ color: avg >= 65 ? "#10b981" : avg >= 50 ? "#f59e0b" : "#ef4444" }}>{avg}%</span>
                    <span className="text-xs w-28 text-right" style={{ color: "#ef4444" }}>{critical} critical</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Readiness Distribution */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-white">Placement Readiness Distribution</h2>
              <div className="grid grid-cols-4 gap-4">
                {[
                  { label: "Not Ready", count: 18, pct: 15, color: "#ef4444" },
                  { label: "Developing", count: 38, pct: 32, color: "#f59e0b" },
                  { label: "Near Ready", count: 41, pct: 34, color: "#6366f1" },
                  { label: "Hire Ready", count: 23, pct: 19, color: "#10b981" },
                ].map(({ label, count, pct, color }) => (
                  <div key={label} className="rounded-2xl p-4 text-center" style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                    <p className="text-3xl font-bold" style={{ color }}>{count}</p>
                    <p className="text-xs text-gray-400 mt-1">{label}</p>
                    <p className="text-xs mt-0.5" style={{ color }}>{pct}%</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div></AuthGuard>
  );
}

export default AnalyticsInner;