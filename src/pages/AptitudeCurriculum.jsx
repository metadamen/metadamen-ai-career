import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { BookOpen, CheckCircle2, ArrowRight, Brain, Trophy, Star, Lock, Play, ChevronDown, ChevronUp, RotateCcw, Target, Zap, Loader2 } from "lucide-react";
import { getAIQuestions, validateQuestion } from "@/components/learning/AIQuestionEngine";
import AuthGuard from "@/components/auth/AuthGuard";
import AptitudeMockTest from "@/components/learning/AptitudeMockTest";
import { RATIO_PROPORTION_TOPIC, PERCENTAGE_TOPIC, PROFIT_LOSS_TOPIC, TSD_TOPIC, TIME_WORK_TOPIC, PIPES_CISTERNS_TOPIC, DI_TOPIC } from "@/components/learning/aptitudeData";
import { LCM_HCF_TOPIC, BOATS_STREAMS_TOPIC, DIVISIBILITY_TOPIC, REMAINDER_TOPIC, DIGITAL_SUM_TOPIC, SI_CI_TOPIC } from "@/components/learning/newTopicsData";
import { ALL_MOCK_TESTS } from "@/components/learning/aptitudeMockData";
import { getStoredAuthUserId } from "@/lib/studentAuth";

// Full ordered curriculum
const CURRICULUM = [
  {
    id: "topic-number-system",
    name: "Number System",
    lessons: ["Divisibility Rules", "LCM & HCF", "Remainders & Factors", "Prime Numbers", "Simplification"],
    lessonContent: [
      {
        title: "📘 Lesson 1 – What is Number System?",
        body: `🔹 Number System classifies numbers into types:
   Natural Numbers: 1, 2, 3, 4…
   Whole Numbers: 0, 1, 2, 3…
   Integers: …-2, -1, 0, 1, 2…
   Rational Numbers: p/q where q ≠ 0
   Prime Numbers: Divisible only by 1 and itself

📌 Key Rules:
• Divisibility by 2 → last digit even
• Divisibility by 3 → digit sum divisible by 3
• Divisibility by 9 → digit sum divisible by 9
• Divisibility by 11 → alternating digit sum divisible by 11

📌 Units Digit Cycles:
• 2: 2,4,8,6 (cycle 4)   • 3: 3,9,7,1 (cycle 4)
• 7: 7,9,3,1 (cycle 4)   • 9: 9,1 (cycle 2)
• 0,1,5,6: always same digit

🧠 MathGenZ AI Tip: Number system is the foundation of ALL aptitude!`,
      },
      {
        title: "📘 Lesson 2 – Remainders & Factors",
        body: `📌 Remainder Formula:
   Dividend = Divisor × Quotient + Remainder

📌 Shortcuts for Remainders:
• (a + b) mod n = ((a mod n) + (b mod n)) mod n
• (a × b) mod n = ((a mod n) × (b mod n)) mod n
• For powers: use cyclicity of (base mod divisor)

📌 Factors of a Number:
• If N = p^a × q^b × r^c (prime factorization)
• Total factors = (a+1)(b+1)(c+1)
• Factors of 36 = 2² × 3² → (2+1)(2+1) = 9 factors

📌 HCF & LCM Formula:
• LCM × HCF = Product of two numbers
• HCF divides LCM exactly

🧠 MathGenZ AI Tip: Practice digit sum, cyclicity and factor counting daily!`,
      },
    ],
    questions: [
      { q: "Find the LCM of 12, 18, and 24.", options: ["36", "72", "48", "96"], answer: 1 },
      { q: "What is the remainder when 256 is divided by 7?", options: ["1", "2", "4", "6"], answer: 3 },
      { q: "How many factors does 36 have?", options: ["6", "8", "9", "12"], answer: 2 },
      { q: "Units digit of 7^123?", options: ["1", "3", "7", "9"], answer: 1 },
      { q: "HCF of 48 and 72?", options: ["12", "18", "24", "36"], answer: 2 },
    ],
    practiceSets: [
      {
        label: "🟡 Medium – 20 Questions (Wipro / Infosys Pattern)",
        difficulty: "Medium",
        questions: [
          { q: "Remainder when 1234 ÷ 9?", options: ["1", "7", "4", "0"], answer: 0 },
          { q: "Remainder when 7^100 ÷ 6?", options: ["1", "2", "5", "0"], answer: 0 },
          { q: "Find remainder when 2^150 ÷ 7.", options: ["1", "2", "4", "6"], answer: 0 },
          { q: "Smallest number to add to 9876 to make it divisible by 9?", options: ["0", "3", "6", "9"], answer: 1 },
          { q: "Greatest 4-digit number divisible by 15?", options: ["9990", "9975", "9985", "9995"], answer: 0 },
          { q: "Find the HCF of 306 and 657.", options: ["9", "18", "27", "3"], answer: 0 },
          { q: "Find the LCM of 72 and 120.", options: ["240", "360", "480", "720"], answer: 1 },
          { q: "Two numbers HCF=12, LCM=180. One is 36. Find other.", options: ["48", "60", "72", "90"], answer: 1 },
          { q: "Product of two numbers is 2028, HCF is 12. LCM?", options: ["148", "156", "169", "172"], answer: 2 },
          { q: "Greatest number dividing 306, 657, 783 leaving same remainder?", options: ["3", "9", "27", "18"], answer: 1 },
          { q: "Units digit of 3^57?", options: ["1", "3", "7", "9"], answer: 1 },
          { q: "Units digit of 7^85?", options: ["1", "3", "7", "9"], answer: 2 },
          { q: "Units digit of (17^17 + 23^23)?", options: ["0", "2", "4", "6"], answer: 2 },
          { q: "Convert (101101)₂ to decimal.", options: ["43", "45", "47", "41"], answer: 1 },
          { q: "Decimal value of (3A)₁₆?", options: ["48", "52", "56", "58"], answer: 3 },
          { q: "How many factors does 360 have?", options: ["18", "20", "24", "30"], answer: 2 },
          { q: "Trailing zeros in 100!?", options: ["20", "22", "24", "25"], answer: 2 },
          { q: "Highest power of 3 in 100!?", options: ["44", "46", "48", "50"], answer: 2 },
          { q: "Smallest number divisible by 12, 15 and 20 leaving remainder 5?", options: ["60", "65", "55", "70"], answer: 1 },
          { q: "Find remainder when 9^25 ÷ 7.", options: ["0", "1", "2", "4"], answer: 2 },
        ]
      },
      {
        label: "🔴 Expert – 20 Questions (TCS / Oracle Pattern)",
        difficulty: "Hard",
        questions: [
          { q: "Find remainder when (7^100 + 7^99 + ... + 7 + 1) ÷ 6.", options: ["0", "1", "2", "3"], answer: 0 },
          { q: "Trailing zeros in 125!?", options: ["28", "30", "31", "25"], answer: 2 },
          { q: "LCM(a,b)=360, HCF(a,b)=12. Ordered pairs (a,b)?", options: ["4", "6", "8", "12"], answer: 2 },
          { q: "Remainder when 17^222 ÷ 100?", options: ["29", "49", "69", "89"], answer: 1 },
          { q: "Integers 1–10000 divisible by 4 but NOT 6?", options: ["1250", "1667", "1250", "834"], answer: 1 },
          { q: "Last two digits of 13^2023?", options: ["13", "93", "53", "73"], answer: 3 },
          { q: "Remainder when 3^1000 + 4^1000 ÷ 5?", options: ["0", "1", "2", "4"], answer: 2 },
          { q: "If 2x ≡ 1 (mod 7), smallest positive x?", options: ["2", "3", "4", "6"], answer: 2 },
          { q: "Units digit of (999 + 777)^55?", options: ["2", "6", "8", "0"], answer: 1 },
          { q: "Remainder when 11^123 ÷ 13?", options: ["1", "9", "12", "5"], answer: 3 },
          { q: "How many divisors does 7560 have?", options: ["48", "56", "64", "72"], answer: 2 },
          { q: "Highest power of 7 in 100!?", options: ["14", "15", "16", "17"], answer: 2 },
          { q: "Smallest number: divisible by 8, 9, 12 leaves remainder 5?", options: ["9", "27", "45", "77"], answer: 2 },
          { q: "3-digit numbers divisible by 9 with digit sum also = 9?", options: ["8", "10", "12", "15"], answer: 3 },
          { q: "Remainder of 1! + 2! + ... + 10! when ÷ 7?", options: ["4", "5", "6", "7"], answer: 1 },
          { q: "n³ - n is divisible by 6 because:", options: ["n(n-1)(n+1) = 3 consecutive", "n is always even", "n³ div by 6", "n-1 div by 6"], answer: 0 },
          { q: "Units digit of (17^17 × 13^13)?", options: ["1", "3", "7", "9"], answer: 0 },
          { q: "Find greatest 4-digit number divisible by 15, 20, 36.", options: ["9720", "9900", "9360", "9180"], answer: 1 },
          { q: "Remainder when 54321 ÷ 7.", options: ["1", "2", "3", "4"], answer: 3 },
          { q: "If product of two numbers = 2025 and HCF = 9, unordered pairs?", options: ["1", "2", "3", "4"], answer: 0 },
        ]
      }
    ]
  },
  { ...RATIO_PROPORTION_TOPIC, id: "topic-ratio-proportion" },
  { ...PERCENTAGE_TOPIC, id: "topic-percentage" },
  { ...PROFIT_LOSS_TOPIC, id: "topic-profit-loss" },
  { ...TSD_TOPIC, id: "topic-tsd" },
  { ...TIME_WORK_TOPIC, id: "topic-time-work" },
  { ...PIPES_CISTERNS_TOPIC, id: "topic-pipes-cisterns" },
  { ...DI_TOPIC, id: "topic-di" },
  LCM_HCF_TOPIC,
  BOATS_STREAMS_TOPIC,
  DIVISIBILITY_TOPIC,
  REMAINDER_TOPIC,
  DIGITAL_SUM_TOPIC,
  SI_CI_TOPIC,
];

