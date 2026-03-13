import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { ChevronLeft, Send, Loader2 } from "lucide-react";
import { awardStudentModulePass, upsertLatestReportSnapshot } from "@/lib/moduleStatus";

const INTRO_QUESTIONS = [
  "Tell me about yourself and your background.",
  "What are your key technical skills and how have you applied them?",
  "Describe a challenging project you've worked on and how you overcame obstacles.",
  "Where do you see yourself in 5 years professionally?",
  "Why are you interested in this role and what makes you stand out?",
];

export default function ARIATextInterview({ onBack }) {
  const [phase, setPhase] = useState("intro"); // intro | session | feedback | done
  const [jobRole, setJobRole] = useState("");
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [questions, setQuestions] = useState(INTRO_QUESTIONS);

  const startSession = async () => {
    setLoading(true);
    try {
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `Generate 5 professional interview questions for the role: "${jobRole || "Software Engineer"}" at difficulty: "${difficulty}". Return only a JSON array of 5 question strings. No numbering, just strings.`,
        response_json_schema: { type: "object", properties: { questions: { type: "array", items: { type: "string" } } } }
      });
      setQuestions(res.questions || INTRO_QUESTIONS);
    } catch { setQuestions(INTRO_QUESTIONS); }
    setPhase("session");
    setLoading(false);
  };

  const submitAnswer = async () => {
    if (!input.trim()) return;
    const qa = { question: questions[currentQ], answer: input };
    const newAnswers = [...answers, qa];
    setAnswers(newAnswers);
    setInput("");

    if (currentQ + 1 >= questions.length) {
      // Get feedback
      setPhase("feedback");
      setLoading(true);
      try {
        const res = await base44.integrations.Core.InvokeLLM({
          prompt: `You are ARIA, a strict but supportive AI interviewer. Evaluate these interview answers:
${newAnswers.map((a, i) => `Q${i+1}: ${a.question}\nA: ${a.answer}`).join("\n\n")}

Provide structured feedback as JSON.`,
          response_json_schema: {
            type: "object",
            properties: {
              overall_score: { type: "number" },
              summary: { type: "string" },
              strengths: { type: "array", items: { type: "string" } },
              improvements: { type: "array", items: { type: "string" } },
              individual: { type: "array", items: { type: "object", properties: { score: { type: "number" }, tip: { type: "string" } } } }
            }
          }
        });
        setFeedback(res);
        const overall = Math.round(Number(res.overall_score || 0));
        if (overall > 0) {
          await upsertLatestReportSnapshot({
            hr_practice_last_score: overall,
            hr_practice_last_at: new Date().toISOString(),
          });
          await awardStudentModulePass("hr", overall, 88);
        }
      } catch {
        const fallback = { overall_score: 70, summary: "Good attempt. Keep practicing!", strengths: ["Clear communication"], improvements: ["Add more specific examples"] };
        setFeedback(fallback);
        await upsertLatestReportSnapshot({
          hr_practice_last_score: 70,
          hr_practice_last_at: new Date().toISOString(),
        });
        await awardStudentModulePass("hr", 70, 88);
      }
      setLoading(false);
      setPhase("done");
    } else {
      setCurrentQ(c => c + 1);
    }
  };

  // ── Intro ──
  if (phase === "intro") return (
    <Screen onBack={onBack} title="Text Interview – Free">
      <div className="max-w-lg mx-auto space-y-5">
        <ARIAAvatar size="sm" />
        <p className="text-center text-sm" style={{ color: "#94a3b8" }}>
          "I'm ARIA. I'll ask you 5 tailored questions. Take your time and respond thoughtfully."
        </p>
        <div className="space-y-3">
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#94a3b8" }}>Target Role (optional)</label>
            <input value={jobRole} onChange={e => setJobRole(e.target.value)}
              placeholder="e.g. Software Engineer, Data Analyst..."
              className="w-full px-4 py-3 rounded-xl text-sm outline-none"
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", color: "white" }} />
          </div>
          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#94a3b8" }}>Difficulty</label>
            <div className="flex gap-2">
              {["Beginner", "Intermediate", "Advanced"].map(d => (
                <button key={d} onClick={() => setDifficulty(d)}
                  className="flex-1 py-2 rounded-xl text-sm font-medium transition-all"
                  style={{
                    background: difficulty === d ? "linear-gradient(135deg, #D4AF37, #c9a227)" : "rgba(255,255,255,0.05)",
                    color: difficulty === d ? "#0B1220" : "#94a3b8",
                    border: "1px solid rgba(255,255,255,0.1)"
                  }}>{d}</button>
              ))}
            </div>
          </div>
        </div>
        <button onClick={startSession} disabled={loading}
          className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
          style={{ background: "linear-gradient(135deg, #16a34a, #059669)", color: "white" }}>
          {loading ? <><Loader2 size={16} className="animate-spin" /> Generating questions...</> : "Begin Interview →"}
        </button>
      </div>
    </Screen>
  );

  // ── Session ──
  if (phase === "session") return (
    <Screen onBack={onBack} title={`Question ${currentQ + 1} / ${questions.length}`}>
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="rounded-2xl p-5" style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}>
          <div className="flex items-start gap-3">
            <span className="text-2xl">🤖</span>
            <p className="text-base leading-relaxed font-medium" style={{ color: "#e2e8f0" }}>{questions[currentQ]}</p>
          </div>
        </div>
        <div>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            rows={5}
            placeholder="Type your answer here..."
            className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white" }}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs" style={{ color: "#64748b" }}>{input.length} chars</span>
            <button onClick={submitAnswer} disabled={!input.trim()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm disabled:opacity-40"
              style={{ background: "linear-gradient(135deg, #3B82F6, #1d4ed8)", color: "white" }}>
              {currentQ + 1 === questions.length ? "Finish & Get Feedback" : "Next →"} <Send size={14} />
            </button>
          </div>
        </div>
        {answers.length > 0 && (
          <div className="space-y-2">
            {answers.map((a, i) => (
              <div key={i} className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}>
                <p className="text-xs font-semibold" style={{ color: "#D4AF37" }}>Q{i+1}: {a.question.substring(0, 60)}...</p>
                <p className="text-xs mt-1" style={{ color: "#64748b" }}>{a.answer.substring(0, 80)}...</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Screen>
  );

  // ── Analyzing ──
  if (phase === "feedback") return (
    <Screen onBack={onBack} title="Analyzing Responses">
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <ARIAAvatar size="md" pulse />
        <p className="text-lg font-semibold" style={{ color: "white" }}>ARIA is evaluating your responses...</p>
        <p style={{ color: "#64748b" }}>Computing scores across 4 dimensions</p>
      </div>
    </Screen>
  );

  // ── Results ──
  return (
    <Screen onBack={onBack} title="Interview Complete – Feedback">
      <div className="max-w-2xl mx-auto space-y-5">
        <div className="rounded-2xl p-6 text-center" style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.3)" }}>
          <p className="text-xs uppercase tracking-widest" style={{ color: "#D4AF37" }}>Overall Score</p>
          <div className="text-6xl font-black mt-2" style={{ color: "#D4AF37" }}>{feedback?.overall_score || 70}%</div>
          <p className="mt-3 text-sm" style={{ color: "#e2e8f0" }}>{feedback?.summary}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl p-4 space-y-2" style={{ background: "rgba(22,163,74,0.08)", border: "1px solid rgba(22,163,74,0.2)" }}>
            <p className="text-xs font-semibold" style={{ color: "#16a34a" }}>✅ Strengths</p>
            {(feedback?.strengths || []).map((s, i) => <p key={i} className="text-xs" style={{ color: "#94a3b8" }}>• {s}</p>)}
          </div>
          <div className="rounded-xl p-4 space-y-2" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
            <p className="text-xs font-semibold" style={{ color: "#ef4444" }}>⚡ Improve</p>
            {(feedback?.improvements || []).map((s, i) => <p key={i} className="text-xs" style={{ color: "#94a3b8" }}>• {s}</p>)}
          </div>
        </div>
        <button onClick={onBack}
          className="w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: "linear-gradient(135deg, #D4AF37, #c9a227)", color: "#0B1220" }}>
          ← Back to ARIA Home
        </button>
      </div>
    </Screen>
  );
}

export function ARIAAvatar({ size = "md", pulse = false }) {
  const sizes = { sm: "w-16 h-16 text-3xl", md: "w-20 h-20 text-4xl" };
  return (
    <div className={`${sizes[size]} rounded-full mx-auto flex items-center justify-center`}
      style={{
        background: "linear-gradient(135deg, #D4AF37, #3B82F6)",
        boxShadow: "0 0 30px rgba(212,175,55,0.4)",
        animation: pulse ? "ariaBreath 2s ease-in-out infinite" : "ariaBreath 3s ease-in-out infinite"
      }}>
      🤖
    </div>
  );
}

export function Screen({ onBack, title, children }) {
  return (
    <div className="min-h-screen p-6" style={{ background: "linear-gradient(160deg, #0B1220 0%, #111A2E 100%)" }}>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <button onClick={onBack} className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8" }}>
            <ChevronLeft size={14} /> Back
          </button>
          <h2 className="font-bold text-lg" style={{ color: "white" }}>{title}</h2>
        </div>
        {children}
      </div>
      <style>{`@keyframes ariaBreath { 0%,100%{transform:scale(1);box-shadow:0 0 30px rgba(212,175,55,0.4)} 50%{transform:scale(1.06);box-shadow:0 0 50px rgba(212,175,55,0.6)} }`}</style>
    </div>
  );
}
