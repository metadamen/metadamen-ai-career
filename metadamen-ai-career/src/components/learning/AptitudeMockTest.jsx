import React, { useState, useEffect, useRef } from "react";
import { Clock, RotateCcw, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { getAIQuestions, validateQuestion } from "@/components/learning/AIQuestionEngine";
import confetti from "canvas-confetti";

// Company metadata for each mock test
const COMPANY_META = {
  set1: {
    companies: ["Wipro", "Infosys", "Capgemini"],
    tags: ["Wipro Pattern", "Infosys Pattern", "Capgemini Pattern"],
  },
  set2: {
    companies: ["Accenture", "Cognizant", "HCL", "IBM"],
    tags: ["Accenture Pattern", "Cognizant Pattern", "HCL Pattern", "IBM Pattern"],
  },
  set3: {
    companies: ["TCS", "Cisco", "Oracle", "JP Morgan", "Infosys NQT"],
    tags: ["TCS NQT Pattern", "Cisco Pattern", "Oracle Pattern", "JP Morgan Pattern"],
  },
};

const REQUIRED_QUESTIONS = 20;

async function generateMockQuestions(test) {
  const meta = COMPANY_META[test.id] || COMPANY_META.set1;
  const companiesList = meta.companies.join(", ");
  const topic = `Advanced Aptitude Mock Test — ${companiesList} campus placement patterns — Topics: Number System, Percentages, Profit/Loss, Time & Work, Speed & Distance, Ratio & Proportion, Simple & Compound Interest, Permutations & Combinations, Probability, Logical Reasoning, Data Interpretation`;

  // Use the validated engine with retry — always request exactly 20
  const questions = await getAIQuestions(topic, "mock", REQUIRED_QUESTIONS, "Mixed", [], true);

  // Tag each question with a source company
  return questions.map((q, i) => ({
    ...q,
    source: q.source || meta.companies[i % meta.companies.length],
  }));
}

export default function AptitudeMockTest({ test, onComplete, onClose, existingScore }) {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(test.duration * 60);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);
  const [saving, setSaving] = useState(false);
  const [questions, setQuestions] = useState(null);
  const [loadingQuestions, setLoadingQuestions] = useState(false);
  const timerRef = useRef(null);

  // Always use AI-generated questions; fall back to test.questions only if null
  const activeQuestions = (questions && questions.length > 0) ? questions : test.questions;

  // Load fresh AI questions when user clicks Start
  const loadQuestions = async () => {
    setLoadingQuestions(true);
    const qs = await generateMockQuestions(test);
    setQuestions(qs);
    setLoadingQuestions(false);
  };

  useEffect(() => {
    if (started && !submitted) {
      timerRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            handleSubmit(true);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [started, submitted]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleSubmit = async (autoSubmit = false) => {
    clearInterval(timerRef.current);
    // Validated scoring: compare selected index against stored correct answer index
    const correct = activeQuestions.filter((q, i) => {
      const selected = answers[i];
      const correctIdx = Math.round(Number(q.answer));
      return selected !== undefined && selected === correctIdx;
    }).length;
    const pct = Math.round((correct / activeQuestions.length) * 100);
    setScore({ correct, total: activeQuestions.length, pct });
    setSubmitted(true);

    // 🎉 Confetti on pass
    if (pct >= test.passingScore) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 }, colors: ["#f97316", "#2563eb", "#f59e0b", "#16a34a"] });
      setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 } }), 600);
    }

    // Save score to CRIReport
    setSaving(true);
    try {
      let userId = null;
      try { const raw = localStorage.getItem("auth_user"); if (raw) { const u = JSON.parse(raw); userId = u.user_id || u.email; } } catch (_) {}
      if (userId) {
        const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
        const update = {
          [`aptitude_mock_scores.${test.id}`]: pct,
          [`aptitude_mock_attempts.${test.id}`]: (reports[0]?.aptitude_mock_attempts?.[test.id] || 0) + 1,
        };
        // Check if all 3 tests now qualify
        const allScores = {
          ...(reports[0]?.aptitude_mock_scores || {}),
          [test.id]: pct,
        };
        const set1 = allScores.set1 || 0;
        const set2 = allScores.set2 || 0;
        const set3 = allScores.set3 || 0;
        const qualified = set1 >= 88 && set2 >= 88 && set3 >= 88;
        if (qualified && !reports[0]?.aptitude_module_qualified) {
          update.aptitude_module_qualified = true;
          update.aptitude_star_earned_date = new Date().toISOString().split("T")[0];
        }

        if (reports.length > 0) {
          const report = reports[0];
          const newScores = { ...(report.aptitude_mock_scores || {}), [test.id]: pct };
          const newAttempts = { ...(report.aptitude_mock_attempts || {}), [test.id]: (report.aptitude_mock_attempts?.[test.id] || 0) + 1 };

          const updatePayload = {
            aptitude_mock_scores: newScores,
            aptitude_mock_attempts: newAttempts,
          };

          // If all 3 mocks qualified for the first time, award star + boost CRI
          if (qualified && !report.aptitude_module_qualified) {
            updatePayload.aptitude_module_qualified = true;
            updatePayload.aptitude_star_earned_date = new Date().toISOString().split("T")[0];
            // Boost aptitude_score to reflect mock mastery (cap at 95)
            const boostedAptitude = Math.min(95, Math.max(report.aptitude_score || 0, 88));
            updatePayload.aptitude_score = boostedAptitude;
            // Recalculate overall_cri
            const newOverall = Math.round(
              (boostedAptitude +
               (report.technical_score || 0) +
               (report.communication_score || 0) +
               (report.behavioral_score || 0)) / 4
            );
            updatePayload.overall_cri = newOverall;
          }

          await base44.entities.CRIReport.update(report.id, updatePayload);
        } else {
          await base44.entities.CRIReport.create({
            user_id: userId,
            overall_cri: 0,
            aptitude_mock_scores: { [test.id]: pct },
            aptitude_mock_attempts: { [test.id]: 1 },
          });
        }
        onComplete && onComplete({ testId: test.id, score: pct, qualified });
      }
    } catch (_) {}
    setSaving(false);
  };



  // Pre-start screen
  if (!started) {
    const meta = COMPANY_META[test.id] || COMPANY_META.set1;
    return (
      <div className="rounded-2xl p-8 text-center space-y-5" style={{ background: "white", border: "1px solid #e2e8f0" }}>
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto text-3xl"
          style={{ background: "linear-gradient(135deg, #fff7ed, #eff6ff)", border: "2px solid #fed7aa" }}>
          📝
        </div>
        <div>
          <h2 className="text-xl font-black" style={{ color: "#1e3a5f" }}>{test.label}</h2>
          <p className="text-sm mt-1" style={{ color: "#64748b" }}>{test.company}</p>
          <div className="flex flex-wrap justify-center gap-1.5 mt-2">
            {meta.companies.map(c => (
              <span key={c} className="text-xs px-2 py-0.5 rounded-full font-semibold"
                style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: "Questions", value: `${test.totalQuestions}`, icon: "❓" },
            { label: "Duration", value: `${test.duration} min`, icon: "⏱️" },
            { label: "Pass Score", value: `${test.passingScore}%`, icon: "🎯" },
          ].map(({ label, value, icon }) => (
            <div key={label} className="rounded-xl p-3 text-center" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
              <p className="text-xl">{icon}</p>
              <p className="font-black text-base mt-1" style={{ color: "#1e3a5f" }}>{value}</p>
              <p className="text-xs" style={{ color: "#94a3b8" }}>{label}</p>
            </div>
          ))}
        </div>

        <div className="px-4 py-3 rounded-xl text-xs text-left space-y-1"
          style={{ background: "#eff6ff", border: "1px solid #bfdbfe" }}>
          <p className="font-bold" style={{ color: "#2563eb" }}>🤖 AI-Powered Fresh Questions</p>
          <p style={{ color: "#1e40af" }}>Questions are generated fresh by AI on every attempt — based on real {meta.companies.join(", ")} campus placement patterns. No two attempts are the same.</p>
        </div>

        {existingScore !== undefined && (
          <div className="px-4 py-3 rounded-xl text-sm font-semibold"
            style={{ background: existingScore >= 88 ? "#dcfce7" : "#fff7ed", color: existingScore >= 88 ? "#16a34a" : "#f97316" }}>
            Previous Best: {existingScore}% {existingScore >= 88 ? "✅ Qualified" : "— Try to score ≥88%"}
          </div>
        )}
        <div className="px-4 py-3 rounded-xl text-xs text-left space-y-1"
          style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
          <p className="font-bold" style={{ color: "#f97316" }}>⚠️ Important Rules:</p>
          <p style={{ color: "#92400e" }}>• No instant feedback — scores save after submission</p>
          <p style={{ color: "#92400e" }}>• Timer auto-submits when time runs out</p>
          <p style={{ color: "#92400e" }}>• Score reflects in your Career Orbit dashboard</p>
        </div>

        {loadingQuestions ? (
          <div className="flex flex-col items-center gap-2 py-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
              style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
              <Loader2 size={14} className="animate-spin" />
              AI is generating fresh {meta.companies.join("/")} questions...
            </div>
            <p className="text-xs" style={{ color: "#94a3b8" }}>This takes 5–10 seconds. Each attempt gets unique questions.</p>
          </div>
        ) : (
          <div className="flex gap-3">
            <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold"
              style={{ background: "#f1f5f9", color: "#64748b" }}>
              Cancel
            </button>
            <button onClick={async () => { await loadQuestions(); setStarted(true); }}
              className="flex-1 py-3 rounded-xl text-sm font-black text-white"
              style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
              Start Mock Test →
            </button>
          </div>
        )}
      </div>
    );
  }

  // Results screen
  if (submitted) {
    const passed = score.pct >= test.passingScore;
    return (
      <div className="rounded-2xl p-6 space-y-5" style={{ background: "white", border: "1px solid #e2e8f0" }}>
        <div className="text-center space-y-3">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto text-4xl"
            style={{ background: passed ? "#dcfce7" : "#fff7ed" }}>
            {passed ? "🏆" : "📚"}
          </div>
          <h2 className="text-xl font-black" style={{ color: "#1e3a5f" }}>
            {passed ? "Excellent! Test Passed!" : "Keep Practicing!"}
          </h2>
          <div className="text-5xl font-black" style={{ color: passed ? "#16a34a" : "#f97316" }}>
            {score.pct}%
          </div>
          <p className="text-sm" style={{ color: "#64748b" }}>{score.correct} out of {score.total} correct</p>
          {passed ? (
            <div className="px-4 py-3 rounded-xl text-sm font-semibold"
              style={{ background: "#dcfce7", color: "#16a34a", border: "1px solid #86efac" }}>
              ✅ You've qualified this mock test! Score saved to your Career Orbit.
            </div>
          ) : (
            <div className="px-4 py-3 rounded-xl text-sm"
              style={{ background: "#fff7ed", color: "#92400e", border: "1px solid #fed7aa" }}>
              Score ≥88% needed to qualify. Review the topics and try again!
            </div>
          )}
          {saving && <p className="text-xs" style={{ color: "#94a3b8" }}>Saving your score...</p>}
        </div>
        {/* Answer review with correct answers shown */}
        <div className="space-y-3 max-h-80 overflow-y-auto">
          <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#94a3b8" }}>Answer Review</p>
          {activeQuestions.map((q, qi) => {
            const correctIdx = Math.round(Number(q.answer));
            const selectedIdx = answers[qi];
            const isCorrect = selectedIdx !== undefined && selectedIdx === correctIdx;
            const notAnswered = selectedIdx === undefined;
            return (
              <div key={qi} className="rounded-xl p-3 space-y-1"
                style={{ background: isCorrect ? "#f0fdf4" : notAnswered ? "#f8fafc" : "#fef2f2", border: `1px solid ${isCorrect ? "#86efac" : notAnswered ? "#e2e8f0" : "#fecaca"}` }}>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-semibold flex-1" style={{ color: "#1e3a5f" }}>{qi + 1}. {q.q}</p>
                  {q.source && (
                    <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0"
                      style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
                      {q.source}
                    </span>
                  )}
                </div>
                <p className="text-xs font-bold" style={{ color: isCorrect ? "#16a34a" : "#dc2626" }}>
                  {notAnswered ? "⏭️ Not answered" : isCorrect ? `✅ Your answer: ${q.options[selectedIdx]}` : `❌ Your answer: ${q.options[selectedIdx]}`}
                </p>
                {!isCorrect && (
                  <p className="text-xs font-semibold" style={{ color: "#16a34a" }}>
                    ✓ Correct answer: {q.options[correctIdx]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold"
            style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
            Back to Curriculum
          </button>
          <button onClick={() => { setStarted(false); setSubmitted(false); setAnswers({}); setTimeLeft(test.duration * 60); setScore(null); setQuestions(null); }}
            className="flex-1 py-3 rounded-xl text-sm font-black text-white flex items-center justify-center gap-1"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
            <RotateCcw size={14} /> Retry (New Questions)
          </button>
        </div>
      </div>
    );
  }

  // Active test
  const answered = Object.keys(answers).length;
  const timerWarning = timeLeft < 120;
  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: "1px solid #e2e8f0", background: "white" }}>
      {/* Sticky header */}
      <div className="sticky top-0 z-10 px-5 py-3 flex items-center justify-between"
        style={{ background: timerWarning ? "#fef2f2" : "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
        <div>
          <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>{test.label}</p>
          <p className="text-xs" style={{ color: "#94a3b8" }}>{answered}/{activeQuestions.length} answered</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl font-black text-sm"
          style={{ background: timerWarning ? "#dc2626" : "#1e3a5f", color: "white" }}>
          <Clock size={13} />
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Questions */}
      <div className="p-5 space-y-5 overflow-y-auto" style={{ maxHeight: "60vh" }}>
        {activeQuestions.map((q, qi) => (
          <div key={qi} className="rounded-xl p-4 space-y-3" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-semibold flex-1" style={{ color: "#1e3a5f" }}>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-black mr-2 text-white flex-shrink-0"
                  style={{ background: answers[qi] !== undefined ? "#16a34a" : "#94a3b8" }}>
                  {qi + 1}
                </span>
                {q.q}
              </p>
              {q.source && (
                <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0 mt-0.5"
                  style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
                  {q.source}
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options.map((opt, oi) => {
                const isSelected = answers[qi] === oi;
                return (
                  <button key={oi} onClick={() => setAnswers(a => ({ ...a, [qi]: oi }))}
                    className="text-left px-3 py-2 rounded-lg text-xs font-medium transition-all"
                    style={{
                      background: isSelected ? "#eff6ff" : "white",
                      border: `1.5px solid ${isSelected ? "#2563eb" : "#e2e8f0"}`,
                      color: isSelected ? "#2563eb" : "#475569",
                    }}>
                    {String.fromCharCode(65 + oi)}. {opt}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-5 py-4 flex items-center justify-between gap-4" style={{ borderTop: "1px solid #e2e8f0" }}>
        <div className="text-xs" style={{ color: "#94a3b8" }}>
          {activeQuestions.length - answered} questions remaining
        </div>
        <button onClick={() => handleSubmit(false)}
          className="px-6 py-2.5 rounded-xl text-sm font-black text-white transition-all hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
          Submit Test →
        </button>
      </div>
    </div>
  );
}
