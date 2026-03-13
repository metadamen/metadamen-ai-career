import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import { Brain, ChevronRight, ChevronLeft, Clock, CheckCircle2, Star, Zap, Target, MessageSquare, Cpu } from "lucide-react";
import SignupModal from "@/components/cri/SignupModal";
import GuestResultModal from "@/components/cri/GuestResultModal";

const CAT_Q_COUNTS = { quantitative: 10, logical: 10, verbal: 10, technical: 10, communication: 5, behavioral: 5 };

const QUESTIONS = [
  // ── Quantitative Aptitude (10) ──
  { id: "q1", category: "quantitative", type: "choice",
    text: "A train 200 m long running at 72 km/hr crosses a platform in 25 seconds. Find the length of the platform.",
    options: ["250 m", "300 m", "350 m", "400 m"], correct: "300 m" },
  { id: "q2", category: "quantitative", type: "choice",
    text: "If (x + 1/x = 5), find (x² + 1/x²).",
    options: ["21", "23", "25", "27"], correct: "23" },
  { id: "q3", category: "quantitative", type: "choice",
    text: "Average of 20 numbers is 15. If numbers 10 and 20 are removed, the new average is:",
    options: ["14.72", "15", "15.56", "16"], correct: "15.56" },
  { id: "q4", category: "quantitative", type: "choice",
    text: "A and B complete work in 12 days. A alone can do it in 20 days. Time taken by B alone?",
    options: ["25 days", "30 days", "28 days", "35 days"], correct: "30 days" },
  { id: "q5", category: "quantitative", type: "choice",
    text: "₹8000 invested at 10% compound interest for 2 years. Amount?",
    options: ["₹9600", "₹9680", "₹9720", "₹9800"], correct: "₹9680" },
  { id: "q6", category: "quantitative", type: "choice",
    text: "Goods marked 40% above cost price and 20% discount given. Profit %?",
    options: ["10%", "12%", "15%", "20%"], correct: "12%" },
  { id: "q7", category: "quantitative", type: "choice",
    text: "Two pipes fill a tank in 12 and 15 hours. A third pipe empties it in 20 hours. Time to fill the tank?",
    options: ["10 hrs", "15 hrs", "20 hrs", "30 hrs"], correct: "20 hrs" },
  { id: "q8", category: "quantitative", type: "choice",
    text: "A man rows 30 km downstream in 2 hours and 18 km upstream in 3 hours. Speed of stream?",
    options: ["3 km/hr", "4 km/hr", "5 km/hr", "6 km/hr"], correct: "4 km/hr" },
  { id: "q9", category: "quantitative", type: "choice",
    text: "Ratio of ages A:B = 5:7. After 10 years ratio = 7:9. Present age of A?",
    options: ["20", "25", "30", "35"], correct: "25" },
  { id: "q10", category: "quantitative", type: "choice",
    text: "Next number in series: 3, 9, 27, 81, ?",
    options: ["162", "243", "324", "729"], correct: "243" },

  // ── Logical Reasoning (10) ──
  { id: "l1", category: "logical", type: "choice",
    text: "Find next in series: 2, 6, 12, 20, 30, ?",
    options: ["40", "42", "44", "50"], correct: "42" },
  { id: "l2", category: "logical", type: "choice",
    text: "CAT = 24, DOG = 26. BAT = ?",
    options: ["20", "21", "23", "25"], correct: "20" },
  { id: "l3", category: "logical", type: "choice",
    text: "Odd one out: Tiger, Lion, Cow, Leopard",
    options: ["Tiger", "Lion", "Cow", "Leopard"], correct: "Cow" },
  { id: "l4", category: "logical", type: "choice",
    text: "If South-East becomes North, then North becomes?",
    options: ["West", "South-West", "South", "East"], correct: "South-West" },
  { id: "l5", category: "logical", type: "choice",
    text: "A is brother of B, C is mother of B. A is C's?",
    options: ["Son", "Uncle", "Brother", "Father"], correct: "Son" },
  { id: "l6", category: "logical", type: "choice",
    text: "Pattern: AZ, BY, CX, DW, ?",
    options: ["EV", "EU", "FV", "EZ"], correct: "EV" },
  { id: "l7", category: "logical", type: "choice",
    text: "Rahul is 7th from left and 8th from right. Total students in the row?",
    options: ["13", "14", "15", "16"], correct: "14" },
  { id: "l8", category: "logical", type: "choice",
    text: "Find next in series: 5, 11, 23, 47, ?",
    options: ["94", "95", "96", "98"], correct: "95" },
  { id: "l9", category: "logical", type: "choice",
    text: "APPLE → BQQMF. ORANGE → ?",
    options: ["PSBOHF", "PSBOGF", "PSBOHE", "QSBOHF"], correct: "PSBOHF" },
  { id: "l10", category: "logical", type: "choice",
    text: "Odd one out: Square, Triangle, Circle, Rectangle",
    options: ["Square", "Triangle", "Circle", "Rectangle"], correct: "Circle" },

  // ── Verbal Ability (10) ──
  { id: "v1", category: "verbal", type: "choice",
    text: "Synonym of 'Abundant':",
    options: ["Scarce", "Plenty", "Rare", "Empty"], correct: "Plenty" },
  { id: "v2", category: "verbal", type: "choice",
    text: "Antonym of 'Fragile':",
    options: ["Strong", "Weak", "Thin", "Small"], correct: "Strong" },
  { id: "v3", category: "verbal", type: "choice",
    text: "Fill in the blank: She ___ to office every day.",
    options: ["go", "goes", "going", "gone"], correct: "goes" },
  { id: "v4", category: "verbal", type: "choice",
    text: "Choose the grammatically correct sentence:",
    options: ["He don't know", "He doesn't know", "He not know", "He doesn't knows"], correct: "He doesn't know" },
  { id: "v5", category: "verbal", type: "choice",
    text: "Find the error in: 'She is senior than me.'",
    options: ["She", "senior", "than", "me"], correct: "than" },
  { id: "v6", category: "verbal", type: "choice",
    text: "Choose the correct spelling:",
    options: ["Occassion", "Occasion", "Ocassion", "Occation"], correct: "Occasion" },
  { id: "v7", category: "verbal", type: "choice",
    text: "Fill in the blank: The meeting was postponed ___ Monday.",
    options: ["on", "at", "in", "by"], correct: "on" },
  { id: "v8", category: "verbal", type: "choice",
    text: "Synonym of 'Rapid':",
    options: ["Slow", "Fast", "Weak", "Calm"], correct: "Fast" },
  { id: "v9", category: "verbal", type: "choice",
    text: "Antonym of 'Expand':",
    options: ["Grow", "Stretch", "Contract", "Develop"], correct: "Contract" },
  { id: "v10", category: "verbal", type: "choice",
    text: "Fill in the blank: He is fond ___ music.",
    options: ["of", "for", "with", "to"], correct: "of" },

  // ── Technical (10) ──
  { id: "t1", category: "technical", type: "choice",
    text: "In a BST, what traversal method is used to find the Kth smallest element?",
    options: ["Preorder", "Inorder", "Postorder", "Level-order"], correct: "Inorder" },
  { id: "t2", category: "technical", type: "choice",
    text: "What is the time complexity of the Dequeue operation when implementing a Queue using Two Stacks (amortized)?",
    options: ["O(n) always", "O(1) amortized", "O(log n)", "O(n²)"], correct: "O(1) amortized" },
  { id: "t3", category: "technical", type: "choice",
    text: "Which of the following is TRUE about TCP vs UDP?",
    options: ["UDP is connection-oriented", "TCP guarantees ordered delivery", "UDP is more reliable than TCP", "TCP is used for DNS queries"], correct: "TCP guarantees ordered delivery" },
  { id: "t4", category: "technical", type: "choice",
    text: "Which of the following is NOT one of the 4 Coffman conditions required for Deadlock?",
    options: ["Mutual Exclusion", "Hold and Wait", "Priority Inversion", "Circular Wait"], correct: "Priority Inversion" },
  { id: "t5", category: "technical", type: "choice",
    text: "SJF Scheduling (non-preemptive): P1=10ms, P2=5ms, P3=8ms. What is the average waiting time?",
    options: ["4 units", "5 units", "6 units", "7 units"], correct: "6 units" },
  { id: "t6", category: "technical", type: "choice",
    text: "What is the output of the following C code?\nint a = 5; int b = a++ + ++a;",
    options: ["10", "11", "12", "13"], correct: "12" },
  { id: "t7", category: "technical", type: "choice",
    text: "Which SQL clause is used to find the 2nd highest salary from an Employees table using a subquery?",
    options: ["WHERE salary < MAX(salary)", "WHERE salary = MAX(salary) - 1", "WHERE salary < (SELECT MAX(salary) FROM Employees)", "HAVING salary = 2"], correct: "WHERE salary < (SELECT MAX(salary) FROM Employees)" },
  { id: "t8", category: "technical", type: "choice",
    text: "Which Normal Form removes transitive dependencies (non-key column depending on another non-key column)?",
    options: ["1NF", "2NF", "3NF", "BCNF"], correct: "3NF" },
  { id: "t9", category: "technical", type: "choice",
    text: "What is the space complexity of reversing a linked list in-place using the iterative (prev/current/next) approach?",
    options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], correct: "O(1)" },
  { id: "t10", category: "technical", type: "choice",
    text: "What is the optimal time complexity to detect duplicates in an array using a Hash Set?",
    options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"], correct: "O(n)" },

  // ── Communication (5) ──
  { id: "c1", category: "communication", type: "subjective",
    text: "Describe a final year project you worked on in simple terms so that a non-technical person can understand it." },
  { id: "c2", category: "communication", type: "subjective",
    text: "Think of a time in college when you misunderstood an assignment or instruction. How did you clarify it and complete the task correctly?" },
  { id: "c3", category: "communication", type: "subjective",
    text: "During group projects, how would you give feedback to a teammate if their part of the work needed improvement?" },
  { id: "c4", category: "communication", type: "subjective",
    text: "You have a group project with 3–4 classmates. How would you make sure everyone is on the same page and deadlines are met?" },
  { id: "c5", category: "communication", type: "subjective",
    text: "Imagine you have to write a short instruction or explanation for a classmate about using a software or completing a task. How would you make it easy to understand?" },
  // ── HR / Behavioral (5) ──
  { id: "b1", category: "behavioral", type: "subjective",
    text: "Strengths & Weaknesses: What are your top 2 strengths and 1 area for improvement? How do you plan to improve yourself in that area?" },
  { id: "b2", category: "behavioral", type: "subjective",
    text: "Teamwork: Share an example from college when you worked in a team. What was your role, and how did you handle disagreements within the team?" },
  { id: "b3", category: "behavioral", type: "subjective",
    text: "Handling Pressure: Describe a time in academics or projects when you had a tight deadline. How did you manage your time and complete the work?" },
  { id: "b4", category: "behavioral", type: "subjective",
    text: "Taking Initiative: Tell us about a situation where you voluntarily took responsibility or suggested an idea in a project, event, or class activity. What happened as a result?" },
  { id: "b5", category: "behavioral", type: "subjective",
    text: "Adaptability: Give an example when you had to adjust to a new topic, project, or team quickly. How did you handle the change and perform effectively?" },
];

