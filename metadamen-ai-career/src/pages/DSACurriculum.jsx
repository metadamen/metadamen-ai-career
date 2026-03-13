import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";

const TECH_MODULE_IDS = ["dsa", "cn", "os", "dbms", "sql", "c", "oop"];
import { BookOpen, CheckCircle2, ArrowRight, Brain, Lock, Play, ChevronDown, ChevronUp, RotateCcw, Code2 } from "lucide-react";
import AuthGuard from "@/components/auth/AuthGuard";
import {
  ARRAYS_TOPIC, LINKED_LIST_TOPIC, STACK_QUEUE_TOPIC, TREES_TOPIC,
  GRAPHS_TOPIC, SORTING_TOPIC, DP_TOPIC, RECURSION_BACKTRACKING_TOPIC,
  HASHING_TOPIC, HEAPS_TOPIC, TRIES_TOPIC,
  ALL_DSA_MOCK_TESTS
} from "@/components/learning/dsaData";

const CURRICULUM = [
  ARRAYS_TOPIC,
  LINKED_LIST_TOPIC,
  STACK_QUEUE_TOPIC,
  TREES_TOPIC,
  GRAPHS_TOPIC,
  SORTING_TOPIC,
  DP_TOPIC,
  RECURSION_BACKTRACKING_TOPIC,
  HASHING_TOPIC,
  HEAPS_TOPIC,
  TRIES_TOPIC,
];

const COLOR = "#2563eb";
const BG = "#eff6ff";
const BORDER = "#bfdbfe";

// ─── Quiz Component ───────────────────────────────────────────────────────────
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
            className="px-4 py-2 rounded-xl text-xs font-bold text-white transition-all disabled:opacity-40"
            style={{ background: COLOR }}>
            Submit Answers
          </button>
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
                ✓ Mark Complete & Next <ArrowRight size={11} />
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Lesson Card ──────────────────────────────────────────────────────────────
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

