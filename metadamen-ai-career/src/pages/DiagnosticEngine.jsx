import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Brain, ChevronRight, CheckCircle2, Loader2, Target } from "lucide-react";
import { createPageUrl } from "@/utils";

const DIAGNOSTIC_QUESTIONS = [
  { id: 1, skill: "dsa", text: "Rate your comfort with Arrays & Strings problems on a scale of 1-5", type: "scale" },
  { id: 2, skill: "dsa", text: "Can you implement a Binary Search Tree from scratch?", type: "yesno" },
  { id: 3, skill: "system_design", text: "Have you studied how to design scalable web systems?", type: "yesno" },
  { id: 4, skill: "system_design", text: "Rate your knowledge of databases & caching systems (1-5)", type: "scale" },
  { id: 5, skill: "communication", text: "How confident are you in explaining your projects to a recruiter? (1-5)", type: "scale" },
  { id: 6, skill: "aptitude", text: "How often do you practice quantitative aptitude problems?", type: "choice", options: ["Never", "Occasionally", "Weekly", "Daily"] },
  { id: 7, skill: "domain_knowledge", text: "Rate your core CS fundamentals (OS, DBMS, Networks) knowledge (1-5)", type: "scale" },
  { id: 8, skill: "problem_solving", text: "Have you solved 100+ coding problems on LeetCode/HackerRank?", type: "yesno" },
];

const SKILL_WEIGHTS = { dsa: 0.3, system_design: 0.2, communication: 0.15, aptitude: 0.15, domain_knowledge: 0.1, problem_solving: 0.1 };

