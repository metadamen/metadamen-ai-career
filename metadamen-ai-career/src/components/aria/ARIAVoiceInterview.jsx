import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { Mic, MicOff, ChevronLeft, Loader2 } from "lucide-react";
import { Screen, ARIAAvatar } from "./ARIATextInterview";
import SignupModal from "../cri/SignupModal";
import { awardStudentModulePass, upsertLatestReportSnapshot } from "@/lib/moduleStatus";

const QUESTIONS = [
  "Introduce yourself — your background, your college, and what drives you to pursue this role.",
  "Tell me about a technical project or assignment you worked on. What was your contribution?",
  "How do you approach learning a new technology or concept quickly?",
  "Describe a challenge you faced during academics or a project and how you resolved it.",
  "Why should we hire you as a fresher? What unique skills do you bring to this campus drive?",
];

const SCORE_LABELS = ["Confidence", "Clarity", "STAR Structure", "Content Depth"];

export default function ARIAVoiceInterview({ onBack }) {
  const [phase, setPhase] = useState("gate"); // gate | session | done
  const [user, setUser] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [answers, setAnswers] = useState([]);
  const [scores, setScores] = useState([0, 0, 0, 0]);
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState(null);
  const [ariaText, setAriaText] = useState("Press the microphone and speak your answer.");
  const recognitionRef = useRef(null);

  useEffect(() => {
    const raw = localStorage.getItem("auth_user");
    const token = localStorage.getItem("auth_token");
    if (raw && token) {
      const u = JSON.parse(raw);
      if (!u.isGuest && u.role !== "guest") {
        setUser(u);
        setPhase("session");
        return;
      }
    }
    setPhase("gate");
  }, []);

  const speak = (text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = 0.95; utt.pitch = 1.1;
    window.speechSynthesis.speak(utt);
  };

  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { alert("Your browser doesn't support voice input. Try Chrome."); return; }
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";
    rec.onresult = (e) => {
      const t = Array.from(e.results).map(r => r[0].transcript).join("");
      setTranscript(t);
    };
    rec.start();
    recognitionRef.current = rec;
    setRecording(true);
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setRecording(false);
  };

  const scoreAnswer = async (answer) => {
    try {
      const res = await base44.integrations.Core.InvokeLLM({
        prompt: `Score this interview answer on a scale of 0-100 for each dimension:
Question: "${QUESTIONS[currentQ]}"
Answer: "${answer}"
Dimensions: Confidence, Clarity, STAR Structure, Content Depth.
Return JSON.`,
        response_json_schema: {
          type: "object",
          properties: {
            confidence: { type: "number" },
            clarity: { type: "number" },
            star: { type: "number" },
            depth: { type: "number" },
          }
        }
      });
      return [res.confidence || 70, res.clarity || 70, res.star || 60, res.depth || 65];
    } catch { return [70, 70, 60, 65]; }
  };

  const submitAnswer = async () => {
    if (!transcript.trim()) return;
    setLoading(true);
    const newScores = await scoreAnswer(transcript);
    const avgScores = scores.map((s, i) => Math.round((s + newScores[i]) / 2));
    setScores(avgScores);
    const newAnswers = [...answers, { question: QUESTIONS[currentQ], answer: transcript, scores: newScores }];
    setAnswers(newAnswers);
    setTranscript("");

    if (currentQ + 1 >= QUESTIONS.length) {
      // Final summary
      try {
        const res = await base44.integrations.Core.InvokeLLM({
          prompt: `You are ARIA. Provide end-of-session summary for this interview. Overall scores: Confidence ${avgScores[0]}%, Clarity ${avgScores[1]}%, STAR ${avgScores[2]}%, Depth ${avgScores[3]}%. Give encouraging but honest summary.`,
          response_json_schema: {
            type: "object",
            properties: {
              verdict: { type: "string" },
              overall_score: { type: "number" },
              top_strength: { type: "string" },
              key_improvement: { type: "string" },
              next_steps: { type: "array", items: { type: "string" } }
            }
          }
        });
        setSummary(res);
        speak(res.verdict || "Great session! You showed strong potential.");
        const overall = Math.round(Number(res.overall_score || 0));
        if (overall > 0) {
          await upsertLatestReportSnapshot({
            communication_practice_last_score: overall,
            communication_practice_last_at: new Date().toISOString(),
          });
          await awardStudentModulePass("communication", overall, 88);
        }
      } catch {
        const fallback = { verdict: "Well done! Keep practicing.", overall_score: 72 };
        setSummary(fallback);
        await upsertLatestReportSnapshot({
          communication_practice_last_score: 72,
          communication_practice_last_at: new Date().toISOString(),
        });
        await awardStudentModulePass("communication", 72, 88);
      }
      setPhase("done");
    } else {
      const nextQ = QUESTIONS[currentQ + 1];
      speak(nextQ);
      setAriaText(nextQ);
      setCurrentQ(c => c + 1);
    }
    setLoading(false);
  };

  // ── Gate: Signup required ──
  if (phase === "gate") return (
    <Screen onBack={onBack} title="ARIA Voice Interview">
      <div className="max-w-md mx-auto text-center space-y-5">
        <ARIAAvatar size="md" />
        <div>
          <h2 className="text-xl font-bold" style={{ color: "white" }}>Signup Required</h2>
          <p className="text-sm mt-2" style={{ color: "#94a3b8" }}>Voice interview sessions are free but require an account to save your performance history.</p>
        </div>
        <button onClick={() => setShowSignup(true)}
          className="w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: "linear-gradient(135deg, #3B82F6, #1d4ed8)", color: "white" }}>
          Create Free Account →
        </button>
        <button onClick={onBack} className="w-full py-2 text-sm" style={{ color: "#64748b" }}>← Go back</button>
      </div>
      {showSignup && <SignupModal onClose={() => setShowSignup(false)} onSuccess={() => { setPhase("session"); setUser({ full_name: "You" }); }} />}
    </Screen>
  );

  // ── Done ──
  if (phase === "done") return (
    <Screen onBack={onBack} title="Session Complete – ARIA Summary">
      <div className="max-w-2xl mx-auto space-y-5">
        <ARIAAvatar size="md" pulse />
        {summary && (
          <div className="rounded-2xl p-6 text-center space-y-2" style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.3)" }}>
            <div className="text-5xl font-black" style={{ color: "#D4AF37" }}>{summary.overall_score || 72}%</div>
            <p className="text-sm" style={{ color: "#e2e8f0" }}>{summary.verdict}</p>
            {summary.top_strength && <p className="text-xs" style={{ color: "#16a34a" }}>✅ {summary.top_strength}</p>}
            {summary.key_improvement && <p className="text-xs" style={{ color: "#f97316" }}>⚡ {summary.key_improvement}</p>}
          </div>
        )}
        <div className="grid grid-cols-2 gap-3">
          {SCORE_LABELS.map((label, i) => (
            <div key={label} className="rounded-xl p-3 space-y-1" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-xs" style={{ color: "#64748b" }}>{label}</p>
              <p className="text-xl font-bold" style={{ color: "#D4AF37" }}>{scores[i]}%</p>
              <div className="h-1.5 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
                <div className="h-full rounded-full" style={{ width: `${scores[i]}%`, background: "linear-gradient(90deg, #D4AF37, #3B82F6)" }} />
              </div>
            </div>
          ))}
        </div>
        <button onClick={onBack} className="w-full py-3 rounded-xl font-semibold text-sm"
          style={{ background: "linear-gradient(135deg, #D4AF37, #c9a227)", color: "#0B1220" }}>
          ← Back to ARIA Home
        </button>
      </div>
    </Screen>
  );

  // ── Session ──
  return (
    <Screen onBack={onBack} title={`ARIA Voice – Q${currentQ + 1} / ${QUESTIONS.length}`}>
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Scores Panel */}
        <div className="grid grid-cols-4 gap-2">
          {SCORE_LABELS.map((label, i) => (
            <div key={label} className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-xs" style={{ color: "#64748b" }}>{label}</p>
              <p className="text-lg font-bold" style={{ color: "#D4AF37" }}>{scores[i] || "—"}{scores[i] ? "%" : ""}</p>
            </div>
          ))}
        </div>

        {/* ARIA + Question */}
        <div className="space-y-4 text-center">
          <div className="relative inline-block">
            <ARIAAvatar size="md" pulse={recording} />
            {recording && (
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="w-1 rounded-full"
                    style={{ height: `${8 + Math.random() * 12}px`, background: "#D4AF37", animation: `wave ${0.3 + i * 0.1}s ease-in-out infinite alternate` }} />
                ))}
              </div>
            )}
          </div>
          <div className="rounded-2xl p-4" style={{ background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.2)" }}>
            <p className="text-xs mb-2 font-semibold" style={{ color: "#D4AF37" }}>ARIA asks:</p>
            <p className="text-base font-medium" style={{ color: "white" }}>{QUESTIONS[currentQ]}</p>
          </div>
        </div>

        {/* Voice input */}
        <div className="space-y-3">
          <button
            onClick={recording ? stopRecording : startRecording}
            className="mx-auto flex items-center gap-3 px-6 py-3 rounded-2xl font-semibold text-sm"
            style={{
              background: recording ? "linear-gradient(135deg, #dc2626, #b91c1c)" : "linear-gradient(135deg, #D4AF37, #c9a227)",
              color: recording ? "white" : "#0B1220",
              boxShadow: recording ? "0 0 20px rgba(220,38,38,0.4)" : "0 0 20px rgba(212,175,55,0.3)",
              display: "flex",
            }}>
            {recording ? <><MicOff size={18} /> Stop Recording</> : <><Mic size={18} /> Start Speaking</>}
          </button>

          {transcript && (
            <div className="rounded-xl p-3" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-xs mb-1" style={{ color: "#64748b" }}>Your answer (live):</p>
              <p className="text-sm" style={{ color: "#e2e8f0" }}>{transcript}</p>
            </div>
          )}

          <button onClick={submitAnswer} disabled={!transcript.trim() || loading}
            className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-40"
            style={{ background: "linear-gradient(135deg, #3B82F6, #1d4ed8)", color: "white" }}>
            {loading ? <><Loader2 size={16} className="animate-spin" /> Scoring...</> : currentQ + 1 === QUESTIONS.length ? "Finish Session →" : "Submit & Next →"}
          </button>
        </div>
      </div>
      <style>{`@keyframes wave { from { transform: scaleY(0.5); } to { transform: scaleY(1.5); } }`}</style>
    </Screen>
  );
}