// ─── Topic Card ───────────────────────────────────────────────────────────────
function TopicCard({ topic, index, isCompleted, isUnlocked, onComplete }) {
  const [open, setOpen] = useState(false);
  const [activeTest, setActiveTest] = useState(null);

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
          <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>
            {topic.lessons.length} lessons · {allTests.length} practice tests
          </p>
        </div>
        {isUnlocked && (open ? <ChevronUp size={16} style={{ color: COLOR }} /> : <ChevronDown size={16} style={{ color: "#94a3b8" }} />)}
      </button>

      {open && isUnlocked && (
        <div className="px-5 pb-5 space-y-5" style={{ borderTop: `1px solid ${BORDER}` }}>
          {topic.lessonContent && (
            <div className="pt-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#94a3b8" }}>📚 Concept Lessons & Cheat Notes</p>
              {topic.lessonContent.map((lesson, i) => (
                <LessonCard key={i} lesson={lesson} index={i} />
              ))}
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-px flex-1" style={{ background: BORDER }} />
              <span className="text-xs font-black px-3 py-1 rounded-full text-white" style={{ background: COLOR }}>
                ✅ Practice Tests
              </span>
              <div className="h-px flex-1" style={{ background: BORDER }} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {allTests.map((test, idx) => {
                const dc = test.difficulty === "Hard" ? "#dc2626" : test.difficulty === "Medium" ? "#f97316" : "#16a34a";
                const isActive = activeTest === idx;
                return (
                  <button key={idx} onClick={() => setActiveTest(isActive ? null : idx)}
                    className="rounded-xl px-3 py-2.5 text-left transition-all"
                    style={{ border: `2px solid ${isActive ? COLOR : BORDER}`, background: isActive ? BG : "#f8fafc" }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-black" style={{ color: isActive ? COLOR : "#1e3a5f" }}>Test {idx + 1}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                        style={{ background: `${dc}15`, color: dc }}>{test.difficulty}</span>
                    </div>
                    <p className="text-xs" style={{ color: "#64748b" }}>{test.questions.length} questions</p>
                    <p className="text-xs mt-0.5 font-semibold" style={{ color: isActive ? COLOR : "#94a3b8" }}>
                      {isActive ? "▲ Hide" : "▶ Start"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTest !== null && (
            <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${BORDER}` }}>
              <div className="px-4 py-2.5 flex items-center justify-between"
                style={{ background: BG, borderBottom: `1px solid ${BORDER}` }}>
                <span className="text-xs font-black" style={{ color: COLOR }}>{allTests[activeTest].label}</span>
                <span className="text-xs" style={{ color: "#64748b" }}>{allTests[activeTest].questions.length} Qs · With Answers</span>
              </div>
              <div className="p-4">
                <QuizBlock
                  questions={allTests[activeTest].questions}
                  onComplete={activeTest === allTests.length - 1 && !isCompleted ? onComplete : undefined}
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

// ─── Mock Test Runner ─────────────────────────────────────────────────────────
function DSAMockTest({ test, onComplete, onClose }) {
  const [phase, setPhase] = useState("instructions"); // instructions | running | results
  const [selected, setSelected] = useState({});
  const [timeLeft, setTimeLeft] = useState(test.duration * 60);

  useEffect(() => {
    if (phase !== "running") return;
    const t = setInterval(() => {
      setTimeLeft(s => {
        if (s <= 1) { clearInterval(t); handleSubmit(); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  const handleSubmit = () => {
    const correct = test.questions.filter((q, i) => selected[i] === q.answer).length;
    const pct = Math.round((correct / test.questions.length) * 100);
    onComplete({ testId: test.id, score: pct });
    setPhase("results");
  };

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const answered = Object.keys(selected).length;
  const correct = phase === "results" ? test.questions.filter((q, i) => selected[i] === q.answer).length : 0;
  const pct = phase === "results" ? Math.round((correct / test.questions.length) * 100) : 0;

  if (phase === "instructions") {
    return (
      <div className="bg-white rounded-2xl p-6 space-y-5" style={{ border: `2px solid ${BORDER}` }}>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{ background: BG }}>📝</div>
          <div>
            <h2 className="font-black text-lg" style={{ color: "#1e3a5f" }}>{test.label}</h2>
            <p className="text-xs" style={{ color: "#94a3b8" }}>{test.company}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[["⏱️", `${test.duration} min`, "Duration"], ["📝", `${test.totalQuestions} Qs`, "Questions"], ["🎯", `${test.passingScore}%`, "Pass Score"]].map(([e, v, l]) => (
            <div key={l} className="rounded-xl p-3 text-center" style={{ background: BG, border: `1px solid ${BORDER}` }}>
              <p className="text-xl">{e}</p>
              <p className="font-black text-sm mt-1" style={{ color: COLOR }}>{v}</p>
              <p className="text-xs" style={{ color: "#94a3b8" }}>{l}</p>
            </div>
          ))}
        </div>
        <div className="rounded-xl p-4" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
          <p className="text-sm font-bold" style={{ color: "#f97316" }}>⚠️ Rules:</p>
          <ul className="text-xs mt-1 space-y-1" style={{ color: "#475569" }}>
            <li>• Timed test — auto-submits when time runs out</li>
            <li>• Answers revealed only after submission</li>
            <li>• Score ≥{test.passingScore}% to pass this mock test</li>
          </ul>
        </div>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 rounded-xl text-sm font-semibold"
            style={{ background: "#f1f5f9", color: "#64748b" }}>← Back</button>
          <button onClick={() => setPhase("running")}
            className="flex-1 py-3 rounded-xl text-sm font-black text-white"
            style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)` }}>
            Start Test →
          </button>
        </div>
      </div>
    );
  }

  if (phase === "running") {
    return (
      <div className="space-y-4">
        <div className="sticky top-0 z-10 bg-white rounded-xl p-3 flex items-center justify-between shadow-sm"
          style={{ border: `1px solid ${BORDER}` }}>
          <span className="font-black text-sm" style={{ color: "#1e3a5f" }}>{test.label}</span>
          <div className="flex items-center gap-3">
            <span className="text-xs" style={{ color: "#64748b" }}>{answered}/{test.questions.length} answered</span>
            <span className={`font-black text-sm px-3 py-1 rounded-lg ${timeLeft < 120 ? "animate-pulse" : ""}`}
              style={{ background: timeLeft < 120 ? "#fee2e2" : BG, color: timeLeft < 120 ? "#dc2626" : COLOR }}>
              {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </span>
          </div>
        </div>
        <div className="space-y-4">
          {test.questions.map((q, qi) => (
            <div key={qi} className="bg-white rounded-xl p-4 space-y-3" style={{ border: "1px solid #e2e8f0" }}>
              <p className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{qi + 1}. {q.q}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, oi) => {
                  const isSelected = selected[qi] === oi;
                  return (
                    <button key={oi} onClick={() => setSelected(s => ({ ...s, [qi]: oi }))}
                      className="text-left px-3 py-2 rounded-lg text-xs font-medium transition-all"
                      style={{ background: isSelected ? BG : "#f8fafc", border: `1.5px solid ${isSelected ? COLOR : "#e2e8f0"}`, color: isSelected ? COLOR : "#475569" }}>
                      {String.fromCharCode(65 + oi)}. {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <button onClick={handleSubmit}
          className="w-full py-3 rounded-xl font-black text-sm text-white"
          style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)` }}>
          Submit Test ({answered}/{test.questions.length} answered)
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className={`rounded-2xl p-6 text-center space-y-3`}
        style={{ background: pct >= test.passingScore ? "linear-gradient(135deg, #f0fdf4, #eff6ff)" : "linear-gradient(135deg, #fff7ed, #eff6ff)", border: `2px solid ${pct >= test.passingScore ? "#16a34a" : "#f97316"}` }}>
        <p className="text-4xl">{pct >= test.passingScore ? "🏆✅" : "📊❌"}</p>
        <h2 className="text-2xl font-black" style={{ color: pct >= test.passingScore ? "#16a34a" : "#f97316" }}>
          {pct >= test.passingScore ? "Passed!" : "Not Qualified"}
        </h2>
        <div className="text-5xl font-black" style={{ color: pct >= test.passingScore ? "#16a34a" : "#f97316" }}>{pct}%</div>
        <p className="text-sm" style={{ color: "#475569" }}>
          {correct}/{test.questions.length} correct · {pct >= test.passingScore ? `You cleared ${test.label}!` : `Need ${test.passingScore}% to pass. Keep practicing!`}
        </p>
      </div>
      <div className="space-y-3">
        <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>📋 Answer Review:</p>
        {test.questions.map((q, qi) => {
          const isCorrect = selected[qi] === q.answer;
          return (
            <div key={qi} className="rounded-xl p-3" style={{ background: isCorrect ? "#f0fdf4" : "#fef2f2", border: `1px solid ${isCorrect ? "#86efac" : "#fecaca"}` }}>
              <p className="text-xs font-semibold mb-1" style={{ color: "#1e3a5f" }}>{qi + 1}. {q.q}</p>
              <p className="text-xs font-bold" style={{ color: isCorrect ? "#16a34a" : "#dc2626" }}>
                {isCorrect ? "✅" : "❌"} Your answer: {q.options[selected[qi]] || "Not answered"}
              </p>
              {!isCorrect && <p className="text-xs mt-0.5" style={{ color: "#16a34a" }}>✓ Correct: {q.options[q.answer]}</p>}
            </div>
          );
        })}
      </div>
      <button onClick={onClose} className="w-full py-3 rounded-xl font-black text-sm text-white"
        style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)` }}>
        ← Back to Curriculum
      </button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
function DSACurriculumInner() {
  const [view, setView] = useState("overview"); // overview | curriculum | mock
  const [completedTopics, setCompletedTopics] = useState([]);
  const [activeMock, setActiveMock] = useState(null);
  const [mockScores, setMockScores] = useState({});
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => { loadProgress(); }, []);

  const getUserId = () => {
    try {
      const raw = localStorage.getItem("auth_user");
      if (raw) { const u = JSON.parse(raw); return u.user_id || u.email || null; }
    } catch (_) {}
    return null;
  };

  const DSA_STORAGE_KEY = "dsa_progress";

  const syncToLocalStorage = (userId, completedTopics, scores) => {
    localStorage.setItem(`${DSA_STORAGE_KEY}_${userId}`, JSON.stringify({ completedTopics, mockScores: scores }));
    const allPassed = ALL_DSA_MOCK_TESTS.every(t => (scores[t.id] || 0) >= t.passingScore);
    const anyAttempted = ALL_DSA_MOCK_TESTS.some(t => scores[t.id] !== undefined);
    const status = allPassed ? "passed" : anyAttempted ? "in_progress" : "not_started";
    const rawShared = localStorage.getItem(`tech_modules_${userId}`);
    const shared = rawShared ? JSON.parse(rawShared) : {};
    shared["dsa"] = status;
    localStorage.setItem(`tech_modules_${userId}`, JSON.stringify(shared));
  };

  const loadProgress = async () => {
    try {
      const userId = getUserId();
      if (userId) {
        // Always try server first for cross-device sync
        const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
        const report = reports[0];
        if (report) {
          const serverCompleted = report.topics_completed || [];
          const serverScores = (report.answers_snapshot || {}).dsa_mock_scores || {};
          setCompletedTopics(serverCompleted);
          setMockScores(serverScores);
          syncToLocalStorage(userId, serverCompleted, serverScores);
          setLoadingData(false);
          return;
        }
        // Fallback to localStorage if no server record yet
        const raw = localStorage.getItem(`${DSA_STORAGE_KEY}_${userId}`);
        if (raw) {
          const data = JSON.parse(raw);
          const scores = data.mockScores || {};
          setCompletedTopics(data.completedTopics || []);
          setMockScores(scores);
          syncToLocalStorage(userId, data.completedTopics || [], scores);
        }
      }
    } catch (_) {}
    setLoadingData(false);
  };

  const saveProgress = async (newCompleted, newScores) => {
    try {
      const userId = getUserId();
      if (!userId) return;
      // Save to localStorage immediately
      syncToLocalStorage(userId, newCompleted, newScores);
      // Persist to server for cross-device sync
      const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
      const report = reports[0];
      const snapshot = { ...(report?.answers_snapshot || {}), dsa_mock_scores: newScores };
      if (report?.id) {
        await base44.entities.CRIReport.update(report.id, {
          topics_completed: newCompleted,
          answers_snapshot: snapshot,
        });
      } else {
        await base44.entities.CRIReport.create({
          user_id: userId,
          overall_cri: 0,
          topics_completed: newCompleted,
          answers_snapshot: snapshot,
        });
      }
    } catch (_) {}
  };

  const markTopicComplete = (topicId) => {
    if (completedTopics.includes(topicId)) return;
    const newCompleted = [...completedTopics, topicId];
    setCompletedTopics(newCompleted);
    saveProgress(newCompleted, mockScores);  // async, fire-and-forget
  };

  const getDSAModuleStatus = (ms) => {
    const allPassed = ALL_DSA_MOCK_TESTS.every(t => (ms[t.id] || 0) >= t.passingScore);
    const anyAttempted = ALL_DSA_MOCK_TESTS.some(t => ms[t.id] !== undefined);
    if (allPassed) return "passed";
    if (anyAttempted) return "in_progress";
    return "not_started";
  };

  const saveModuleStatus = async (ms) => {
    try {
      const userId = getUserId();
      if (!userId) return;
      const rawShared = localStorage.getItem(`tech_modules_${userId}`);
      const shared = rawShared ? JSON.parse(rawShared) : {};
      shared["dsa"] = getDSAModuleStatus(ms);
      localStorage.setItem(`tech_modules_${userId}`, JSON.stringify(shared));
      const allDone = TECH_MODULE_IDS.every(id => shared[id] === "passed");
      if (allDone) {
        const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
        const report = reports[0];
        const scores = { aptitude: report?.aptitude_score ?? 50, technical: 88, communication: report?.communication_score ?? 50, hr: report?.behavioral_score ?? 50 };
        const criResult = await base44.functions.invoke("calculateCRI", { scores });
        const cri = criResult.data?.cri || {};
        const updateData = { user_id: userId, technical_score: 88, overall_cri: cri.total_points ?? 0, cri_points: cri.total_points ?? 0, cri_stars: cri.total_stars ?? 0, placement_ready: cri.placement_ready ?? false, module_cri: cri.modules ?? {} };
        if (report?.id) await base44.entities.CRIReport.update(report.id, updateData);
        else await base44.entities.CRIReport.create(updateData);
      }
    } catch (_) {}
  };

  const handleMockComplete = ({ testId, score }) => {
    const newScores = { ...mockScores, [testId]: Math.max(score, mockScores[testId] || 0) };
    setMockScores(newScores);
    saveProgress(completedTopics, newScores);
    saveModuleStatus(newScores);
  };

  const progress = CURRICULUM.length > 0 ? Math.round((completedTopics.length / CURRICULUM.length) * 100) : 0;

  // ── Overview Screen ──────────────────────────────────────────────────────────
  if (view === "overview") {
    return (
      <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #eff6ff 0%, #f0f9ff 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">

          {/* Hero Banner */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl" style={{ minHeight: "260px" }}>
            <img
              src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&q=80"
              alt="Data Structures and Algorithms"
              className="w-full object-cover absolute inset-0"
              style={{ height: "260px" }}
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(30,58,95,0.88) 0%, rgba(37,99,235,0.80) 50%, rgba(29,78,216,0.70) 100%)" }} />
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-10" style={{ minHeight: "260px" }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-bold"
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", color: "white", backdropFilter: "blur(8px)" }}>
                <Code2 size={12} /> Technical Placement Preparation
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight drop-shadow-lg">
                DSA Mastery Program
              </h1>
              <p className="text-sm sm:text-base mt-3 max-w-xl text-white/85 leading-relaxed">
                Master Data Structures & Algorithms from Arrays to Graphs — with concept notes,
                cheat sheets, and timed mock tests for top tech company placement.
              </p>
              <div className="flex items-center gap-4 mt-5">
                {[
                  { label: "Topics", value: String(CURRICULUM.length) },
                  { label: "Practice Qs", value: "300+" },
                  { label: "Mock Tests", value: "3" },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center px-4 py-2 rounded-xl"
                    style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", backdropFilter: "blur(8px)" }}>
                    <p className="text-lg font-black text-white">{value}</p>
                    <p className="text-xs text-white/70">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Topics", value: CURRICULUM.length, icon: "📚", color: COLOR },
              { label: "Practice Questions", value: "300+", icon: "❓", color: "#7c3aed" },
              { label: "Mock Tests", value: "3", icon: "📝", color: "#f97316" },
              { label: "Pass Score", value: "70%", icon: "🎯", color: "#16a34a" },
            ].map(({ label, value, icon, color: c }) => (
              <div key={label} className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${c}15` }}>{icon}</div>
                <div>
                  <p className="text-xl font-black leading-tight" style={{ color: c }}>{value}</p>
                  <p className="text-xs" style={{ color: "#94a3b8" }}>{label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Curriculum Overview */}
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-3" style={{ border: "1px solid #e2e8f0" }}>
            <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>📋 Curriculum Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CURRICULUM.map((t, i) => (
                <div key={t.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                  style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 text-white"
                    style={{ background: completedTopics.includes(t.id) ? "#16a34a" : COLOR }}>
                    {completedTopics.includes(t.id) ? "✓" : i + 1}
                  </div>
                  <span className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{t.name}</span>
                  {completedTopics.includes(t.id) && <CheckCircle2 size={14} className="ml-auto" style={{ color: "#16a34a" }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Mock Test Status */}
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4" style={{ border: `2px solid ${BORDER}` }}>
            <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>🏆 DSA Mock Test Status</h3>
            <p className="text-sm" style={{ color: "#64748b" }}>
              Take all 3 timed mock tests to validate your DSA skills for tech placements.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {ALL_DSA_MOCK_TESTS.map((t, idx) => {
                const s = mockScores[t.id];
                const attempted = s !== undefined;
                const passed = attempted && s >= t.passingScore;
                const notQualified = attempted && !passed;
                return (
                  <div key={t.id} className="rounded-xl p-3 text-center"
                    style={{ background: passed ? "#dcfce7" : notQualified ? "#fff7ed" : "#f8fafc", border: `1px solid ${passed ? "#86efac" : notQualified ? "#fed7aa" : "#e2e8f0"}` }}>
                    <p className="text-xs font-bold" style={{ color: "#1e3a5f" }}>DSA Mock Test {idx + 1}</p>
                    <p className="text-lg font-black mt-1"
                      style={{ color: passed ? "#16a34a" : notQualified ? "#f97316" : "#94a3b8" }}>
                      {attempted ? `${s}%` : "—"}
                    </p>
                    <p className="text-xs font-bold mt-0.5"
                      style={{ color: passed ? "#16a34a" : notQualified ? "#f97316" : "#94a3b8" }}>
                      {passed ? "✅ Passed" : notQualified ? "❌ Not Qualified" : "Not Attempted"}
                    </p>
                    {notQualified && <p className="text-xs mt-1" style={{ color: "#f97316" }}>Retry to qualify</p>}
                  </div>
                );
              })}
            </div>
          </div>

          <button onClick={() => setView("curriculum")}
            className="w-full py-4 rounded-2xl text-lg font-black text-white flex items-center justify-center gap-3 transition-all hover:opacity-90"
            style={{ background: `linear-gradient(135deg, ${COLOR}, #1d4ed8)`, boxShadow: "0 8px 32px rgba(37,99,235,0.4)" }}>
            <Play size={20} />
            {completedTopics.length > 0 ? "Continue DSA Preparation →" : "Start DSA Preparation →"}
          </button>
        </div>
      </div>
    );
  }

  // ── Mock Test Screen ─────────────────────────────────────────────────────────
  if (view === "mock" && activeMock) {
    return (
      <div className="min-h-screen p-4 sm:p-8" style={{ background: "#f8fafc" }}>
        <div className="max-w-3xl mx-auto">
          <DSAMockTest
            test={activeMock}
            onComplete={(result) => { handleMockComplete(result); }}
            onClose={() => { setActiveMock(null); setView("curriculum"); }}
          />
        </div>
      </div>
    );
  }

  // ── Curriculum View ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen" style={{ background: "#f8fafc" }}>
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
        <div className="flex items-center gap-4 flex-wrap">
          <button onClick={() => setView("overview")}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold"
            style={{ background: "white", color: "#64748b", border: "1px solid #e2e8f0" }}>
            ← Overview
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-black" style={{ color: "#1e3a5f" }}>DSA Curriculum</h1>
            <p className="text-xs" style={{ color: "#64748b" }}>{completedTopics.length}/{CURRICULUM.length} topics completed</p>
          </div>
          <div className="text-right">
            <p className="font-black text-xl" style={{ color: COLOR }}>{progress}%</p>
            <p className="text-xs" style={{ color: "#94a3b8" }}>Progress</p>
          </div>
        </div>

        <div className="h-3 rounded-full overflow-hidden" style={{ background: "#dbeafe" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${COLOR}, #7c3aed)` }} />
        </div>

        <div className="space-y-3">
          {CURRICULUM.map((topic, i) => {
            const isCompleted = completedTopics.includes(topic.id);
            const isUnlocked = i === 0 || completedTopics.includes(CURRICULUM[i - 1].id);
            return (
              <TopicCard
                key={topic.id}
                topic={topic}
                index={i}
                isCompleted={isCompleted}
                isUnlocked={isUnlocked}
                onComplete={() => markTopicComplete(topic.id)}
              />
            );
          })}
        </div>

        {/* Mock Tests */}
        <div className="space-y-3 pt-4">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1" style={{ background: "#e2e8f0" }} />
            <span className="text-sm font-black px-4 py-2 rounded-full text-white"
              style={{ background: `linear-gradient(135deg, ${COLOR}, #7c3aed)` }}>
              🏆 DSA Mock Tests
            </span>
            <div className="h-px flex-1" style={{ background: "#e2e8f0" }} />
          </div>
          <div className="rounded-2xl p-4 text-sm" style={{ background: BG, border: `1px solid ${BORDER}` }}>
            <p className="font-bold" style={{ color: COLOR }}>⚠️ Mock Test Rules:</p>
            <p style={{ color: "#475569" }}>Timed tests · Answers revealed after submission · Score ≥70% to pass</p>
          </div>

          {ALL_DSA_MOCK_TESTS.map((test, idx) => {
            const testScore = mockScores[test.id];
            const attempted = testScore !== undefined;
            const passed = attempted && testScore >= test.passingScore;
            const notQualified = attempted && !passed;
            return (
              <div key={test.id} className="bg-white rounded-2xl p-5 shadow-sm"
                style={{ border: `2px solid ${passed ? "#86efac" : notQualified ? "#fed7aa" : "#e2e8f0"}` }}>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: passed ? "#dcfce7" : notQualified ? "#fff7ed" : BG, border: `1px solid ${passed ? "#86efac" : notQualified ? "#fed7aa" : BORDER}` }}>
                    {passed ? "🏆" : notQualified ? "🔄" : "💻"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>DSA Mock Test {idx + 1}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>
                      {test.company} · {test.totalQuestions} Qs · {test.duration} min · Pass: {test.passingScore}%
                    </p>
                    <div className="mt-2 flex items-center gap-2 flex-wrap">
                      {!attempted && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full"
                          style={{ background: "#f1f5f9", color: "#64748b", border: "1px solid #e2e8f0" }}>
                          ⬜ Not Attempted
                        </span>
                      )}
                      {passed && (
                        <>
                          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full"
                            style={{ background: "#dcfce7", color: "#16a34a", border: "1px solid #86efac" }}>
                            ✅ Passed
                          </span>
                          <span className="text-xs font-black" style={{ color: "#16a34a" }}>Score: {testScore}%</span>
                        </>
                      )}
                      {notQualified && (
                        <>
                          <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full"
                            style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>
                            ❌ Not Qualified
                          </span>
                          <span className="text-xs font-bold" style={{ color: "#f97316" }}>
                            Score: {testScore}% — Need {test.passingScore}% to pass
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <button onClick={() => { setActiveMock(test); setView("mock"); }}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black text-white flex-shrink-0 transition-all hover:opacity-90"
                    style={{ background: passed ? "#16a34a" : notQualified ? "linear-gradient(135deg, #f97316, #ea580c)" : `linear-gradient(135deg, ${COLOR}, #1d4ed8)` }}>
                    {passed ? <><RotateCcw size={12} /> Retake</> : notQualified ? <><RotateCcw size={12} /> Retry</> : <><Play size={12} /> Start</>}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function DSACurriculum() {
  return <AuthGuard><DSACurriculumInner /></AuthGuard>;
}