// ─── Quiz component ───────────────────────────────────────────────────────────
function QuizBlock({ questions, color, onComplete }) {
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
              } else if (isSelected) { bg = "#eff6ff"; border = color; textColor = color; }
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
            style={{ background: color }}>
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

// ─── AI Quiz Block ─────────────────────────────────────────────────────────────
function AIQuizBlock({ topicName, difficulty, fallbackQuestions, color, onComplete, refreshKey }) {
  const [aiQuestions, setAiQuestions] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setAiQuestions(null);
    const count = fallbackQuestions.length || 10;
    const topic = `Aptitude - ${topicName} — TCS, Infosys, Wipro, Cognizant, Accenture campus placement patterns`;

    getAIQuestions(topic, "practice", count, difficulty || "Medium", fallbackQuestions, true)
      .then(qs => {
        if (cancelled) return;
        setAiQuestions(qs && qs.length >= 3 ? qs.slice(0, count) : fallbackQuestions);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) { setAiQuestions(fallbackQuestions); setLoading(false); }
      });
    return () => { cancelled = true; };
  }, [topicName, difficulty, refreshKey]);

  if (loading) {
    return (
      <div className="flex flex-col items-center gap-3 py-8">
        <Loader2 size={20} className="animate-spin" style={{ color: "#f97316" }} />
        <p className="text-sm font-semibold" style={{ color: "#64748b" }}>
          🤖 AI generating fresh {topicName} questions from TCS/Infosys/Wipro patterns...
        </p>
        <p className="text-xs" style={{ color: "#94a3b8" }}>Takes 5–10 seconds. Each attempt gets unique questions.</p>
      </div>
    );
  }

  return <QuizBlock questions={aiQuestions} color={color} onComplete={onComplete} />;
}

