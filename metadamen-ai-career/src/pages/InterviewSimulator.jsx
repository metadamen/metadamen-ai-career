import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Zap, Play, Trophy, ChevronLeft, Loader2 } from "lucide-react";
import QuestionCard from "../components/interview/QuestionCard";
import FeedbackPanel from "../components/interview/FeedbackPanel";
import { createPageUrl } from "@/utils";

const SESSION_TYPES = [
  { id: "Technical", icon: "💻", desc: "DSA, System Design, Core CS", color: "#6366f1" },
  { id: "HR", icon: "🤝", desc: "Behavioral & culture fit", color: "#10b981" },
  { id: "System Design", icon: "🏗️", desc: "Architecture & scalability", color: "#06b6d4" },
  { id: "Aptitude", icon: "🧮", desc: "Quant, logical reasoning", color: "#f59e0b" },
];

const DIFFICULTIES = [
  { id: "Beginner", label: "Fresher", desc: "Campus placements" },
  { id: "Intermediate", label: "Mid-Level", desc: "Product companies" },
  { id: "Advanced", label: "FAANG", desc: "Top-tier roles" },
];

const MOCK_QUESTIONS = {
  Technical: [
    { text: "Explain the difference between a stack and a queue. When would you use each?", type: "Technical", hint: "Think about LIFO vs FIFO" },
    { text: "What is the time complexity of QuickSort in average and worst cases? Why?", type: "Technical" },
    { text: "How would you design a URL shortener like bit.ly?", type: "System Design" },
  ],
  HR: [
    { text: "Tell me about yourself and why you want to work in software engineering.", type: "Behavioral" },
    { text: "Describe a challenging project you worked on. What was your role?", type: "Behavioral" },
    { text: "Where do you see yourself in 5 years?", type: "HR" },
  ],
  "System Design": [
    { text: "Design a real-time collaborative document editor (like Google Docs). What components would you need?", type: "System Design" },
    { text: "How would you design a notification system for 10 million users?", type: "System Design" },
  ],
  Aptitude: [
    { text: "A train 150m long crosses a bridge 250m long in 20 seconds. What is the speed of the train?", type: "Quant" },
    { text: "Find the next number in the series: 2, 6, 12, 20, 30, ?", type: "Logical" },
  ]
};

const MOCK_FEEDBACK = {
  strengths: ["Good theoretical knowledge", "Clear communication", "Structured thinking"],
  improvements: ["Add more real-world examples", "Work on time complexity analysis", "Practice whiteboarding"],
  tip: "Try the STAR method (Situation, Task, Action, Result) for behavioral questions."
};