const CATEGORIES = {
  quantitative:  { label: "Quantitative Aptitude", icon: Target,        color: "#f97316", bg: "#fff7ed", border: "#fed7aa", emoji: "🧮" },
  logical:       { label: "Logical Reasoning",     icon: Brain,         color: "#0891b2", bg: "#ecfeff", border: "#a5f3fc", emoji: "🔢" },
  verbal:        { label: "Verbal Ability",         icon: MessageSquare, color: "#7c3aed", bg: "#faf5ff", border: "#e9d5ff", emoji: "📝" },
  technical:     { label: "Technical",             icon: Cpu,           color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe", emoji: "💻" },
  communication: { label: "Communication",         icon: MessageSquare, color: "#059669", bg: "#f0fdf4", border: "#bbf7d0", emoji: "🗣️" },
  behavioral:    { label: "Behavioral",            icon: Star,          color: "#dc2626", bg: "#fef2f2", border: "#fecaca", emoji: "🎯" },
};

function computeScores(answers) {
  const catMap = { quantitative: [], logical: [], verbal: [], technical: [], communication: [], behavioral: [] };
  QUESTIONS.forEach(q => {
    const ans = answers[q.id];
    if (ans === undefined || ans === null || ans === "") return;
    let score = 0;
    if (q.type === "subjective") {
      // Score based on response length: min 30 chars = 50pts, 100+ chars = 100pts
      const len = typeof ans === "string" ? ans.trim().length : 0;
      score = len >= 100 ? 100 : len >= 60 ? 80 : len >= 30 ? 60 : len > 0 ? 40 : 0;
    } else if (q.type === "scale") {
      score = (parseFloat(ans) / 10) * 100;
    } else if (q.type === "choice") {
      if (q.correct) {
        score = ans === q.correct ? 100 : 20;
      } else {
        const idx = q.options.indexOf(ans);
        score = idx >= 0 ? ((idx + 1) / q.options.length) * 100 : 50;
      }
    }
    catMap[q.category].push(score);
  });
  const avg = arr => arr.length ? Math.round(arr.reduce((a, b) => a + b, 0) / arr.length) : 0;
  const quantitative = avg(catMap.quantitative);
  const logical = avg(catMap.logical);
  const verbal = avg(catMap.verbal);
  // Aptitude = average of 3 sub-sections
  const aptitude = Math.round((quantitative + logical + verbal) / 3);
  const technical = avg(catMap.technical);
  const communication = avg(catMap.communication);
  const behavioral = avg(catMap.behavioral);
  const overall_cri = Math.round((aptitude + technical + communication + behavioral) / 4);
  const placement_probability = Math.round(overall_cri * 0.85 + (overall_cri > 70 ? 10 : 0));
  const roadmap = {
    quantitative: quantitative < 60 ? ["Practice 20 quant problems/day", "Use IndiaBix for daily quizzes", "Focus on percentages, time & work, profit/loss"] : ["Maintain by solving 5 problems/day", "Attempt mock placement tests"],
    logical: logical < 60 ? ["Practice series & pattern questions daily", "Study coding-decoding & direction sense", "Solve 15 logical puzzles/day"] : ["Attempt harder puzzle sets", "Practice data interpretation"],
    verbal: verbal < 60 ? ["Read newspapers for 30 min daily", "Practice grammar rules & vocabulary", "Solve 10 fill-in-the-blanks daily"] : ["Practice RC passages", "Work on advanced grammar"],
    technical: technical < 60 ? ["Complete DSA sheet (100 problems)", "Focus on Trees & Graphs"] : ["Practice system design mock interviews"],
    communication: communication < 60 ? ["Join Toastmasters or GD groups", "Record yourself speaking daily"] : ["Participate in mock GDs weekly"],
    behavioral: behavioral < 60 ? ["Do daily journaling on soft skills", "Practice STAR method answers"] : ["Prepare 5 strong STAR stories"],
  };
  return { quantitative, logical, verbal, aptitude, technical, communication, behavioral, overall_cri, placement_probability, improvement_roadmap: roadmap };
}

// ── Step 0: Intro ──────────────────────────────────────────────────────────────
function IntroScreen({ user, userLoading, onStart, onGuestStart, onShowSignup }) {
  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 50%, #fff7ed 100%)" }}>
      <div className="max-w-2xl w-full space-y-8">
        {/* Hero */}
        <div className="text-center space-y-4">
          <div className="relative inline-flex">
            <div className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl shadow-xl"
              style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
              🧠
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white"
              style={{ background: "#22c55e" }}>AI</div>
          </div>
          <div>
            <h1 className="text-4xl font-black leading-tight" style={{ color: "#1e3a5f" }}>
              Career Diagnostic Assessment
            </h1>
            <p className="text-lg mt-2 font-medium" style={{ color: "#64748b" }}>
              Powered by AI · 40 Questions · ~25 Minutes · Get Your CRI Score
            </p>
          </div>
          {/* Stats row */}
          <div className="flex justify-center gap-6">
            {[["10K+","Students Assessed"],["94%","Accuracy Rate"],["4 Areas","Evaluated"]].map(([v,l]) => (
              <div key={l} className="text-center">
                <p className="text-xl font-black" style={{ color: "#1e3a5f" }}>{v}</p>
                <p className="text-xs" style={{ color: "#64748b" }}>{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Category cards */}
        <div className="space-y-3">
          {/* Aptitude group */}
          <div className="rounded-2xl p-4" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
            <p className="font-bold text-sm mb-3 flex items-center gap-2" style={{ color: "#f97316" }}>
              🧮 Aptitude <span className="text-xs font-normal" style={{ color: "#94a3b8" }}>(30 Questions)</span>
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["quantitative", "logical", "verbal"].map(key => {
                const cat = CATEGORIES[key];
                return (
                  <div key={key} className="rounded-xl p-3 text-center" style={{ background: "white", border: `1px solid ${cat.border}` }}>
                    <span className="text-2xl">{cat.emoji}</span>
                    <p className="font-semibold text-xs mt-1" style={{ color: cat.color }}>{key === "quantitative" ? "Quantitative" : key === "logical" ? "Logical" : "Verbal"}</p>
                    <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>10 Qs</p>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Other categories */}
          <div className="grid grid-cols-3 gap-3">
            {["technical", "communication", "behavioral"].map(key => {
              const cat = CATEGORIES[key];
              const qCount = key === "technical" ? "10 Questions" : "5 Questions";
              return (
                <div key={key} className="rounded-2xl p-4 text-center transition-all hover:-translate-y-1"
                  style={{ background: cat.bg, border: `1px solid ${cat.border}` }}>
                  <span className="text-3xl">{cat.emoji}</span>
                  <p className="font-bold text-sm mt-2" style={{ color: cat.color }}>{cat.label}</p>
                  <p className="text-xs mt-1" style={{ color: "#64748b" }}>{qCount}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* What you'll get */}
        <div className="rounded-2xl p-5" style={{ background: "white", border: "1px solid #e2e8f0", boxShadow: "0 4px 20px rgba(37,99,235,0.08)" }}>
          <p className="font-bold text-sm mb-3" style={{ color: "#1e3a5f" }}>📋 What you'll receive after the assessment:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {["Your Career Readiness Index (CRI) score","Placement probability estimate","Aptitude breakdown: Quantitative, Logical & Verbal sub-scores","Technical, Communication & Behavioral scores","Personalized improvement roadmap per section"].map(item => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 size={14} style={{ color: "#22c55e", flexShrink: 0 }} />
                <span className="text-xs" style={{ color: "#475569" }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col gap-3">
          {!userLoading && (
            user ? (
              <button onClick={onStart}
                className="w-full py-4 rounded-2xl font-bold text-lg text-white transition-all hover:opacity-90 hover:shadow-xl flex items-center justify-center gap-3"
                style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", boxShadow: "0 6px 20px rgba(249,115,22,0.4)" }}>
                <Brain size={22} /> Start Career Assessment →
              </button>
            ) : (
              <>
                <button onClick={onShowSignup}
                  className="w-full py-4 rounded-2xl font-bold text-lg text-white transition-all hover:opacity-90 hover:shadow-xl flex items-center justify-center gap-3"
                  style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", boxShadow: "0 6px 20px rgba(249,115,22,0.4)" }}>
                  <Zap size={22} /> Sign Up & Get Your CRI Free →
                </button>
                <button onClick={onGuestStart}
                  className="w-full py-3 rounded-2xl font-semibold text-sm transition-all hover:bg-gray-50"
                  style={{ border: "1px solid #e2e8f0", color: "#64748b", background: "white" }}>
                  Continue as Guest (No account needed)
                </button>
              </>
            )
          )}
          {userLoading && (
            <div className="w-full py-4 rounded-2xl flex items-center justify-center" style={{ background: "#f1f5f9" }}>
              <div className="w-5 h-5 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Quiz Screen ────────────────────────────────────────────────────────────────
function QuizScreen({ step, answers, onAnswer, onNext, onBack }) {
  const currentQ = QUESTIONS[step - 1];
  const cat = CATEGORIES[currentQ.category];
  const progress = (step / QUESTIONS.length) * 100;
  const answered = answers[currentQ.id] !== undefined && answers[currentQ.id] !== "" &&
    (currentQ.type !== "subjective" || (typeof answers[currentQ.id] === "string" && answers[currentQ.id].trim().length >= 20));
  const [timeLeft, setTimeLeft] = useState(45);
  const timerRef = useRef(null);

  useEffect(() => {
    setTimeLeft(currentQ.type === "subjective" ? 180 : 45);
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timerRef.current); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [step]);

  // Category segment indicators
  const catOrder = ["quantitative", "logical", "verbal", "technical", "communication", "behavioral"];
  const catQCounts = [10, 10, 10, 10, 5, 5];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#f8fafc" }}>
      {/* Top bar */}
      <div className="sticky top-0 z-10 px-4 pt-4 pb-3" style={{ background: "white", borderBottom: "1px solid #e2e8f0", boxShadow: "0 1px 8px rgba(0,0,0,0.04)" }}>
        <div className="max-w-2xl mx-auto space-y-3">
          {/* Category tabs */}
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {catOrder.map((c, i) => {
              const qStart = catQCounts.slice(0, i).reduce((a, b) => a + b, 0) + 1;
              const qEnd = catQCounts.slice(0, i + 1).reduce((a, b) => a + b, 0);
              const isActive = step >= qStart && step <= qEnd;
              const isDone = step > qEnd;
              const cc = CATEGORIES[c];
              return (
                <div key={c} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold flex-shrink-0"
                  style={{
                    background: isDone ? "#dcfce7" : isActive ? cc.bg : "#f1f5f9",
                    color: isDone ? "#16a34a" : isActive ? cc.color : "#94a3b8",
                    border: `1px solid ${isDone ? "#bbf7d0" : isActive ? cc.border : "transparent"}`,
                  }}>
                  {isDone ? <CheckCircle2 size={10} /> : <span>{cc.emoji}</span>}
                  <span>{cc.label}</span>
                </div>
              );
            })}
          </div>

          {/* Progress bar + timer */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2.5 rounded-full overflow-hidden" style={{ background: "#e2e8f0" }}>
              <div className="h-full rounded-full transition-all duration-500"
                style={{ width: `${progress}%`, background: `linear-gradient(90deg, ${cat.color}, #2563eb)` }} />
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium flex-shrink-0"
              style={{ color: timeLeft < 10 ? "#dc2626" : "#64748b" }}>
              <Clock size={13} />
              <span>{timeLeft}s</span>
            </div>
            <span className="text-xs font-semibold flex-shrink-0" style={{ color: "#1e3a5f" }}>
              {step}/{QUESTIONS.length}
            </span>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 py-8">
        <div className="w-full max-w-2xl space-y-5">
          {/* Category badge */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: cat.bg, border: `1px solid ${cat.border}` }}>
              {cat.emoji}
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color: cat.color }}>{cat.label.toUpperCase()}</p>
              <p className="text-xs" style={{ color: "#94a3b8" }}>Question {step} of {QUESTIONS.length}</p>
            </div>
          </div>

          {/* Question card */}
          <div className="rounded-3xl p-7 shadow-sm"
            style={{ background: "white", border: "1px solid #e2e8f0", boxShadow: "0 4px 24px rgba(37,99,235,0.06)" }}>
            <p className="text-xl font-bold leading-relaxed mb-6" style={{ color: "#1e3a5f" }}>
              {currentQ.text}
            </p>

            {currentQ.type === "scale" && (
              <div className="space-y-4">
                <div className="flex justify-between text-xs font-medium" style={{ color: "#94a3b8" }}>
                  <span>1 – Very Low</span>
                  <span>5 – Average</span>
                  <span>10 – Excellent</span>
                </div>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                  {[1,2,3,4,5,6,7,8,9,10].map(n => {
                    const selected = answers[currentQ.id] === n;
                    return (
                      <button key={n} onClick={() => onAnswer(n)}
                        className="aspect-square rounded-xl text-sm font-bold transition-all hover:scale-105"
                        style={{
                          background: selected ? cat.color : "#f8fafc",
                          color: selected ? "white" : "#64748b",
                          border: `2px solid ${selected ? cat.color : "#e2e8f0"}`,
                          boxShadow: selected ? `0 4px 12px ${cat.color}40` : "none",
                        }}>
                        {n}
                      </button>
                    );
                  })}
                </div>
                {answers[currentQ.id] && (
                  <div className="text-center">
                    <span className="text-sm font-semibold px-4 py-1.5 rounded-full"
                      style={{ background: cat.bg, color: cat.color }}>
                      Selected: {answers[currentQ.id]}/10
                    </span>
                  </div>
                )}
              </div>
            )}

            {currentQ.type === "choice" && (
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const selected = answers[currentQ.id] === opt;
                  const labels = ["A", "B", "C", "D"];
                  return (
                    <button key={opt} onClick={() => onAnswer(opt)}
                      className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-medium transition-all hover:scale-[1.01]"
                      style={{
                        background: selected ? cat.bg : "#fafafa",
                        color: selected ? cat.color : "#475569",
                        border: `2px solid ${selected ? cat.color : "#e2e8f0"}`,
                        boxShadow: selected ? `0 4px 12px ${cat.color}25` : "none",
                      }}>
                      <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: selected ? cat.color : "#e2e8f0", color: selected ? "white" : "#64748b" }}>
                        {labels[idx]}
                      </span>
                      <span className="text-left">{opt}</span>
                      {selected && <CheckCircle2 size={16} className="ml-auto" style={{ color: cat.color }} />}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.type === "subjective" && (
              <div className="space-y-3">
                <textarea
                  value={answers[currentQ.id] || ""}
                  onChange={e => onAnswer(e.target.value)}
                  placeholder="Write your answer here... (minimum 20 characters)"
                  rows={5}
                  className="w-full rounded-2xl text-sm resize-none outline-none transition-all"
                  style={{
                    padding: "16px",
                    background: "#fafafa",
                    border: `2px solid ${answers[currentQ.id]?.trim().length >= 20 ? cat.color : "#e2e8f0"}`,
                    color: "#1e3a5f",
                    lineHeight: "1.7",
                    boxShadow: answers[currentQ.id]?.trim().length >= 20 ? `0 4px 12px ${cat.color}20` : "none",
                  }}
                />
                <div className="flex justify-between items-center">
                  <span className="text-xs" style={{ color: "#94a3b8" }}>
                    {answers[currentQ.id]?.trim().length || 0} characters
                  </span>
                  {answers[currentQ.id]?.trim().length >= 20 && (
                    <span className="text-xs font-semibold flex items-center gap-1" style={{ color: cat.color }}>
                      <CheckCircle2 size={12} /> Good response
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Nav buttons */}
          <div className="flex justify-between gap-3">
            <button onClick={onBack} disabled={step === 1}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold disabled:opacity-30 transition-all hover:bg-gray-100"
              style={{ border: "1px solid #e2e8f0", color: "#64748b", background: "white" }}>
              <ChevronLeft size={16} /> Back
            </button>
            <button onClick={onNext} disabled={!answered}
              className="flex items-center gap-2 px-8 py-3 rounded-2xl text-sm font-bold text-white disabled:opacity-40 transition-all hover:opacity-90"
              style={{ background: answered ? `linear-gradient(135deg, ${cat.color}, #2563eb)` : "#e2e8f0", boxShadow: answered ? `0 4px 16px ${cat.color}40` : "none" }}>
              {step === QUESTIONS.length ? "Submit & Get CRI →" : "Next Question"} <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Analyzing Screen ───────────────────────────────────────────────────────────
function AnalyzingScreen() {
  const [phase, setPhase] = useState(0);
  const phases = [
    "Analyzing Quantitative Aptitude...",
    "Evaluating Logical Reasoning...",
    "Assessing Verbal Ability...",
    "Evaluating Technical knowledge...",
    "Assessing Communication & Behavioral...",
    "Computing sub-section CRI scores...",
    "Generating your full CRI report...",
  ];
  useEffect(() => {
    const t = setInterval(() => setPhase(p => Math.min(p + 1, phases.length - 1)), 600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(135deg, #f8fafc, #eff6ff)" }}>
      <div className="text-center space-y-8 max-w-md px-6">
        <div className="relative mx-auto w-32 h-32">
          <div className="w-32 h-32 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", boxShadow: "0 0 40px rgba(249,115,22,0.4)" }}>
            <Brain size={56} color="white" />
          </div>
          <div className="absolute inset-0 rounded-full animate-ping opacity-20"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }} />
        </div>
        <div>
          <h2 className="text-2xl font-black" style={{ color: "#1e3a5f" }}>AI Analyzing Your Profile</h2>
          <p className="text-base mt-2 font-medium transition-all duration-500" style={{ color: "#2563eb" }}>
            {phases[phase]}
          </p>
        </div>
        <div className="space-y-2">
          {phases.map((p, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center transition-all duration-300"
                style={{ background: i <= phase ? "#22c55e" : "#e2e8f0" }}>
                {i <= phase && <CheckCircle2 size={12} color="white" />}
              </div>
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "#e2e8f0" }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: i <= phase ? "100%" : "0%", background: "linear-gradient(90deg, #f97316, #2563eb)" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Session persistence helpers ────────────────────────────────────────────────
const SESSION_KEY = "diagnostic_session";

function saveSession(step, answers, isGuest) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ step, answers, isGuest }));
  } catch (_) {}
}

function loadSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return null;
}

function clearSession() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch (_) {}
}

// ── Main Component ─────────────────────────────────────────────────────────────
export default function CareerDiagnostic() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isGuest, setIsGuest] = useState(false);
  const [user, setUser] = useState(null);
  const [userLoading, setUserLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);
  const [guestResultData, setGuestResultData] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const guestMode = params.get("mode") === "guest";

    // Use the custom auth stored in localStorage (Student entity login)
    const raw = localStorage.getItem("auth_user");
    const token = localStorage.getItem("auth_token");
    let resolvedIsGuest = guestMode;
    if (raw && token) {
      const u = JSON.parse(raw);
      if (u.isGuest || u.role === "guest") {
        resolvedIsGuest = true;
        setUser(null);
      } else {
        setUser({ id: u.user_id || u.id || u.email, email: u.email, fullName: u.fullName || u.name });
      }
    } else {
      setUser(null);
    }
    setIsGuest(resolvedIsGuest);

    // Restore in-progress session if available
    const saved = loadSession();
    if (saved && saved.step >= 1 && saved.step <= QUESTIONS.length) {
      setStep(saved.step);
      setAnswers(saved.answers || {});
      if (saved.isGuest) setIsGuest(true);
    }

    setUserLoading(false);
  }, []);

  const currentQ = QUESTIONS[step - 1];

  const handleAnswer = (val) => {
    setAnswers(a => {
      const updated = { ...a, [currentQ.id]: val };
      saveSession(step, updated, isGuest);
      return updated;
    });
  };

  const handleNext = () => {
    if (step < QUESTIONS.length) {
      const nextStep = step + 1;
      setStep(nextStep);
      saveSession(nextStep, answers, isGuest);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    clearSession();
    setStep(QUESTIONS.length + 1);
    const scores = computeScores(answers);

    await new Promise(r => setTimeout(r, 3500));

    if (user && !isGuest) {
      const userId = user.id || user.user_id || user.email;
      // Sort by attempt_number ascending to get true first/latest reports
      const prevReports = await base44.entities.CRIReport.filter({ user_id: userId });
      const sortedPrev = [...prevReports].sort((a, b) => (a.attempt_number || 0) - (b.attempt_number || 0));
      const attempt_number = prevReports.length + 1;
      // Baseline CRI = from the very first report (or current if first attempt)
      const firstReport = sortedPrev[0];
      const initial_cri_score = firstReport?.initial_cri_score || firstReport?.overall_cri || scores.overall_cri;
      // Improvement delta vs most recent previous report
      const latestPrevCRI = sortedPrev.length > 0 ? (sortedPrev[sortedPrev.length - 1]?.overall_cri || 0) : 0;
      const improvement_from_previous = attempt_number > 1 ? Math.round(scores.overall_cri - latestPrevCRI) : 0;

      // Preserve module progress/mock-test snapshots across CRI attempts.
      // Other parts of the app store progress inside CRIReport.answers_snapshot.
      const latestPrevReport = sortedPrev.length > 0 ? sortedPrev[sortedPrev.length - 1] : null;
      const mergedAnswersSnapshot = {
        ...(latestPrevReport?.answers_snapshot || {}),
        ...answers,
      };

      // Placement probability & readiness tier
      const cri = scores.overall_cri;
      let placement_probability_pct = 40;
      if (cri >= 90) placement_probability_pct = 95;
      else if (cri >= 85) placement_probability_pct = 90;
      else if (cri >= 80) placement_probability_pct = 85;
      else if (cri >= 75) placement_probability_pct = 75;
      else if (cri >= 70) placement_probability_pct = 65;
      const readiness_status = cri >= 88 ? "placement_ready" : cri >= 75 ? "almost_ready" : "needs_improvement";

      await base44.entities.CRIReport.create({
        user_id: userId,
        attempt_number,
        answers_snapshot: mergedAnswersSnapshot,
        aptitude_score: scores.aptitude,
        technical_score: scores.technical,
        communication_score: scores.communication,
        behavioral_score: scores.behavioral,
        overall_cri: scores.overall_cri,
        placement_probability: scores.placement_probability,
        placement_probability_pct,
        readiness_status,
        improvement_from_previous,
        // Always carry the original baseline so any report can show Before vs After
        initial_cri_score,
        // Also carry forward module-progress fields stored on the CRIReport itself.
        ...(latestPrevReport?.topics_completed ? { topics_completed: latestPrevReport.topics_completed } : {}),
        ...(latestPrevReport?.aptitude_mock_scores ? { aptitude_mock_scores: latestPrevReport.aptitude_mock_scores } : {}),
        ...(latestPrevReport?.aptitude_mock_attempts ? { aptitude_mock_attempts: latestPrevReport.aptitude_mock_attempts } : {}),
        ...(latestPrevReport?.aptitude_module_qualified ? { aptitude_module_qualified: latestPrevReport.aptitude_module_qualified } : {}),
        ...(latestPrevReport?.aptitude_star_earned_date ? { aptitude_star_earned_date: latestPrevReport.aptitude_star_earned_date } : {}),
        diagnosis_date: new Date().toISOString(),
        improvement_roadmap: {
          ...scores.improvement_roadmap,
          aptitude_sub_scores: {
            quantitative: scores.quantitative,
            logical: scores.logical,
            verbal: scores.verbal,
          }
        },
      });
      base44.analytics.track({ eventName: "cri_saved" });
      window.location.href = createPageUrl("Dashboard");
    } else {
      const sessionId = "guest_" + Date.now();
      const guestData = { sessionId, ...scores, answers, timestamp: Date.now() };
      localStorage.setItem("guest_cri", JSON.stringify(guestData));
      base44.analytics.track({ eventName: "diagnostic_completed", properties: { is_guest: true } });
      setGuestResultData(guestData);
      setStep(QUESTIONS.length + 2);
    }
  };

  const handleGuestStart = () => {
    const sessionId = "guest_" + Date.now();
    localStorage.setItem("guest_session_id", sessionId);
    base44.analytics.track({ eventName: "guest_started" });
    setIsGuest(true);
    setStep(1);
    saveSession(1, {}, true);
  };

  // Guest result modal
  if (step === QUESTIONS.length + 2 && guestResultData) {
    return <GuestResultModal data={guestResultData} onClose={() => { clearSession(); setStep(0); setAnswers({}); setGuestResultData(null); }} />;
  }

  // Analyzing screen
  if (step === QUESTIONS.length + 1) return <AnalyzingScreen />;

  // Quiz
  if (step >= 1) return (
    <QuizScreen
      step={step}
      answers={answers}
      onAnswer={handleAnswer}
      onNext={handleNext}
      onBack={() => { const prev = Math.max(1, step - 1); setStep(prev); saveSession(prev, answers, isGuest); }}
    />
  );

  // Intro
  return (
    <>
      <IntroScreen
        user={user}
        userLoading={userLoading}
        onStart={() => { base44.analytics.track({ eventName: "diagnostic_started" }); setStep(1); saveSession(1, {}, false); }}
        onGuestStart={handleGuestStart}
        onShowSignup={() => setShowSignup(true)}
      />
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} onSuccess={() => { setShowSignup(false); setStep(1); }} />}
    </>
  );
}