// ─── Lesson Card ──────────────────────────────────────────────────────────────
function LessonCard({ lesson, color, bg, border, index }) {
  const [expanded, setExpanded] = useState(index === 0);
  return (
    <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
      <button onClick={() => setExpanded(e => !e)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
        style={{ background: expanded ? bg : "#fafafa" }}>
        <span className="text-sm font-bold" style={{ color: expanded ? color : "#1e3a5f" }}>{lesson.title}</span>
        {expanded ? <ChevronUp size={14} style={{ color }} /> : <ChevronDown size={14} style={{ color: "#94a3b8" }} />}
      </button>
      {expanded && (
        <div className="px-4 py-4 bg-white" style={{ borderTop: `1px solid ${border}` }}>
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
  // Per-test refreshKey so every time a test is opened it gets fresh AI questions + reset state
  const [testRefreshKeys, setTestRefreshKeys] = useState({});
  const color = "#f97316"; const bg = "#fff7ed"; const border = "#fed7aa";

  const allTests = [
    { label: "🟢 Basic Practice Test", difficulty: "Easy", questions: topic.questions },
    ...(topic.practiceSets || [])
  ];

  return (
    <div id={topic.id} className="rounded-2xl overflow-hidden"
      style={{ border: `2px solid ${isCompleted ? "#16a34a" : isUnlocked ? border : "#e2e8f0"}`,
               background: isCompleted ? "#f0fdf4" : "white" }}>
      <button onClick={() => isUnlocked && setOpen(o => !o)}
        className="w-full flex items-center gap-4 px-5 py-4 text-left transition-all"
        style={{ background: isCompleted ? "#f0fdf4" : open ? bg : "white" }}>
        {/* Number badge */}
        <div className="w-9 h-9 rounded-xl flex items-center justify-center font-black text-sm flex-shrink-0"
          style={{ background: isCompleted ? "#16a34a" : isUnlocked ? color : "#e2e8f0", color: "white" }}>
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
        {isUnlocked && (open ? <ChevronUp size={16} style={{ color }} /> : <ChevronDown size={16} style={{ color: "#94a3b8" }} />)}
      </button>

      {open && isUnlocked && (
        <div className="px-5 pb-5 space-y-5" style={{ borderTop: `1px solid ${border}` }}>
          {/* Lesson Content */}
          {topic.lessonContent && (
            <div className="pt-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "#94a3b8" }}>📚 Concept Lessons</p>
              {topic.lessonContent.map((lesson, i) => (
                <LessonCard key={i} lesson={lesson} color={color} bg={bg} border={border} index={i} />
              ))}
            </div>
          )}

          {/* Practice Tests */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-px flex-1" style={{ background: border }} />
              <span className="text-xs font-black px-3 py-1 rounded-full text-white" style={{ background: color }}>
                ✅ Practice Tests
              </span>
              <div className="h-px flex-1" style={{ background: border }} />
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
                      // Increment refreshKey for this specific test slot → forces fresh AI questions + resets QuizBlock state
                      setTestRefreshKeys(prev => ({ ...prev, [idx]: (prev[idx] || 0) + 1 }));
                      setActiveTest(idx);
                    }
                  }}
                    className="rounded-xl px-3 py-2.5 text-left transition-all"
                    style={{ border: `2px solid ${isActive ? color : border}`, background: isActive ? bg : "#f8fafc" }}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-black" style={{ color: isActive ? color : "#1e3a5f" }}>Test {idx + 1}</span>
                      <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold"
                        style={{ background: `${dc}15`, color: dc }}>{test.difficulty}</span>
                    </div>
                    <p className="text-xs" style={{ color: "#64748b" }}>{test.questions.length} questions</p>
                    <p className="text-xs mt-0.5 font-semibold" style={{ color: isActive ? color : "#94a3b8" }}>
                      {isActive ? "▲ Hide" : "▶ Start"}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTest !== null && (
            <div className="rounded-xl overflow-hidden" style={{ border: `1px solid ${border}` }}>
              <div className="px-4 py-2.5 flex items-center justify-between"
                style={{ background: bg, borderBottom: `1px solid ${border}` }}>
                <span className="text-xs font-black" style={{ color }}>{allTests[activeTest].label}</span>
                <span className="text-xs" style={{ color: "#64748b" }}>{allTests[activeTest].questions.length} Qs · With Answers</span>
              </div>
              <div className="p-4">
                <AIQuizBlock
                  key={`${topic.id}-t${activeTest}-rk${testRefreshKeys[activeTest] || 0}`}
                  topicName={`${topic.name} - ${allTests[activeTest].difficulty || "Basic"} level`}
                  difficulty={allTests[activeTest].difficulty || "Easy"}
                  fallbackQuestions={allTests[activeTest].questions}
                  color={color}
                  refreshKey={testRefreshKeys[activeTest] || 0}
                  onComplete={activeTest === allTests.length - 1 && !isCompleted ? onComplete : undefined}
                />
              </div>
            </div>
          )}

          {/* Next Topic Banner */}
          {topic.nextTopic && (
            <div className="rounded-xl p-3 flex items-center gap-3"
              style={{ background: "#f0fdf4", border: "1px dashed #16a34a" }}>
              <span className="text-base">🎯</span>
              <div className="flex-1">
                <p className="text-xs font-black" style={{ color: "#16a34a" }}>Next: {topic.nextTopic.label}</p>
                <p className="text-xs" style={{ color: "#64748b" }}>Complete expert test to unlock!</p>
              </div>
              <button onClick={() => {
                const el = document.getElementById(topic.nextTopic.scrollId);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }} className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-black text-white"
                style={{ background: "#16a34a" }}>
                Go <ArrowRight size={11} />
              </button>
            </div>
          )}

          {/* Mark Complete button */}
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

// ─── Main Page ────────────────────────────────────────────────────────────────
function AptitudeCurriculumInner() {
  const [view, setView] = useState("overview"); // "overview" | "curriculum" | "mock"
  const [completedTopics, setCompletedTopics] = useState([]);
  const [activeMock, setActiveMock] = useState(null);
  const [mockScores, setMockScores] = useState({});
  const [qualified, setQualified] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    loadProgress();
  }, []);

  const getUserId = async () => {
    return getStoredAuthUserId();
  };

  const loadProgress = async () => {
    try {
      const userId = await getUserId();
      if (userId) {
        // Server is source of truth — always load from CRIReport first
        const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
        if (reports.length > 0) {
          const r = reports[0];
          setCompletedTopics(r.topics_completed || []);
          setMockScores(r.aptitude_mock_scores || {});
          setQualified(r.aptitude_module_qualified || false);
          // Sync server data back to localStorage as cache
          localStorage.setItem(`aptitude_progress_${userId}`, JSON.stringify({
            completedTopics: r.topics_completed || [],
            mockScores: r.aptitude_mock_scores || {},
            qualified: r.aptitude_module_qualified || false,
          }));
        } else {
          // No server record yet — start fresh (cross-device: don't trust stale local cache)
          setCompletedTopics([]);
          setMockScores({});
          setQualified(false);
        }
      }
    } catch (_) {}
    setLoadingData(false);
  };

  const markTopicComplete = async (topicId) => {
    if (completedTopics.includes(topicId)) return;
    const newCompleted = [...completedTopics, topicId];
    setCompletedTopics(newCompleted);
    try {
      const userId = await getUserId();
      if (userId) {
        const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
        if (reports.length > 0) {
          await base44.entities.CRIReport.update(reports[0].id, { topics_completed: newCompleted });
        } else {
          await base44.entities.CRIReport.create({ user_id: userId, overall_cri: 0, topics_completed: newCompleted });
        }
        // Update local cache
        const raw = localStorage.getItem(`aptitude_progress_${userId}`);
        const cache = raw ? JSON.parse(raw) : {};
        cache.completedTopics = newCompleted;
        localStorage.setItem(`aptitude_progress_${userId}`, JSON.stringify(cache));
      }
    } catch (_) {}
  };

  const handleMockComplete = async ({ testId, score, qualified: q }) => {
    const newScores = { ...mockScores, [testId]: score };
    setMockScores(newScores);
    const allQualified = ALL_MOCK_TESTS.every(t => (newScores[t.id] || 0) >= 88);
    const nowQualified = q || allQualified;
    if (nowQualified) setQualified(true);

    // Persist to server (source of truth for cross-device sync)
    const userId = await getUserId();
    if (userId) {
      try {
        const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
        const report = reports[0];
        const updateData = {
          aptitude_mock_scores: newScores,
          ...(nowQualified ? { aptitude_module_qualified: true } : {}),
        };
        if (report?.id) {
          await base44.entities.CRIReport.update(report.id, updateData);
        } else {
          await base44.entities.CRIReport.create({ user_id: userId, overall_cri: 0, ...updateData });
        }
        // Sync local cache
        const raw = localStorage.getItem(`aptitude_progress_${userId}`);
        const cache = raw ? JSON.parse(raw) : {};
        cache.mockScores = newScores;
        if (nowQualified) cache.qualified = true;
        localStorage.setItem(`aptitude_progress_${userId}`, JSON.stringify(cache));
      } catch (_) {}
    }
  };

  const progress = CURRICULUM.length > 0 ? Math.round((completedTopics.length / CURRICULUM.length) * 100) : 0;
  const allMocksAttempted = ALL_MOCK_TESTS.every(t => mockScores[t.id] !== undefined);
  const avgMockScore = allMocksAttempted
    ? Math.round(ALL_MOCK_TESTS.reduce((s, t) => s + (mockScores[t.id] || 0), 0) / ALL_MOCK_TESTS.length)
    : null;

  // Overview screen
  if (view === "overview") {
    return (
      <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #fff7ed 0%, #eff6ff 100%)" }}>
        <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
          {/* Hero Banner */}
          <div className="relative rounded-3xl overflow-hidden shadow-xl" style={{ minHeight: "260px" }}>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80"
              alt="Students preparing for campus placement"
              className="w-full h-full object-cover absolute inset-0"
              style={{ height: "260px" }}
            />
            {/* Overlay */}
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(30,58,95,0.85) 0%, rgba(37,99,235,0.75) 50%, rgba(249,115,22,0.65) 100%)" }} />
            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-10" style={{ minHeight: "260px" }}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 text-xs font-bold"
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)", color: "white", backdropFilter: "blur(8px)" }}>
                🎓 Campus Placement Preparation
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight drop-shadow-lg">
                Aptitude Mastery Program
              </h1>
              <p className="text-sm sm:text-base mt-3 max-w-xl text-white/85 leading-relaxed">
                Full campus placement aptitude curriculum — from Number System to Data Interpretation.
                Master every topic, ace the mock tests, and earn your ⭐ Aptitude Star.
              </p>
              <div className="flex items-center gap-4 mt-5">
                {[
                  { label: "Topics", value: String(CURRICULUM.length) },
                  { label: "Practice Qs", value: "600+" },
                  { label: "Pass Score", value: "≥88%" },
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
              { label: "Topics", value: CURRICULUM.length, icon: "📚", color: "#f97316" },
              { label: "Practice Qs", value: "600+", icon: "❓", color: "#2563eb" },
              { label: "Mock Tests", value: "3", icon: "📝", color: "#7c3aed" },
              { label: "Pass Score Needed", value: "88%", icon: "🎯", color: "#16a34a" },
            ].map(({ label, value, icon, color: c }) => (
              <div key={label} className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: `${c}15` }}>
                  {icon}
                </div>
                <div>
                  <p className="text-xl font-black leading-tight" style={{ color: c }}>{value}</p>
                  <p className="text-xs" style={{ color: "#94a3b8" }}>{label}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Curriculum List */}
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-3" style={{ border: "1px solid #e2e8f0" }}>
            <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>📋 Curriculum Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {CURRICULUM.map((t, i) => (
                <div key={t.id} className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                  style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                  <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 text-white"
                    style={{ background: completedTopics.includes(t.id) ? "#16a34a" : "#f97316" }}>
                    {completedTopics.includes(t.id) ? "✓" : i + 1}
                  </div>
                  <span className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{t.name}</span>
                  {completedTopics.includes(t.id) && <CheckCircle2 size={14} className="ml-auto" style={{ color: "#16a34a" }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Qualification zone */}
          <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4" style={{ border: "2px solid #fed7aa" }}>
            <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>🏆 Qualification: Aptitude Star</h3>
            <p className="text-sm" style={{ color: "#64748b" }}>
              Score ≥88% across all 3 placement mock tests to earn your ⭐ Aptitude Star in Career Orbit Dashboard.
            </p>
            <div className="grid grid-cols-3 gap-3">
              {ALL_MOCK_TESTS.map((t, idx) => {
                const s = mockScores[t.id];
                const attempted = s !== undefined;
                const passed = attempted && s >= 88;
                const notQualified = attempted && !passed;
                return (
                  <div key={t.id} className="rounded-xl p-3 text-center"
                    style={{ background: passed ? "#dcfce7" : notQualified ? "#fff7ed" : "#f8fafc", border: `1px solid ${passed ? "#86efac" : notQualified ? "#fed7aa" : "#e2e8f0"}` }}>
                    <p className="text-xs font-bold" style={{ color: "#1e3a5f" }}>Aptitude Mock Test {idx + 1}</p>
                    <p className="text-lg font-black mt-1"
                      style={{ color: passed ? "#16a34a" : notQualified ? "#f97316" : "#94a3b8" }}>
                      {attempted ? `${s}%` : "—"}
                    </p>
                    <p className="text-xs font-bold mt-0.5"
                      style={{ color: passed ? "#16a34a" : notQualified ? "#f97316" : "#94a3b8" }}>
                      {passed ? "✅ Passed" : notQualified ? "❌ Not Qualified" : "Not Attempted"}
                    </p>
                    {notQualified && (
                      <p className="text-xs mt-1" style={{ color: "#f97316" }}>Retry to qualify</p>
                    )}
                  </div>
                );
              })}
            </div>
            {qualified && (
              <div className="rounded-xl p-4 text-center space-y-2"
                style={{ background: "linear-gradient(135deg, #dcfce7, #eff6ff)", border: "2px solid #16a34a" }}>
                <p className="text-2xl">⭐🎉</p>
                <p className="font-black text-lg" style={{ color: "#16a34a" }}>Congratulations! Aptitude Module Qualified!</p>
                <p className="text-sm" style={{ color: "#475569" }}>
                  You've cracked the Aptitude module and are ready for campus placement aptitude rounds!
                  Head to Technical Module next. ⭐ Star added to your Career Orbit Dashboard.
                </p>
              </div>
            )}
          </div>

          <button onClick={() => setView("curriculum")}
            className="w-full py-4 rounded-2xl text-lg font-black text-white flex items-center justify-center gap-3 transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 8px 32px rgba(249,115,22,0.4)" }}>
            <Play size={20} />
            {completedTopics.length > 0 ? "Continue Aptitude Preparation →" : "Start Aptitude Preparation →"}
          </button>
        </div>
      </div>
    );
  }

  // Mock test view
  if (view === "mock" && activeMock) {
    return (
      <div className="min-h-screen p-4 sm:p-8" style={{ background: "#f8fafc" }}>
        <div className="max-w-3xl mx-auto">
          <AptitudeMockTest
            test={activeMock}
            existingScore={mockScores[activeMock.id]}
            onComplete={handleMockComplete}
            onClose={() => { setActiveMock(null); setView("curriculum"); loadProgress(); }}
          />
        </div>
      </div>
    );
  }

  // Curriculum view
  return (
    <div className="min-h-screen" style={{ background: "#f8fafc" }}>
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-5">
        {/* Header */}
        <div className="flex items-center gap-4 flex-wrap">
          <button onClick={() => setView("overview")}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold"
            style={{ background: "white", color: "#64748b", border: "1px solid #e2e8f0" }}>
            ← Overview
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-black" style={{ color: "#1e3a5f" }}>Aptitude Curriculum</h1>
            <p className="text-xs" style={{ color: "#64748b" }}>{completedTopics.length}/{CURRICULUM.length} topics completed</p>
          </div>
          <div className="text-right">
            <p className="font-black text-xl" style={{ color: "#f97316" }}>{progress}%</p>
            <p className="text-xs" style={{ color: "#94a3b8" }}>Progress</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-3 rounded-full overflow-hidden" style={{ background: "#fee2e2" }}>
          <div className="h-full rounded-full transition-all duration-700"
            style={{ width: `${progress}%`, background: "linear-gradient(90deg, #f97316, #2563eb)" }} />
        </div>

        {/* Topics */}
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

        {/* Mock Tests Section */}
        <div className="space-y-3 pt-4">
          <div className="flex items-center gap-3">
            <div className="h-px flex-1" style={{ background: "#e2e8f0" }} />
            <span className="text-sm font-black px-4 py-2 rounded-full text-white"
              style={{ background: "linear-gradient(135deg, #7c3aed, #2563eb)" }}>
              🏆 Placement Mock Tests
            </span>
            <div className="h-px flex-1" style={{ background: "#e2e8f0" }} />
          </div>
          <div className="rounded-2xl p-4 text-sm" style={{ background: "#eff6ff", border: "1px solid #bfdbfe" }}>
            <p className="font-bold" style={{ color: "#2563eb" }}>⚠️ Mock Test Rules:</p>
            <p style={{ color: "#475569" }}>Timed tests · No instant feedback · Score ≥88% on all 3 sets = Aptitude Star ⭐</p>
          </div>

          {ALL_MOCK_TESTS.map((test, idx) => {
            const testScore = mockScores[test.id];
            const attempted = testScore !== undefined;
            const passed = attempted && testScore >= test.passingScore;
            const notQualified = attempted && !passed;

            return (
              <div key={test.id} className="bg-white rounded-2xl p-5 shadow-sm"
                style={{ border: `2px solid ${passed ? "#86efac" : notQualified ? "#fed7aa" : "#e2e8f0"}` }}>
                <div className="flex items-center gap-4">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                    style={{ background: passed ? "#dcfce7" : notQualified ? "#fff7ed" : "#f8fafc", border: `1px solid ${passed ? "#86efac" : notQualified ? "#fed7aa" : "#e2e8f0"}` }}>
                    {passed ? "🏆" : notQualified ? "🔄" : "📝"}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>{test.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>
                      {test.company} · {test.totalQuestions} Qs · {test.duration} min · Pass: {test.passingScore}%
                    </p>

                    {/* Status badge */}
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
                          <span className="text-xs font-black" style={{ color: "#16a34a" }}>
                            Score: {testScore}%
                          </span>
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

                  {/* Action Button */}
                  <button onClick={() => { setActiveMock(test); setView("mock"); }}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-black text-white flex-shrink-0 transition-all hover:opacity-90"
                    style={{ background: passed ? "#16a34a" : notQualified ? "linear-gradient(135deg, #f97316, #ea580c)" : "linear-gradient(135deg, #f97316, #2563eb)" }}>
                    {passed ? (
                      <><RotateCcw size={12} /> Retake</>
                    ) : notQualified ? (
                      <><RotateCcw size={12} /> Retry</>
                    ) : (
                      <><Play size={12} /> Start</>
                    )}
                  </button>
                </div>
              </div>
            );
          })}

          {qualified && (
            <div className="rounded-2xl p-6 text-center space-y-3"
              style={{ background: "linear-gradient(135deg, #f0fdf4, #eff6ff)", border: "2px solid #16a34a" }}>
              <p className="text-4xl">⭐🎊</p>
              <h3 className="text-xl font-black" style={{ color: "#16a34a" }}>
                Congratulations! You've Cracked the Aptitude Module!
              </h3>
              <p className="text-sm" style={{ color: "#475569" }}>
                You're now ready for campus placement aptitude rounds! A ⭐ star has been added to your Career Orbit Dashboard.
                Your next challenge: <strong>Technical Module</strong>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AptitudeCurriculum() {
  return <AuthGuard><AptitudeCurriculumInner /></AuthGuard>;
}
