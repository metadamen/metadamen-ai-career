import React, { useState } from "react";
import { Code2, Play, CheckCircle2, Clock, Zap, Filter, Brain, Star, ArrowRight, Terminal, Trophy } from "lucide-react";
import { createPageUrl } from "@/utils";
import { base44 } from "@/api/base44Client";
import AuthGuard from "@/components/auth/AuthGuard";

const CHALLENGES = [
  { id: 1, title: "Two Sum", difficulty: "Easy", topic: "Arrays", desc: "Find two numbers in an array that add up to a target.", status: "Solved", score: 95, xp: 15 },
  { id: 2, title: "Valid Parentheses", difficulty: "Easy", topic: "Stack", desc: "Determine if input string of brackets is valid.", status: "Solved", score: 88, xp: 15 },
  { id: 3, title: "Binary Search", difficulty: "Easy", topic: "Binary Search", desc: "Search a sorted array using binary search algorithm.", status: "Attempted", score: 60, xp: 15 },
  { id: 4, title: "Merge Sorted Lists", difficulty: "Easy", topic: "Linked List", desc: "Merge two sorted linked lists into one.", status: "Solved", score: 92, xp: 15 },
  { id: 5, title: "Maximum Subarray", difficulty: "Medium", topic: "DP", desc: "Find the contiguous subarray with the largest sum.", status: "Attempted", score: 55, xp: 25 },
  { id: 6, title: "LRU Cache", difficulty: "Medium", topic: "Design", desc: "Design a data structure that follows LRU cache constraints.", status: "Not Started", score: null, xp: 25 },
  { id: 7, title: "Course Schedule", difficulty: "Medium", topic: "Graph", desc: "Determine if you can finish all courses given prerequisites.", status: "Not Started", score: null, xp: 25 },
  { id: 8, title: "Serialize Binary Tree", difficulty: "Hard", topic: "Trees", desc: "Design algorithm to serialize and deserialize a binary tree.", status: "Not Started", score: null, xp: 50 },
];

const DIFF_COLORS = { Easy: { bg: "#dcfce7", text: "#16a34a", border: "#bbf7d0" }, Medium: { bg: "#fef3c7", text: "#d97706", border: "#fde68a" }, Hard: { bg: "#fee2e2", text: "#dc2626", border: "#fecaca" } };
const STATUS_CFG = { Solved: { color: "#16a34a", bg: "#dcfce7", label: "✓ Solved" }, Attempted: { color: "#d97706", bg: "#fef3c7", label: "~ Attempted" }, "Not Started": { color: "#94a3b8", bg: "#f1f5f9", label: "○ Not Started" } };

function getTemplate(title) {
  return `// ${title}
// Write your JavaScript solution below

function solution(input) {
  // Your code here
  
}

// Test your solution:
// console.log(solution(...));`;
}

