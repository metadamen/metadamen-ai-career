import React from "react";
import { Mic, MicOff, ChevronRight } from "lucide-react";

export default function QuestionCard({ question, questionNumber, total, onAnswer, isLoading }) {
  const [answer, setAnswer] = React.useState("");
  const [recording, setRecording] = React.useState(false);

  const handleSubmit = () => {
    if (answer.trim()) {
      onAnswer(answer);
      setAnswer("");
    }
  };

  return (
    <div className="glass rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <span className="text-xs px-3 py-1 rounded-full" style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}>
          Question {questionNumber} of {total}
        </span>
        <span className="text-xs text-gray-500">{question?.type || "Technical"}</span>
      </div>

      <div className="space-y-2">
        <p className="text-lg font-medium text-white leading-relaxed">{question?.text || "Loading question..."}</p>
        {question?.hint && (
          <p className="text-xs text-gray-500 italic">💡 Hint: {question.hint}</p>
        )}
      </div>

      <textarea
        className="w-full rounded-xl p-4 text-sm resize-none focus:outline-none focus:ring-1"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(99,102,241,0.2)",
          color: "#f0f0ff",
          minHeight: "120px",
          focusRingColor: "#6366f1"
        }}
        placeholder="Type your answer here..."
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <div className="flex items-center gap-3">
        <button
          onClick={() => setRecording(!recording)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all"
          style={{
            background: recording ? "rgba(239,68,68,0.15)" : "rgba(99,102,241,0.1)",
            color: recording ? "#ef4444" : "#818cf8",
            border: `1px solid ${recording ? "rgba(239,68,68,0.3)" : "rgba(99,102,241,0.2)"}`
          }}
        >
          {recording ? <MicOff size={14} /> : <Mic size={14} />}
          {recording ? "Stop" : "Voice Answer"}
        </button>

        <button
          onClick={handleSubmit}
          disabled={!answer.trim() || isLoading}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold transition-all disabled:opacity-40"
          style={{
            background: "linear-gradient(135deg, #6366f1, #06b6d4)",
            color: "white"
          }}
        >
          {isLoading ? "Evaluating..." : "Submit Answer"}
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}