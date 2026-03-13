import React, { useState, useRef, useEffect } from "react";
import { createPageUrl } from "@/utils";
import { CheckCircle2, AlertTriangle, Play, Download, Brain, Target, Mic, FileText, LogOut, LayoutDashboard } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";

function UserMenu({ authUser }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("base44_access_token");
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all hover:shadow-md"
        style={{ background: "rgba(255,255,255,0.95)", border: "1.5px solid #e2e8f0" }}
      >
        <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold"
          style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", color: "white" }}>
          {(authUser.fullName || authUser.name || "G")[0].toUpperCase()}
        </div>
        <span className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{authUser.fullName || authUser.name}</span>
        {authUser.isGuest && <span className="text-xs px-1.5 py-0.5 rounded" style={{ background: "#f1f5f9", color: "#64748b" }}>Guest</span>}
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: "#94a3b8", transform: open ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}>
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 rounded-xl shadow-xl overflow-hidden z-50"
          style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <a href={createPageUrl("Dashboard")}
            className="flex items-center gap-3 px-4 py-3 text-sm transition-all hover:bg-blue-50"
            style={{ color: "#1e3a5f" }}>
            <LayoutDashboard size={14} style={{ color: "#2563eb" }} /> Dashboard
          </a>
          <div style={{ borderTop: "1px solid #f1f5f9" }} />
          <button onClick={handleSignOut}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm transition-all hover:bg-red-50"
            style={{ color: "#dc2626" }}>
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      )}
    </div>
  );
}

const MODULES = [
  {
    icon: Brain,
    title: "AI Diagnostic Engine",
    color: "#f97316",
    items: ["Adaptive skill assessments", "Technical & aptitude testing", "Communication evaluation", "Instant CRI score"],
    cta: "Start Diagnostic",
    ctaStyle: "orange",
    page: "CareerDiagnostic"
  },
  {
    icon: Target,
    title: "AI Interview Simulator",
    color: "#2563eb",
    items: ["Practice with ARIA AI interviewer", "Text & voice interview modes", "Real-time scoring & feedback", "STAR method evaluation"],
    cta: "Meet ARIA",
    ctaStyle: "blue",
    page: "ARIAInterview"
  },
  {
    icon: Mic,
    title: "AI Skill Lab",
    color: "#059669",
    items: ["Coding challenges (Easy→Hard)", "AI code review & suggestions", "Time complexity analysis", "XP & progress tracking"],
    cta: "Start Coding",
    ctaStyle: "orange",
    page: "SkillLab"
  },
  {
    icon: FileText,
    title: "Learning Paths",
    color: "#7c3aed",
    items: ["AI-personalized learning tracks", "DSA, System Design, Communication", "Progress tracking per module", "Based on your CRI gaps"],
    cta: "View Paths",
    ctaStyle: "blue",
    page: "LearningPaths"
  }
];

const SKILL_SCORES = [
  { label: "Strong Logical Base", score: 74, icon: "✅", color: "#16a34a" },
  { label: "Concept Reinforcement Required", score: 62, icon: "🔵", color: "#2563eb" },
  { label: "Clear & Structured", score: 81, icon: "🛡️", color: "#f97316" },
  { label: "Developing Professional Maturity", score: 69, icon: "🧠", color: "#7c3aed" }
];