export default function DiagnosticEngine() {
  const [step, setStep] = useState("intro"); // intro | quiz | analyzing | result
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const computeScores = () => {
    const scores = { dsa: 0, system_design: 0, communication: 0, aptitude: 0, domain_knowledge: 0, problem_solving: 0 };
    const counts = { ...scores };
    DIAGNOSTIC_QUESTIONS.forEach((q) => {
      const ans = answers[q.id];
      if (ans === undefined) return;
      let val = 0;
      if (q.type === "scale") val = (ans / 5) * 100;
      else if (q.type === "yesno") val = ans === "yes" ? 85 : 30;
      else if (q.type === "choice") {
        const idx = q.options.indexOf(ans);
        val = [10, 40, 70, 100][idx] || 0;
      }
      scores[q.skill] += val;
      counts[q.skill]++;
    });
    Object.keys(scores).forEach((k) => { if (counts[k] > 0) scores[k] = scores[k] / counts[k]; });
    const cri = Object.entries(scores).reduce((sum, [k, v]) => sum + v * (SKILL_WEIGHTS[k] || 0), 0);
    return { scores, cri: Math.round(cri) };
  };

  const handleAnswer = (val) => {
    const q = DIAGNOSTIC_QUESTIONS[currentQ];
    setAnswers((prev) => ({ ...prev, [q.id]: val }));
    if (currentQ < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentQ((prev) => prev + 1);
    } else {
      analyzeResults();
    }
  };

  const analyzeResults = async () => {
    setStep("analyzing");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2500));
    const { scores, cri } = computeScores();
    const strengths = Object.entries(scores).filter(([, v]) => v >= 70).map(([k]) => k.replace("_", " "));
    const gaps = Object.entries(scores).filter(([, v]) => v < 60).map(([k]) => k.replace("_", " "));
    setResult({ scores, cri, strengths, gaps });
    setLoading(false);
    setStep("result");
  };

  const q = DIAGNOSTIC_QUESTIONS[currentQ];
  const progress = ((currentQ) / DIAGNOSTIC_QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen p-6 flex flex-col items-center justify-center" style={{ background: "var(--surface)" }}>
      <div className="w-full max-w-2xl space-y-6">

        {step === "intro" && (
          <div className="glass rounded-3xl p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-2xl mx-auto flex items-center justify-center" style={{ background: "rgba(99,102,241,0.15)" }}>
              <Brain size={40} style={{ color: "#6366f1" }} />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text mb-3">AI Diagnostic Engine</h1>
              <p className="text-gray-400 leading-relaxed">
                8 targeted questions. 2 minutes. Get your personalized Career Readiness Index and a skill gap map tailored to your profile.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[["8", "Questions"], ["~2 min", "Duration"], ["6 Skills", "Evaluated"]].map(([v, l]) => (
                <div key={l} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xl font-bold gradient-text">{v}</p>
                  <p className="text-xs text-gray-500">{l}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setStep("quiz")}
              className="w-full py-4 rounded-2xl font-semibold text-lg transition-all hover:opacity-90 flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", color: "white" }}
            >
              <Target size={20} /> Start My Diagnosis <ChevronRight size={20} />
            </button>
          </div>
        )}

        {step === "quiz" && (
          <div className="space-y-5">
            <div className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500">Question {currentQ + 1} of {DIAGNOSTIC_QUESTIONS.length}</span>
                <span className="text-xs" style={{ color: "#6366f1" }}>{Math.round(progress)}% done</span>
              </div>
              <div className="h-1.5 rounded-full mb-4" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, background: "linear-gradient(90deg, #6366f1, #06b6d4)" }} />
              </div>
              <p className="text-lg font-medium text-white mb-2">{q.text}</p>
              <p className="text-xs text-gray-500 capitalize">Skill: {q.skill.replace("_", " ")}</p>
            </div>

            {q.type === "scale" && (
              <div className="grid grid-cols-5 gap-3">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    onClick={() => handleAnswer(n)}
                    className="py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105 glass card-hover"
                    style={{ color: "#6366f1", border: "1px solid rgba(99,102,241,0.3)" }}
                  >
                    {n}
                  </button>
                ))}
              </div>
            )}

            {q.type === "yesno" && (
              <div className="grid grid-cols-2 gap-4">
                {["yes", "no"].map((v) => (
                  <button
                    key={v}
                    onClick={() => handleAnswer(v)}
                    className="py-5 rounded-2xl font-semibold text-lg transition-all hover:scale-105 capitalize glass card-hover"
                    style={{ color: v === "yes" ? "#10b981" : "#ef4444", border: `1px solid ${v === "yes" ? "rgba(16,185,129,0.3)" : "rgba(239,68,68,0.3)"}` }}
                  >
                    {v === "yes" ? "✓ Yes" : "✗ No"}
                  </button>
                ))}
              </div>
            )}

            {q.type === "choice" && (
              <div className="grid grid-cols-2 gap-3">
                {q.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => handleAnswer(opt)}
                    className="py-4 rounded-2xl font-medium transition-all hover:scale-105 glass card-hover"
                    style={{ color: "#818cf8", border: "1px solid rgba(99,102,241,0.2)" }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {step === "analyzing" && (
          <div className="glass rounded-3xl p-12 text-center space-y-6">
            <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center pulse-ring" style={{ background: "rgba(99,102,241,0.15)" }}>
              <Brain size={40} style={{ color: "#6366f1" }} className="animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-white">AI is analyzing your profile...</h2>
            <p className="text-gray-500">Computing your CRI score and generating personalized recommendations</p>
            <Loader2 size={24} className="mx-auto animate-spin" style={{ color: "#6366f1" }} />
          </div>
        )}

        {step === "result" && result && (
          <div className="space-y-5">
            <div className="glass rounded-3xl p-8 text-center space-y-4">
              <h2 className="text-xl font-semibold text-gray-400">Your Career Readiness Index</h2>
              <div className="text-8xl font-bold gradient-text">{result.cri}</div>
              <p className="text-gray-500">out of 100</p>
              <div className="h-3 rounded-full mx-auto max-w-xs" style={{ background: "rgba(255,255,255,0.06)" }}>
                <div className="h-full rounded-full" style={{ width: `${result.cri}%`, background: "linear-gradient(90deg, #6366f1, #06b6d4)" }} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="glass rounded-2xl p-5">
                <p className="text-xs font-semibold text-green-400 mb-3 uppercase tracking-wider">✓ Strengths</p>
                <div className="space-y-2">
                  {result.strengths.length > 0 ? result.strengths.map((s) => (
                    <div key={s} className="flex items-center gap-2">
                      <CheckCircle2 size={12} style={{ color: "#10b981" }} />
                      <span className="text-sm text-gray-300 capitalize">{s}</span>
                    </div>
                  )) : <p className="text-xs text-gray-500">Keep practicing!</p>}
                </div>
              </div>
              <div className="glass rounded-2xl p-5">
                <p className="text-xs font-semibold text-red-400 mb-3 uppercase tracking-wider">⚡ Priority Gaps</p>
                <div className="space-y-2">
                  {result.gaps.map((g) => (
                    <div key={g} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: "#ef4444" }} />
                      <span className="text-sm text-gray-300 capitalize">{g}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a href={createPageUrl("LearningPaths")} className="flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", color: "white" }}>
                <ChevronRight size={16} /> View My Learning Path
              </a>
              <a href={createPageUrl("Dashboard")} className="flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold glass transition-all hover:opacity-80"
                style={{ color: "#818cf8" }}>
                Back to Dashboard
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}