function SkillLabInner() {
  const [selected, setSelected] = useState(null);
  const [code, setCode] = useState("");
  const [filterDiff, setFilterDiff] = useState("All");
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState(null);
  const [aiReview, setAiReview] = useState(null);
  const [loadingReview, setLoadingReview] = useState(false);

  const filtered = filterDiff === "All" ? CHALLENGES : CHALLENGES.filter(c => c.difficulty === filterDiff);
  const solved = CHALLENGES.filter(c => c.status === "Solved").length;

  const selectChallenge = (c) => {
    setSelected(c);
    setCode(getTemplate(c.title));
    setOutput(null);
    setAiReview(null);
  };

  const handleRun = async () => {
    setRunning(true);
    setOutput(null);
    setAiReview(null);
    await new Promise(r => setTimeout(r, 1800));
    setOutput({ passed: 4, total: 5, time: "2ms", memory: "40.2 MB" });
    setRunning(false);
  };

  const handleAIReview = async () => {
    setLoadingReview(true);
    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `You are an expert coding interviewer. Review this JavaScript solution for "${selected.title}" (${selected.difficulty} - ${selected.topic}).

Code submitted:
\`\`\`javascript
${code}
\`\`\`

Provide a concise code review (3-4 sentences max) covering:
1. Time/space complexity
2. Code quality and correctness
3. One specific improvement suggestion

Be direct and actionable.`,
    });
    setAiReview(result);
    setLoadingReview(false);
  };

  return (
    <AuthGuard><div className="min-h-screen" style={{ background: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto p-6 space-y-6">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                <Code2 size={20} color="white" />
              </div>
              <div>
                <h1 className="text-2xl font-black" style={{ color: "#1e3a5f" }}>AI Skill Lab</h1>
                <p className="text-sm" style={{ color: "#64748b" }}>Coding challenges with AI code review</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {[
              { label: "Solved", value: `${solved}/${CHALLENGES.length}`, color: "#16a34a", bg: "#dcfce7" },
              { label: "XP Earned", value: "120", color: "#f97316", bg: "#fff7ed" },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className="text-center px-4 py-2 rounded-xl" style={{ background: bg }}>
                <p className="text-lg font-black" style={{ color }}>{value}</p>
                <p className="text-xs font-medium" style={{ color }}>{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Problem List */}
          <div className="lg:col-span-4 bg-white rounded-2xl overflow-hidden shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
            <div className="p-4 border-b" style={{ borderColor: "#f1f5f9" }}>
              <p className="font-bold text-sm mb-3" style={{ color: "#1e3a5f" }}>Problems</p>
              <div className="flex items-center gap-2 flex-wrap">
                {["All", "Easy", "Medium", "Hard"].map(d => (
                  <button key={d} onClick={() => setFilterDiff(d)}
                    className="px-3 py-1 rounded-full text-xs font-semibold transition-all"
                    style={filterDiff === d
                      ? { background: d === "All" ? "#1e3a5f" : DIFF_COLORS[d]?.text, color: "white" }
                      : { background: "#f1f5f9", color: "#64748b" }}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div className="divide-y" style={{ borderColor: "#f8fafc" }}>
              {filtered.map(c => {
                const dc = DIFF_COLORS[c.difficulty];
                const sc = STATUS_CFG[c.status];
                return (
                  <div key={c.id} onClick={() => selectChallenge(c)}
                    className="p-4 cursor-pointer hover:bg-blue-50/50 transition-all"
                    style={{ background: selected?.id === c.id ? "#eff6ff" : "white", borderLeft: selected?.id === c.id ? "3px solid #2563eb" : "3px solid transparent" }}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{c.title}</p>
                      <span className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                        style={{ background: dc.bg, color: dc.text, border: `1px solid ${dc.border}` }}>{c.difficulty}</span>
                    </div>
                    <div className="flex items-center justify-between mt-1.5">
                      <span className="text-xs" style={{ color: "#94a3b8" }}>{c.topic} · +{c.xp} XP</span>
                      <span className="text-xs font-medium" style={{ color: sc.color }}>{sc.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Editor */}
          <div className="lg:col-span-8 space-y-4">
            {selected ? (
              <>
                {/* Problem header */}
                <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-lg font-black" style={{ color: "#1e3a5f" }}>{selected.title}</h2>
                      <p className="text-sm mt-1" style={{ color: "#64748b" }}>{selected.desc}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                      <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: DIFF_COLORS[selected.difficulty].bg, color: DIFF_COLORS[selected.difficulty].text }}>
                        {selected.difficulty}
                      </span>
                      <span className="text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: STATUS_CFG[selected.status].bg, color: STATUS_CFG[selected.status].color }}>
                        {selected.status}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Code editor */}
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
                  <div className="flex items-center justify-between px-5 py-3 border-b" style={{ borderColor: "#f1f5f9", background: "#f8fafc" }}>
                    <div className="flex items-center gap-2">
                      <Terminal size={14} style={{ color: "#2563eb" }} />
                      <span className="text-xs font-semibold" style={{ color: "#475569" }}>JavaScript</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={handleAIReview} disabled={loadingReview || !code.trim()}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-40"
                        style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
                        {loadingReview ? <Zap size={11} className="animate-pulse" /> : <Brain size={11} />}
                        AI Review
                      </button>
                      <button onClick={handleRun} disabled={running}
                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition-all disabled:opacity-40"
                        style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)" }}>
                        {running ? <><Zap size={11} className="animate-spin" /> Running...</> : <><Play size={11} /> Run</>}
                      </button>
                    </div>
                  </div>
                  <textarea value={code} onChange={e => setCode(e.target.value)}
                    className="w-full p-5 font-mono text-sm resize-none focus:outline-none"
                    style={{ background: "#1e293b", color: "#e2e8f0", minHeight: "280px", caretColor: "#f97316" }}
                    spellCheck={false} />
                </div>

                {/* Output */}
                {output && (
                  <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
                    <div className="flex items-center justify-between mb-3">
                      <p className="font-bold text-sm" style={{ color: "#1e3a5f" }}>Test Results</p>
                      <div className="flex items-center gap-3 text-xs" style={{ color: "#64748b" }}>
                        <span className="flex items-center gap-1"><Clock size={10} />{output.time}</span>
                        <span>{output.memory}</span>
                        <span className="font-bold" style={{ color: output.passed === output.total ? "#16a34a" : "#d97706" }}>
                          {output.passed}/{output.total} Passed
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-1.5 mb-4">
                      {Array.from({ length: output.total }).map((_, i) => (
                        <div key={i} className="h-2.5 flex-1 rounded-full" style={{ background: i < output.passed ? "#22c55e" : "#ef4444" }} />
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Review */}
                {aiReview && (
                  <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #bfdbfe" }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Brain size={16} style={{ color: "#2563eb" }} />
                      <p className="font-bold text-sm" style={{ color: "#1e3a5f" }}>AI Code Review</p>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "#475569" }}>{aiReview}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white rounded-2xl p-16 text-center shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
                <div className="text-6xl mb-4">💻</div>
                <h3 className="text-lg font-bold mb-2" style={{ color: "#1e3a5f" }}>Select a Challenge</h3>
                <p className="text-sm mb-6" style={{ color: "#64748b" }}>Pick a problem from the list to open the AI-powered code editor</p>
                <div className="flex justify-center gap-4">
                  {["Easy", "Medium", "Hard"].map(d => (
                    <div key={d} className="px-4 py-2 rounded-xl text-xs font-semibold"
                      style={{ background: DIFF_COLORS[d].bg, color: DIFF_COLORS[d].text }}>
                      {CHALLENGES.filter(c => c.difficulty === d).length} {d}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div></AuthGuard>
  );
}

export default SkillLabInner;