import React, { useState, useEffect } from "react";
import { BookOpen, CheckCircle2, ArrowRight, Lock, Play, ChevronDown, ChevronUp, RotateCcw, Code2, Loader2, Sparkles } from "lucide-react";
import AuthGuard from "@/components/auth/AuthGuard";
import { useAIQuestions, getTopicKey } from "./AIQuestionEngine";
import { base44 } from "@/api/base44Client";
import { getStoredAuthEmail, getStoredAuthUserId } from "@/lib/studentAuth";
import confetti from "canvas-confetti";

const TECH_MODULE_IDS = ["dsa", "cn", "os", "dbms", "sql", "c", "oop"];

const COLOR = "#2563eb";
const BG = "#eff6ff";
const BORDER = "#bfdbfe";

function AIQuizBlock({ subject, topicName, difficulty, fallbackQuestions, onComplete, refreshKey = 0 }) {
  const topicKey = getTopicKey(subject, topicName);
  const { questions, loading, error } = useAIQuestions(topicKey, "practice", Math.max(fallbackQuestions.length, 5), difficulty, fallbackQuestions, refreshKey);

  if (loading) return (
    <div className="flex flex-col items-center gap-3 py-10">
      <div className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold"
        style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
        <Loader2 size={14} className="animate-spin" />
        AI is generating fresh questions for <strong>{topicName}</strong>...
      </div>
      <p className="text-xs" style={{ color: "#94a3b8" }}>This may take 5–10 seconds</p>
    </div>
  );

  if (error) return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
        style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>
        ⚠️ Could not load AI questions. Showing practice questions instead.
      </div>
      <QuizBlock questions={fallbackQuestions} onComplete={onComplete} />
    </div>
  );

  return <QuizBlock key={`${topicKey}-${refreshKey}`} questions={questions} onComplete={onComplete} />;
}