export default function InterviewSimulator() {
  const [step, setStep] = useState("setup"); // setup | session | review
  const [sessionType, setSessionType] = useState(null);
  const [difficulty, setDifficulty] = useState("Intermediate");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [isEvaluating, setIsEvaluating] = useState(false);

  const questions = MOCK_QUESTIONS[sessionType] || [];

  const handleAnswer = async (answer) => {
    setIsEvaluating(true);
    await new Promise((r) => setTimeout(r, 1500));
    const mockScore = Math.floor(Math.random() * 30) + 60;
    setAnswers((prev) => [...prev, { question: questions[currentQ], answer, score: mockScore }]);
    setIsEvaluating(false);
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1);
    } else {
      const avg = Math.round((answers.reduce((s, a) => s + a.score, 0) + mockScore) / (answers.length + 1));
      setScore(avg);
      setFeedback(MOCK_FEEDBACK);
      setStep("review");
    }
  };

  return (
    <div className="min-h-screen p-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-3xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center gap-4">
          <a href={createPageUrl("Dashboard")} className="p-2 rounded-xl glass hover:bg-white/5 transition-colors">
            <ChevronLeft size={18} style={{ color: "#818cf8" }} />
          </a>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap size={20} style={{ color: "#6366f1" }} /> AI Interview Simulator
            </h1>
            <p className="text-xs text-gray-500">Practice with real interview questions, get instant AI feedback</p>
          </div>
        </div>

        {/* Setup */}
        {step === "setup" && (
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-white">Choose Interview Type</h2>
              <div className="grid grid-cols-2 gap-3">
                {SESSION_TYPES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSessionType(t.id)}
                    className="p-4 rounded-xl text-left transition-all hover:scale-[1.02]"
                    style={{
                      background: sessionType === t.id ? `${t.color}20` : "rgba(255,255,255,0.03)",
                      border: `1px solid ${sessionType === t.id ? t.color : "rgba(255,255,255,0.06)"}`,
                    }}
                  >
                    <div className="text-2xl mb-2">{t.icon}</div>
                    <p className="font-semibold text-white">{t.id}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6 space-y-4">
              <h2 className="font-semibold text-white">Difficulty Level</h2>
              <div className="grid grid-cols-3 gap-3">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setDifficulty(d.id)}
                    className="p-4 rounded-xl text-center transition-all hover:scale-[1.02]"
                    style={{
                      background: difficulty === d.id ? "rgba(99,102,241,0.15)" : "rgba(255,255,255,0.03)",
                      border: `1px solid ${difficulty === d.id ? "#6366f1" : "rgba(255,255,255,0.06)"}`,
                    }}
                  >
                    <p className="font-semibold text-white">{d.label}</p>
                    <p className="text-xs text-gray-500 mt-1">{d.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => sessionType && setStep("session")}
              disabled={!sessionType}
              className="w-full py-4 rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-40"
              style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", color: "white" }}
            >
              <Play size={18} /> Begin Session
            </button>
          </div>
        )}

        {/* Session */}
        {step === "session" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-sm glass px-3 py-1.5 rounded-xl" style={{ color: "#818cf8" }}>{sessionType} · {difficulty}</span>
              <span className="text-xs text-gray-500">{currentQ + 1}/{questions.length} questions</span>
            </div>
            <div className="h-1 rounded-full" style={{ background: "rgba(255,255,255,0.06)" }}>
              <div className="h-full rounded-full" style={{ width: `${((currentQ) / questions.length) * 100}%`, background: "linear-gradient(90deg, #6366f1, #06b6d4)" }} />
            </div>
            <QuestionCard
              question={questions[currentQ]}
              questionNumber={currentQ + 1}
              total={questions.length}
              onAnswer={handleAnswer}
              isLoading={isEvaluating}
            />
          </div>
        )}

        {/* Review */}
        {step === "review" && (
          <div className="space-y-5">
            <div className="glass rounded-3xl p-8 text-center space-y-4">
              <div className="text-5xl">🎉</div>
              <h2 className="text-2xl font-bold text-white">Session Complete!</h2>
              <div className="text-6xl font-bold gradient-text">{score}</div>
              <p className="text-gray-500">Overall Score</p>
              <div className="grid grid-cols-3 gap-4 mt-4">
                <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xl font-bold text-white">{answers.length}</p>
                  <p className="text-xs text-gray-500">Questions</p>
                </div>
                <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xl font-bold" style={{ color: "#10b981" }}>+{Math.round(score * 0.4)} XP</p>
                  <p className="text-xs text-gray-500">Earned</p>
                </div>
                <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <p className="text-xl font-bold text-white">{difficulty}</p>
                  <p className="text-xs text-gray-500">Level</p>
                </div>
              </div>
            </div>

            <FeedbackPanel feedback={feedback} score={score} />

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => { setStep("setup"); setCurrentQ(0); setAnswers([]); setFeedback(null); setSessionType(null); }}
                className="py-4 rounded-2xl font-semibold glass hover:opacity-80 transition-all"
                style={{ color: "#818cf8" }}
              >
                New Session
              </button>
              <a href={createPageUrl("Dashboard")} className="flex items-center justify-center py-4 rounded-2xl font-semibold transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", color: "white" }}>
                <Trophy size={16} className="mr-2" /> Back to Dashboard
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}