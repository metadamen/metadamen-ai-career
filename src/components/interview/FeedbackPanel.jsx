import React from "react";
import { CheckCircle2, AlertCircle, TrendingUp, Star } from "lucide-react";

export default function FeedbackPanel({ feedback, score }) {
  if (!feedback) return null;

  const scoreColor = score >= 80 ? "#10b981" : score >= 60 ? "#6366f1" : score >= 40 ? "#f59e0b" : "#ef4444";

  return (
    <div className="glass rounded-2xl p-6 space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-white">AI Feedback</h3>
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={14} fill={s <= Math.round(score/20) ? scoreColor : "none"} style={{ color: scoreColor }} />
            ))}
          </div>
          <span className="text-sm font-bold" style={{ color: scoreColor }}>{score}/100</span>
        </div>
      </div>

      {feedback.strengths?.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">What You Nailed</p>
          {feedback.strengths.map((s, i) => (
            <div key={i} className="flex items-start gap-2">
              <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#10b981" }} />
              <p className="text-sm text-gray-300">{s}</p>
            </div>
          ))}
        </div>
      )}

      {feedback.improvements?.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Areas to Improve</p>
          {feedback.improvements.map((s, i) => (
            <div key={i} className="flex items-start gap-2">
              <AlertCircle size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#f59e0b" }} />
              <p className="text-sm text-gray-300">{s}</p>
            </div>
          ))}
        </div>
      )}

      {feedback.tip && (
        <div className="rounded-xl p-4" style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.2)" }}>
          <div className="flex items-start gap-2">
            <TrendingUp size={14} className="mt-0.5 flex-shrink-0" style={{ color: "#6366f1" }} />
            <p className="text-sm" style={{ color: "#818cf8" }}>{feedback.tip}</p>
          </div>
        </div>
      )}
    </div>
  );
}