function QuizBlock({ questions, onComplete }) {
  const [selected, setSelected] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = Object.entries(selected).filter(([i, v]) => questions[parseInt(i)].answer === v).length;
  const reset = () => { setSelected({}); setSubmitted(false); };
  const pct = Math.round((score / questions.length) * 100);

  return (
    <div className="space-y-4 mt-3">
      {questions.map((q, qi) => (
        <div key={qi} className="rounded-xl p-4 space-y-3" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
          <p className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{qi + 1}. {q.q}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {q.options.map((opt, oi) => {
              const isSelected = selected[qi] === oi;
              const isCorrect = q.answer === oi;
              let bg = "white", border = "#e2e8f0", textColor = "#475569";
              if (submitted) {
                if (isCorrect) { bg = "#dcfce7"; border = "#16a34a"; textColor = "#16a34a"; }
                else if (isSelected && !isCorrect) { bg = "#fee2e2"; border = "#dc2626"; textColor = "#dc2626"; }
              } else if (isSelected) { bg = BG; border = COLOR; textColor = COLOR; }
              return (
                <button key={oi} disabled={submitted}
                  onClick={() => setSelected(s => ({ ...s, [qi]: oi }))}
                  className="text-left px-3 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{ background: bg, border: `1px solid ${border}`, color: textColor }}>
                  {String.fromCharCode(65 + oi)}. {opt}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <div className="flex items-center gap-3 flex-wrap">
        {!submitted ? (
          <button onClick={() => setSubmitted(true)} disabled={Object.keys(selected).length < questions.length}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white disabled:opacity-40"
            style={{ background: COLOR }}>Submit Answers</button>
        ) : (
          <>
            <div className="px-4 py-2 rounded-xl text-xs font-bold"
              style={{ background: pct >= 70 ? "#dcfce7" : "#fff7ed", color: pct >= 70 ? "#16a34a" : "#f97316" }}>
              Score: {score}/{questions.length} ({pct}%)
            </div>
            <button onClick={reset} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold"
              style={{ background: "#f1f5f9", color: "#64748b" }}>
              <RotateCcw size={11} /> Retry
            </button>
            {pct >= 70 && onComplete && (
              <button onClick={onComplete}
                className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-black text-white"
                style={{ background: "#16a34a" }}>
                ✓ Mark Complete <ArrowRight size={11} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function LessonCard({ lesson, index }) {
  const [expanded, setExpanded] = useState(index === 0);
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
      <button onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
        style={{ background: expanded ? BG : "#fafafa" }}>
        <span className="text-sm font-bold" style={{ color: expanded ? COLOR : "#1e3a5f" }}>{lesson.title}</span>
        {expanded ? <ChevronUp size={14} style={{ color: COLOR }} /> : <ChevronDown size={14} style={{ color: "#94a3b8" }} />}
      </button>
      {expanded && (
        <div className="px-4 py-4 bg-white" style={{ borderTop: `1px solid ${BORDER}` }}>
          <pre className="text-xs leading-relaxed whitespace-pre-wrap font-sans" style={{ color: "#374151" }}>
            {lesson.body}
          </pre>
        </div>
      )}
    </div>
  );
}

function TopicCard({ topic, index, isCompleted, isUnlocked, onComplete, subject }) {
  const [open, setOpen] = useState(false);
  const [activeTest, setActiveTest] = useState(null);
  // Each test slot has its own refreshKey so switching tests resets state completely
  const [testRefreshKeys, setTestRefreshKeys] = useState({});
  const allTests = [
    { label: "🟢 Basic Practice Test", difficulty: "Easy", questions: topic.questions },
    ...(topic.practiceSets || [])
  ];

  return (
    <div id={topic.id} className="rounded-2xl overflow-hidden"
      style={{ border: `2px solid ${isCompleted ? "#16a34a" : isUnlocked ? BORDER : "#e2e8f0"}`, background: isCompleted ? "#f0fdf4" : "white" }}>
      <button onClick={() => isUnlocked && setOpen(o => !o)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left transition-all"
        style={{ background: isCompleted ? "#f0fdf4" : open ? BG : "white" }}>
        <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0"
          style={{ background: isCompleted ? "#16a34a" : isUnlocked ? COLOR : "#e2e8f0", color: "white" }}>
          {isCompleted ? <CheckCircle2 size={16} /> : isUnlocked ? index + 1 : <Lock size={14} />}
        </div>
        <div className="flex-1">
          <p className="font-black text-sm" style={{ color: isCompleted ? "#16a34a" : "#1e3a5f" }}>
            {topic.name}
            {isCompleted && <span className="ml-2 text-xs font-semibold" style={{ color: "#16a34a" }}>✅ Completed</span>}
            {!isUnlocked && <span className="ml-2 text-xs font-semibold" style={{ color: "#94a3b8" }}>🔒 Complete previous topic first</span>}
          </p>
          <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>{topic.lessons.length} lessons · {allTests.length} practice tests</p>
        </div>
        {isUnlocked && (open ? <ChevronUp size={16} style={{ color: COLOR }} /> : <ChevronDown size={16} style={{ color: "#94a3b8" }} />)}
      </button>

      {open && isUnlocked && (
        <div className="px-5 pb-5 space-y-5" style={{ borderTop: `1px solid ${BORDER}` }}>
          {topic.lessonContent && (
            <div className="pt-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#94a3b8" }}>📚 Concept Lessons & Cheat Notes</p>
              {topic.lessonContent.map((lesson, i) => <LessonCard key={i} lesson={lesson} index={i} />)}
            </div>
          )}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-px flex-1" style={{ background: BORDER }} />
              <span className="text-xs font-black px-3 py-1 rounded-full text-white" style={{ background: COLOR }}>✅ Practice Tests</span>
              <div className="h-px flex-1" style={{ background: BORDER }} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {allTests.map((test, idx) => {
                const dc = test.difficulty === "Hard" ? "#dc2626" : test.difficulty === "Medium" ? "#f97316" : "#16a34a";
                const isActive = activeTest === idx;
                return (
                  <button key={idx} onClick={() => {
                      if (isActive) {
                        setActiveTest(null);
                      } else {
                        // Increment refreshKey for this test slot to force fresh questions + reset state
                        setTestRefreshKeys(prev => ({ ...prev, [idx]: (prev[idx] || 0) + 1 }));
                        setActiveTest(idx);
                      }
                    }}
                    className="rounded-xl px-3 py-2.5 text-left transition-all"
                    style={{ border: `2px solid ${isActive ? COLOR : BORDER}`, background: isActive ? BG : "#f8fafc" }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-black" style={{ color: isActive ? COLOR : "#1e3a5f" }}>Test {idx + 1}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" style={{ background: `${dc}15`, color: dc }}>{test.difficulty}</span>
                    </div>
                    <p className="text-xs" style={{ color: "#64748b" }}>{test.questions.length} questions</p>
                    <p className="text-xs mt-0.5 font-semibold" style={{ color: isActive ? COLOR : "#94a3b8" }}>{isActive ? "▲ Hide" : "▶ Start"}</p>
                  </button>
                );
              })}
            </div>
          </div>
          {activeTest !== null && (
            <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
              <div className="px-4 py-2.5 flex items-center justify-between" style={{ background: BG, borderBottom: `1px solid ${BORDER}` }}>
                <span className="text-xs font-black" style={{ color: COLOR }}>{allTests[activeTest].label}</span>
                <span className="text-xs" style={{ color: "#64748b" }}>{allTests[activeTest].questions.length} Qs · With Answers</span>
              </div>
              <div className="p-4">
                <AIQuizBlock
                  key={`quiz-${topic.id}-t${activeTest}-rk${testRefreshKeys[activeTest] || 0}`}
                  subject={subject || topic.name}
                  topicName={`${topic.name} - Test ${activeTest + 1}`}
                  difficulty={allTests[activeTest].difficulty || "Medium"}
                  fallbackQuestions={allTests[activeTest].questions}
                  onComplete={activeTest === allTests.length - 1 && !isCompleted ? onComplete : undefined}
                  refreshKey={testRefreshKeys[activeTest] || 0}
                />
              </div>
            </div>
          )}
          {!isCompleted && (
            <button onClick={onComplete}
              className="w-full py-2.5 rounded-xl text-xs font-black text-white flex items-center justify-center gap-2"
              style={{ background: "linear-gradient(135deg, #16a34a, #059669)" }}>
              <CheckCircle2 size={14} /> Mark Topic Complete & Continue
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function MockTestRunner({ test, onComplete, onClose, subject }) {
  const [phase, setPhase] = useState("instructions");
  const [selected, setSelected] = useState({});
  const [timeLeft, setTimeLeft] = useState(test.duration * 60);
  const topicKey = getTopicKey(subject || test.label, "Mock Test");
  // Always request exactly 20 questions
  const { questions: aiQuestions, loading: aiLoading } = useAIQuestions(
    topicKey, "mock", 20, "Mixed", test.questions
  );
  const questions = (aiQuestions && aiQuestions.length > 0) ? aiQuestions : test.questions;

  useEffect(() => {
    if (phase !== "running") return;
    const t = setInterval(() => setTimeLeft(s => {
      if (s <= 1) { clearInterval(t); handleSubmit(); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const handleSubmit = () => {
    const correct = questions.filter((q, i) => {
      const correctIdx = Math.round(Number(q.answer));
      return selected[i] !== undefined && selected[i] === correctIdx;
    }).length;
    const pct = Math.round((correct / questions.length) * 100);
    onComplete({ testId: test.id, score: pct });
    setPhase("results");

    // 🎉 Confetti on pass
    if (pct >= test.passingScore) {
      confetti({ particleCount: 150, spread: 90, origin: { y: 0.6 }, colors: ["#2563eb", "#f97316", "#f59e0b", "#16a34a"] });
      setTimeout(() => confetti({ particleCount: 80, spread: 120, origin: { y: 0.5 } }), 700);
    }
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const answered = Object.keys(selected).length;
  const correct = phase === "results" ? questions.filter((q, i) => {
    const correctIdx = Math.round(Number(q.answer));
    return selected[i] !== undefined && selected[i] === correctIdx;
  }).length : 0;
  const pct = phase === "results" ? Math.round((correct / questions.length) * 100) : 0;

  if (phase === "instructions") return (
    <div className="bg-white rounded-2xl p-6 space-y-5" style={{ border: `2px solid ${BORDER}` }}>
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: BG }}>📝</div>
        <div>
          <h2 className="font-black text-lg" style={{ color: "#1e3a5f" }}>{test.label}</h2>
          <p className="text-xs" style={{ color: "#94a3b8" }}>{test.company}</p>
        </div>
      </div>
      {aiLoading && (
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold"
          style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
          <Sparkles size={12} className="animate-pulse" /> AI is preparing today's fresh questions...
        </div>
      )}
      <div className="grid grid-cols-3 gap-3">
        {[["⏱️", `${test.duration} min`, "Duration"], ["📝", `${test.totalQuestions} Qs`, "Questions"], ["🎯", `${test.passingScore}%`, "Pass Score"]].map(([e, v, l]) => (
          <div key={l} className="rounded-xl p-3 text-center" style={{ background: BG, border: `1px solid ${BORDER}` }}>
            <p className="text-xl">{e}</p><p className="font-black text-sm mt-1" style={{ color: COLOR }}>{v}</p>
            <p className="text-xs" style={{ color: "#94a3b8" }}>{l}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold" style={{ background: "#f1f5f9", color: "#64748b" }}>← Back</button>
        <button onClick={() => setPhase("running")} className="flex-1 py-3 rounded-xl text-sm font-black text-white"
          style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)` }}>Start Test →</button>
      </div>
    </div>
  );

  if (phase === "running") return (
    <div className="space-y-4">
      <div className="sticky top-0 z-10 bg-white rounded-xl p-3 flex items-center justify-between shadow-sm" style={{ border: `1px solid ${BORDER}` }}>
        <span className="font-black text-sm" style={{ color: "#1e3a5f" }}>{test.label}</span>
        <div className="flex items-center gap-3">
          <span className="text-xs" style={{ color: "#64748b" }}>{answered}/{questions.length} answered</span>
          <span className={`font-black text-sm px-3 py-1 rounded-lg ${timeLeft < 120 ? "animate-pulse" : ""}`}
            style={{ background: timeLeft < 120 ? "#fee2e2" : BG, color: timeLeft < 120 ? "#dc2626" : COLOR }}>
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div className="space-y-4">
        {questions.map((q, qi) => (
          <div key={qi} className="bg-white rounded-xl p-4 space-y-3" style={{ border: "1px solid #e2e8f0" }}>
            <p className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{qi + 1}. {q.q}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {q.options.map((opt, oi) => (
                <button key={oi} onClick={() => setSelected(s => ({ ...s, [qi]: oi }))}
                  className="text-left px-3 py-2 rounded-lg text-xs font-medium transition-all"
                  style={{ background: selected[qi] === oi ? BG : "#f8fafc", border: `1.5px solid ${selected[qi] === oi ? COLOR : "#e2e8f0"}`, color: selected[qi] === oi ? COLOR : "#475569" }}>
                  {String.fromCharCode(65 + oi)}. {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button onClick={handleSubmit} className="w-full py-3 rounded-xl font-black text-sm text-white"
        style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)` }}>
        Submit Test ({answered}/{questions.length} answered)
      </button>
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="rounded-2xl p-6 text-center space-y-3"
        style={{ background: pct >= test.passingScore ? "linear-gradient(135deg,#f0fdf4,#eff6ff)" : "linear-gradient(135deg,#fff7ed,#eff6ff)", border: `2px solid ${pct >= test.passingScore ? "#16a34a" : "#f97316"}` }}>
        <p className="text-4xl">{pct >= test.passingScore ? "🏆✅" : "📊❌"}</p>
        <div className="text-5xl font-black" style={{ color: pct >= test.passingScore ? "#16a34a" : "#f97316" }}>{pct}%</div>
        <p className="text-sm" style={{ color: "#475569" }}>{correct}/{questions.length} correct</p>
      </div>
      <div className="space-y-3">
        {questions.map((q, qi) => {
          const correctIdx = Math.round(Number(q.answer));
          const selectedIdx = selected[qi];
          const isCorrect = selectedIdx !== undefined && selectedIdx === correctIdx;
          const notAnswered = selectedIdx === undefined;
          return (
            <div key={qi} className="rounded-xl p-3"
              style={{ background: isCorrect ? "#f0fdf4" : notAnswered ? "#f8fafc" : "#fef2f2", border: `1px solid ${isCorrect ? "#86efac" : notAnswered ? "#e2e8f0" : "#fecaca"}` }}>
              <p className="text-xs font-semibold mb-1" style={{ color: "#1e3a5f" }}>{qi + 1}. {q.q}</p>
              <p className="text-xs font-bold" style={{ color: isCorrect ? "#16a34a" : "#dc2626" }}>
                {notAnswered ? "⏭️ Not answered" : isCorrect ? `✅ Your: ${q.options[selectedIdx]}` : `❌ Your: ${q.options[selectedIdx]}`}
              </p>
              {!isCorrect && !notAnswered && (
                <p className="text-xs mt-0.5 font-semibold" style={{ color: "#16a34a" }}>✓ Correct: {q.options[correctIdx]}</p>
              )}
              {notAnswered && (
                <p className="text-xs mt-0.5 font-semibold" style={{ color: "#16a34a" }}>✓ Correct: {q.options[correctIdx]}</p>
              )}
            </div>
          );
        })}
      </div>
      <button onClick={onClose} className="w-full py-3 rounded-xl font-black text-sm text-white"
        style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)` }}>← Back to Curriculum</button>
    </div>
  );
}

export default function CurriculumTemplate({
  title, subtitle, emoji, heroImage, curriculum, mockTests, storageKey, stats
}) {
  const [view, setView] = useState("overview");
  const [completedTopics, setCompletedTopics] = useState([]);
  const [activeMock, setActiveMock] = useState(null);
  const [mockScores, setMockScores] = useState({});

  const getUserId = async () => {
    return getStoredAuthUserId();
  };

  useEffect(() => {
    const load = async () => {
      try {
        const uid = await getUserId();
        if (!uid) return;
        const modId = storageKey.replace("_progress", "");

        // Server is the source of truth — fetch first
        const reports = await base44.entities.CRIReport.filter({ user_id: uid }, "-created_date", 1);
        const report = reports[0];
        if (report) {
          const snap = report.answers_snapshot || {};
          const serverMockScores = snap[`${modId}_mock_scores`];
          const serverTopics = snap[`${modId}_completed_topics`];

          if (serverMockScores !== undefined) {
            setMockScores(serverMockScores);
          }
          if (serverTopics !== undefined) {
            setCompletedTopics(serverTopics);
          }

          // Rebuild tech_modules shared key from server data so cross-device sync works
          if (TECH_MODULE_IDS.includes(modId)) {
            const rawShared = localStorage.getItem(`tech_modules_${uid}`);
            const shared = rawShared ? JSON.parse(rawShared) : {};
            // Recompute status for this module from server scores
            const ms = serverMockScores || {};
            const status = mockTests && mockTests.length > 0
              ? (mockTests.every(t => (ms[t.id] || 0) >= t.passingScore) ? "passed"
                : mockTests.some(t => ms[t.id] !== undefined) ? "in_progress" : "not_started")
              : "not_started";
            shared[modId] = status;

            // Also fill in other modules from server snapshot for all-7-passed check
            for (const otherId of TECH_MODULE_IDS) {
              if (otherId === modId) continue;
              if (shared[otherId]) continue; // already have it in localStorage
              const otherMockScores = snap[`${otherId}_mock_scores`];
              if (!otherMockScores) continue;
              // We don't have mockTests metadata here for other modules,
              // so rely on what's already in shared — if missing, it stays unknown
            }
            localStorage.setItem(`tech_modules_${uid}`, JSON.stringify(shared));
          }

          // Sync local cache
          localStorage.setItem(`${storageKey}_${uid}`, JSON.stringify({
            completedTopics: serverTopics || [],
            mockScores: serverMockScores || {}
          }));
        } else {
          // No server record yet — start fresh (don't trust device-local cache on a new device)
          setCompletedTopics([]);
          setMockScores({});
        }
      } catch (_) {}
    };
    load();
  }, []);

  const save = async (ct, ms) => {
    const uid = await getUserId();
    if (!uid) return;
    // Save to localStorage cache
    localStorage.setItem(`${storageKey}_${uid}`, JSON.stringify({ completedTopics: ct, mockScores: ms }));
    // Persist to server — server is source of truth
    const modId = storageKey.replace("_progress", "");
    const reports = await base44.entities.CRIReport.filter({ user_id: uid }, "-created_date", 1);
    const report = reports[0];
    const snap = report?.answers_snapshot || {};
    snap[`${modId}_mock_scores`] = ms;
    snap[`${modId}_completed_topics`] = ct;
    if (report?.id) {
      await base44.entities.CRIReport.update(report.id, { answers_snapshot: snap });
    } else {
      await base44.entities.CRIReport.create({ user_id: uid, overall_cri: 0, answers_snapshot: snap });
    }
  };

  const markComplete = (id) => {
    if (completedTopics.includes(id)) return;
    const nc = [...completedTopics, id]; setCompletedTopics(nc); save(nc, mockScores);
  };

  // Compute module-level status from mock scores
  const getModuleStatus = (ms) => {
    if (!mockTests || mockTests.length === 0) return "not_started";
    const allPassed = mockTests.every(t => (ms[t.id] || 0) >= t.passingScore);
    const anyAttempted = mockTests.some(t => ms[t.id] !== undefined);
    if (allPassed) return "passed";
    if (anyAttempted) return "in_progress";
    return "not_started";
  };

  // Save module status to shared technical_modules key so TechnicalHub can read it
  const saveModuleStatus = async (ms) => {
    try {
      const uid = await getUserId();
      if (!uid || !storageKey) return;
      const modId = storageKey.replace("_progress", "");
      if (!TECH_MODULE_IDS.includes(modId)) return;

      const currentStatus = getModuleStatus(ms);

      // Update localStorage shared key
      const rawShared = localStorage.getItem(`tech_modules_${uid}`);
      const shared = rawShared ? JSON.parse(rawShared) : {};
      shared[modId] = currentStatus;
      localStorage.setItem(`tech_modules_${uid}`, JSON.stringify(shared));

      // Check all-7-passed using SERVER data (cross-device safe)
      const reports = await base44.entities.CRIReport.filter({ user_id: uid }, "-created_date", 1);
      const report = reports[0];
      const snap = report?.answers_snapshot || {};

      // Build full status map from server
      const serverShared = {};
      for (const id of TECH_MODULE_IDS) {
        if (id === modId) {
          serverShared[id] = currentStatus;
        } else {
          const otherSnap = snap[`${id}_mock_scores`];
          // We can only compute status from scores if we know the passing threshold.
          // For tech modules the passing score is 80 (consistent across all CurriculumTemplate mock tests).
          if (!otherSnap) { serverShared[id] = "not_started"; continue; }
          // Use 70 as passing score (consistent across all CurriculumTemplate modules)
          const passed = Object.values(otherSnap).length > 0 && Object.values(otherSnap).every(s => s >= 70);
          const any = Object.values(otherSnap).some(s => s !== undefined);
          serverShared[id] = passed ? "passed" : any ? "in_progress" : "not_started";
        }
      }

      const allDone = TECH_MODULE_IDS.every(id => serverShared[id] === "passed");
      if (allDone) triggerCRIUpdate(uid);
    } catch (_) {}
  };

  const triggerCRIUpdate = async (uid) => { // uid already resolved
    try {
      // Fetch current CRIReport for this user
      const reports = await base44.entities.CRIReport.filter({ user_id: uid }, "-created_date", 1);
      const report = reports[0];
      const scores = {
        aptitude: report?.aptitude_score ?? 50,
        technical: 92, // all 7 modules passed => technical master
        communication: report?.communication_score ?? 50,
        hr: report?.behavioral_score ?? 50,
      };
      const criResult = await base44.functions.invoke("calculateCRI", { scores });
      const cri = criResult.data?.cri || {};
      const updateData = {
        user_id: uid,
        technical_score: 92,
        overall_cri: cri.total_points ?? (report?.overall_cri ?? 0),
        cri_points: cri.total_points ?? 0,
        cri_stars: cri.total_stars ?? 0,
        placement_ready: cri.placement_ready ?? false,
        module_cri: cri.modules ?? {},
      };
      if (report?.id) {
        await base44.entities.CRIReport.update(report.id, updateData);
      } else {
        await base44.entities.CRIReport.create(updateData);
      }

      // Also mark Student entity: technical_status = passed, 2 stars, 40 points
      const email = getStoredAuthEmail();
      const students = email
        ? await base44.entities.Student.filter({ email }, "-created_date", 1)
        : await base44.entities.Student.filter({ id: uid }, "-created_date", 1);
      const student = students?.[0];
      if (student && student.technical_status !== "passed") {
        const newStars = (student.total_stars || 0) + 2;
        const newPoints = (student.total_points || 0) + 40;
        await base44.entities.Student.update(student.id, {
          technical_status: "passed",
          technical_star: 2,
          technical_points: 40,
          total_stars: newStars,
          total_points: newPoints,
        });
      }
    } catch (_) {}
  };

  const handleMockComplete = ({ testId, score }) => {
    const ns = { ...mockScores, [testId]: Math.max(score, mockScores[testId] || 0) };
    setMockScores(ns);
    save(completedTopics, ns);
    saveModuleStatus(ns);
  };

  const progress = curriculum.length > 0 ? Math.round((completedTopics.length / curriculum.length) * 100) : 0;

  if (view === "mock" && activeMock) return (
    <div className="min-h-screen p-4 sm:p-8" style={{ background: "#f8fafc" }}>
      <div className="max-w-3xl mx-auto">
        <MockTestRunner test={activeMock} subject={title} onComplete={(r) => handleMockComplete(r)}
          onClose={() => { setActiveMock(null); setView("curriculum"); }} />
      </div>
    </div>
  );

  if (view === "curriculum") return (
    <div className="min-h-screen" style={{ background: "#f8fafc" }}>
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center gap-4 flex-wrap">
          <button onClick={() => setView("overview")} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold"
            style={{ background: "white", color: "#64748b", border: "1px solid #e2e8f0" }}>← Overview</button>
          <div className="flex-1">
            <h1 className="text-xl font-black" style={{ color: "#1e3a5f" }}>{title}</h1>
            <p className="text-xs" style={{ color: "#64748b" }}>{completedTopics.length}/{curriculum.length} topics completed</p>
          </div>
          <div className="text-right">
            <p className="font-black text-xl" style={{ color: COLOR }}>{progress}%</p>
            <p className="text-xs" style={{ color: "#94a3b8" }}>Progress</p>
          </div>
        </div>
        <div className="h-3 rounded-full overflow-hidden" style={{ background: "#dbeafe" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{ width: `${progress}%`, background: "linear-gradient(90deg, #2563eb, #7c3aed)" }} />
        </div>
        <div className="space-y-3">
          {curriculum.map((topic, i) => (
            <TopicCard key={topic.id} topic={topic} index={i}
              subject={title}
              isCompleted={completedTopics.includes(topic.id)}
              isUnlocked={i === 0 || completedTopics.includes(curriculum[i - 1].id)}
              onComplete={() => markComplete(topic.id)} />
          ))}
        </div>
        {mockTests && mockTests.length > 0 && (
          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3">
              <div className="h-px flex-1" style={{ background: "#e2e8f0" }} />
              <span className="text-sm font-black px-4 py-2 rounded-full text-white"
                style={{ background: "linear-gradient(135deg, #2563eb, #7c3aed)" }}>🏆 Mock Tests</span>
              <div className="h-px flex-1" style={{ background: "#e2e8f0" }} />
            </div>
            {mockTests.map((test, idx) => {
              const s = mockScores[test.id];
              const attempted = s !== undefined;
              const passed = attempted && s >= test.passingScore;
              const failed = attempted && !passed;
              return (
                <div key={test.id} className="bg-white rounded-2xl p-5 shadow-sm"
                  style={{ border: `2px solid ${passed ? "#86efac" : failed ? "#fed7aa" : "#e2e8f0"}` }}>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{ background: passed ? "#dcfce7" : failed ? "#fff7ed" : BG }}>
                      {passed ? "🏆" : failed ? "🔄" : "📝"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>Mock Test {idx + 1}</p>
                      <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>{test.company} · {test.totalQuestions} Qs · {test.duration} min</p>
                      {attempted && (
                        <span className="inline-flex text-xs font-bold mt-1 px-2 py-0.5 rounded-full"
                          style={{ background: passed ? "#dcfce7" : "#fff7ed", color: passed ? "#16a34a" : "#f97316" }}>
                          {passed ? `✅ Passed ${s}%` : `❌ ${s}% — Need ${test.passingScore}%`}
                        </span>
                      )}
                    </div>
                    <button onClick={() => { setActiveMock(test); setView("mock"); }}
                      className="px-4 py-2.5 rounded-xl text-xs font-black text-white flex-shrink-0"
                      style={{ background: passed ? "#16a34a" : failed ? "linear-gradient(135deg,#f97316,#ea580c)" : `linear-gradient(135deg,${COLOR},#1d4ed8)` }}>
                      {passed ? "Retake" : failed ? "Retry" : "Start"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  // Overview
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #eff6ff 0%, #f0f9ff 100%)" }}>
      <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        <div className="relative rounded-3xl overflow-hidden shadow-xl" style={{ minHeight: "240px" }}>
          <img src={heroImage} alt={title} className="w-full object-cover absolute inset-0" style={{ height: "240px" }} />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(30,58,95,0.88),rgba(37,99,235,0.80),rgba(29,78,216,0.70))" }} />
          <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-8" style={{ minHeight: "240px" }}>
            <div className="text-5xl mb-3">{emoji}</div>
            <h1 className="text-3xl sm:text-4xl font-black text-white">{title}</h1>
            <p className="text-sm mt-2 max-w-lg text-white/85">{subtitle}</p>
            <div className="flex items-center gap-4 mt-4">
              {stats.map(({ label, value }) => (
                <div key={label} className="text-center px-4 py-2 rounded-xl"
                  style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(8px)" }}>
                  <p className="text-lg font-black text-white">{value}</p>
                  <p className="text-xs text-white/70">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm space-y-3" style={{ border: "1px solid #e2e8f0" }}>
          <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>📋 Topics Covered</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {curriculum.map((t, i) => (
              <div key={t.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                  style={{ background: completedTopics.includes(t.id) ? "#16a34a" : COLOR }}>
                  {completedTopics.includes(t.id) ? "✓" : i + 1}
                </div>
                <span className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{t.name}</span>
                {completedTopics.includes(t.id) && <CheckCircle2 size={14} className="ml-auto" style={{ color: "#16a34a" }} />}
              </div>
            ))}
          </div>
        </div>

        {mockTests && mockTests.length > 0 && (
          <div className="bg-white rounded-2xl p-6 shadow-sm" style={{ border: `2px solid ${BORDER}` }}>
            <h3 className="font-black text-base mb-3" style={{ color: "#1e3a5f" }}>🏆 Mock Test Status</h3>
            <div className="grid grid-cols-3 gap-3">
              {mockTests.map((t, idx) => {
                const s = mockScores[t.id];
                const passed = s !== undefined && s >= t.passingScore;
                return (
                  <div key={t.id} className="rounded-xl p-3 text-center"
                    style={{ background: passed ? "#dcfce7" : s !== undefined ? "#fff7ed" : "#f8fafc", border: `1px solid ${passed ? "#86efac" : s !== undefined ? "#fed7aa" : "#e2e8f0"}` }}>
                    <p className="text-xs font-bold" style={{ color: "#1e3a5f" }}>Mock {idx + 1}</p>
                    <p className="text-lg font-black mt-1" style={{ color: passed ? "#16a34a" : s !== undefined ? "#f97316" : "#94a3b8" }}>
                      {s !== undefined ? `${s}%` : "—"}
                    </p>
                    <p className="text-xs font-bold mt-0.5" style={{ color: passed ? "#16a34a" : s !== undefined ? "#f97316" : "#94a3b8" }}>
                      {passed ? "✅ Passed" : s !== undefined ? "❌ Retry" : "Not Attempted"}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button onClick={() => setView("curriculum")}
          className="w-full py-4 rounded-2xl text-lg font-black text-white flex items-center justify-center gap-3"
          style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)`, boxShadow: "0 8px 32px rgba(37,99,235,0.4)" }}>
          <Play size={20} />
          {completedTopics.length > 0 ? `Continue ${title} →` : `Start ${title} →`}
        </button>
      </div>
    </div>
  );
}

export function CurriculumPageWrapper(props) {
  return <AuthGuard><CurriculumTemplate {...props} /></AuthGuard>;
}