export default function Landing() {
  const [analysisProgress] = useState(82);
  const [authModal, setAuthModal] = useState(null);
  const authUser = (() => { try { const u = localStorage.getItem("auth_user"); return u ? JSON.parse(u) : null; } catch { return null; } })();

  const handleAuthSuccess = (data) => {
    setAuthModal(null);
    if (data.isGuest || data.role === "guest") window.location.href = createPageUrl("CareerDiagnostic");
    else window.location.href = createPageUrl("Dashboard");
  };

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} onSuccess={handleAuthSuccess} />}

      {/* Hero Section */}
      <section className="relative overflow-hidden" style={{ background: "linear-gradient(135deg, #fff7ed 0%, #fef3c7 30%, #dbeafe 70%, #eff6ff 100%)", minHeight: "520px" }}>
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #f97316, transparent)", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10" style={{ background: "radial-gradient(circle, #2563eb, transparent)", transform: "translate(-30%, 30%)" }} />

        {/* Top-right auth buttons */}
        <div className="absolute top-4 right-6 z-20 flex items-center gap-2">
          {authUser ? (
            <UserMenu authUser={authUser} />
          ) : (
            <>
              <button onClick={() => setAuthModal("signup")} className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", boxShadow: "0 2px 10px rgba(249,115,22,0.3)" }}>
                Sign Up Free
              </button>
              <button onClick={() => setAuthModal("signin")} className="px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:bg-white"
                style={{ border: "1.5px solid #2563eb", color: "#2563eb", background: "rgba(255,255,255,0.8)" }}>
                Sign In
              </button>
              <button onClick={() => setAuthModal("guest")} className="px-4 py-2 rounded-lg text-sm font-medium transition-all hover:bg-white/70"
                style={{ border: "1.5px solid #94a3b8", color: "#64748b", background: "rgba(255,255,255,0.6)" }}>
                🚀 Guest Login
              </button>
            </>
          )}
        </div>

        <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left */}
          <div className="space-y-5">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight" style={{ color: "#1e3a5f" }}>
              Metadamen AI Career OS™
            </h1>
            <p className="text-base leading-relaxed" style={{ color: "#475569" }}>
              AI-powered skill diagnosis, adaptive assessments, interview simulation, code review, and personalized learning paths — all in one intelligent platform.
            </p>
            <div className="space-y-1">
              <p className="text-sm font-medium" style={{ color: "#64748b" }}>No guesswork. No random courses.</p>
              <p className="text-sm" style={{ color: "#64748b" }}>Just a clear skill report, precise gap analysis, and a personalized roadmap to improvement.</p>
            </div>
            <p className="text-base font-semibold" style={{ color: "#f97316" }}>
              Train with clarity. Improve with data.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={createPageUrl("CareerDiagnostic")}
                className="px-6 py-3 rounded-lg text-white font-semibold text-sm transition-all hover:opacity-90 hover:shadow-lg"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 4px 15px rgba(249,115,22,0.4)" }}>
                Start Your FREE Career Diagnostic
              </a>
              <a href={createPageUrl("Dashboard")}
                className="px-6 py-3 rounded-lg font-semibold text-sm transition-all hover:bg-blue-50 flex items-center gap-2"
                style={{ border: "2px solid #2563eb", color: "#2563eb", background: "white" }}>
                <Play size={14} /> How It Works
              </a>
            </div>
          </div>

          {/* Right — Custom AI dashboard visual */}
          <div className="flex items-center justify-center relative h-72 lg:h-80">
            <div className="rounded-2xl overflow-hidden shadow-2xl w-full h-full"
              style={{ border: "2px solid rgba(249,115,22,0.25)", boxShadow: "0 20px 60px rgba(37,99,235,0.2)" }}>
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a320ac7bb7bb4bc8619cc8/e7ae0bfaa_generated_image.png"
                alt="Metadamen AI Career OS Dashboard"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-3 -left-3 px-3 py-2 rounded-xl shadow-lg flex items-center gap-2"
              style={{ background: "white", border: "2px solid #fed7aa" }}>
              <span className="text-lg">🎯</span>
              <div>
                <p className="text-xs font-black" style={{ color: "#f97316" }}>CRI Score</p>
                <p className="text-sm font-black" style={{ color: "#1e3a5f" }}>82/100</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment Modules */}
      <section className="py-16 px-6" style={{ background: "#f8fafc" }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2" style={{ color: "#1e3a5f" }}>Your Intelligence Assessment Modules</h2>
          <div className="w-16 h-1 rounded-full mx-auto mb-10" style={{ background: "linear-gradient(90deg, #f97316, #2563eb)" }} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MODULES.map((mod) => (
              <div key={mod.title} className="bg-white rounded-2xl p-5 flex flex-col gap-3 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1"
                style={{ border: "1px solid #e2e8f0" }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: mod.color + "15" }}>
                    <mod.icon size={18} style={{ color: mod.color }} />
                  </div>
                  <h3 className="font-bold text-sm leading-tight" style={{ color: "#1e3a5f" }}>{mod.title}</h3>
                </div>
                <ul className="space-y-1.5 flex-1">
                  {mod.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs" style={{ color: "#64748b" }}>
                      <CheckCircle2 size={12} style={{ color: "#22c55e", flexShrink: 0 }} /> {item}
                    </li>
                  ))}
                </ul>
                <a href={createPageUrl(mod.page)}
                  className="w-full py-2.5 rounded-lg text-center text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: mod.ctaStyle === "orange" ? "linear-gradient(135deg, #f97316, #ea580c)" : `linear-gradient(135deg, ${mod.color}, ${mod.color}dd)`, color: "white" }}>
                  {mod.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Analysis in Progress */}
      <section className="py-16 px-6" style={{ background: "linear-gradient(135deg, #dbeafe 0%, #eff6ff 50%, #fef3c7 100%)" }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2" style={{ color: "#1e3a5f" }}>AI Analysis in Progress</h2>
          <div className="w-16 h-1 rounded-full mx-auto mb-10" style={{ background: "linear-gradient(90deg, #f97316, #2563eb)" }} />
          <div className="bg-white rounded-3xl p-8 shadow-lg grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
            style={{ border: "1px solid #e2e8f0" }}>
            {/* Custom student image */}
            <div className="relative h-52 rounded-2xl overflow-hidden"
              style={{ border: "2px solid rgba(249,115,22,0.2)" }}>
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a320ac7bb7bb4bc8619cc8/a766c8d54_generated_image.png"
                alt="Student career preparation with AI"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 px-3 py-2 rounded-xl text-xs font-semibold text-center"
                style={{ background: "rgba(255,255,255,0.9)", color: "#f97316", border: "1px solid #fed7aa" }}>
                🧠 AI Analyzing Your Career Profile...
              </div>
            </div>

            {/* Analysis items */}
            <div className="space-y-4">
              {[
                { text: "Logical consistency detected", status: "ok" },
                { text: "Structured explanation identified", status: "ok" },
                { text: "Technical justification depth", sub: "moderate", status: "warn" },
                { text: "Behavioral answer lacks measurable impact", status: "warn" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  {item.status === "ok"
                    ? <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#22c55e" }} />
                    : <AlertTriangle size={16} className="mt-0.5 flex-shrink-0" style={{ color: "#f97316" }} />}
                  <p className="text-sm" style={{ color: "#374151" }}>
                    {item.text} {item.sub && <span className="font-bold" style={{ color: "#f97316" }}>{item.sub}</span>}
                  </p>
                </div>
              ))}
              <div className="pt-2 space-y-2">
                <div className="flex justify-between text-sm font-semibold" style={{ color: "#1e3a5f" }}>
                  <span>Analyzing Intelligence Profile...</span>
                  <span style={{ color: "#f97316" }}>{analysisProgress}%</span>
                </div>
                <div className="h-3 rounded-full overflow-hidden" style={{ background: "#e2e8f0" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${analysisProgress}%`, background: "linear-gradient(90deg, #f97316, #2563eb)" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 px-6 text-center" style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb, #1e3a5f)" }}>
        <div className="max-w-2xl mx-auto space-y-5">
          <div className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-2" style={{ background: "rgba(249,115,22,0.25)", color: "#fbbf24", border: "1px solid rgba(249,115,22,0.4)" }}>
            🚀 100% FREE — No Credit Card Required
          </div>
          <h2 className="text-3xl font-black text-white leading-tight">
            Ready to Get Placement-Ready?
          </h2>
          <p className="text-blue-200 text-sm leading-relaxed">
            Take the <strong className="text-white">Career Diagnostic Assessment</strong> for free. Get your CRI score, download your report, and discover your gaps — instantly.
          </p>
          <div className="rounded-2xl p-5 text-left space-y-3 mx-auto" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)" }}>
            <p className="text-white font-semibold text-sm">🎁 Register free and get:</p>
            {[
              "Full Career Diagnostic Assessment + CRI Score",
              "1 FREE AI Mock Interview session with ARIA",
              "Personalized skill gap analysis & roadmap",
              "Save & track your progress over time",
            ].map(item => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#22c55e" }}>
                  <CheckCircle2 size={10} color="white" />
                </div>
                <span className="text-blue-100 text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <a href={createPageUrl("CareerDiagnostic")}
              className="px-8 py-3.5 rounded-xl text-white font-bold text-sm transition-all hover:opacity-90 hover:shadow-xl"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", boxShadow: "0 4px 20px rgba(249,115,22,0.5)" }}>
              Start Your FREE Career Diagnostic →
            </a>
            <button onClick={() => setAuthModal("signup")}
              className="px-8 py-3.5 rounded-xl font-semibold text-sm transition-all hover:bg-white/20"
              style={{ border: "2px solid rgba(255,255,255,0.5)", color: "white" }}>
              Create Free Account
            </button>
          </div>

        </div>
      </section>
    </div>
  );
}
