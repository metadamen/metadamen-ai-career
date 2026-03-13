import React, { useState } from "react";
import { X, Download, CheckCircle2, Zap, Star, TrendingUp, Users } from "lucide-react";
import { createPageUrl } from "@/utils";
import AuthModal from "@/components/auth/AuthModal";

export default function GuestResultModal({ data, onClose }) {
  const [pdfLoading, setPdfLoading] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const getCRIColor = (v) => v >= 75 ? "#16a34a" : v >= 50 ? "#f97316" : "#dc2626";
  const getCRILabel = (v) => v >= 75 ? "Hire Ready" : v >= 50 ? "Near Ready" : "Developing";

  const handleDownloadPDF = async () => {
    if (!data) return;
    setPdfLoading(true);
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const now = new Date().toLocaleString();

    // Header bar
    doc.setFillColor(249, 115, 22);
    doc.rect(0, 0, 210, 32, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Metadamen AI Career OS", 15, 14);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.text("Career Readiness Index (CRI) Report — Guest Copy", 15, 24);

    // Meta
    doc.setTextColor(120, 120, 120);
    doc.setFontSize(9);
    doc.text(`Generated: ${now}`, 15, 42);
    doc.text("Note: Register FREE to unlock full dashboard, AI mock interview & roadmap.", 15, 49);

    // Divider
    doc.setDrawColor(230, 230, 230);
    doc.line(15, 53, 195, 53);

    // CRI Score
    doc.setTextColor(30, 58, 95);
    doc.setFontSize(28);
    doc.setFont("helvetica", "bold");
    doc.text(`${data.overall_cri}%`, 15, 72);
    doc.setFontSize(11);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100, 116, 139);
    doc.text("Overall Career Readiness Index (CRI)", 50, 72);

    doc.setFontSize(10);
    doc.text(`Placement Probability: ${data.placement_probability}%`, 15, 82);
    doc.text(`Status: ${getCRILabel(data.overall_cri)}`, 15, 90);

    // Score Breakdown
    doc.setDrawColor(230, 230, 230);
    doc.line(15, 96, 195, 96);
    doc.setTextColor(30, 58, 95);
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Score Breakdown", 15, 106);

    const scores = [
      { label: "Aptitude (Overall)", val: data.aptitude, color: [249, 115, 22], bold: true },
      { label: "  ↳ Quantitative", val: data.quantitative || 0, color: [249, 115, 22], small: true },
      { label: "  ↳ Logical", val: data.logical || 0, color: [8, 145, 178], small: true },
      { label: "  ↳ Verbal", val: data.verbal || 0, color: [124, 58, 237], small: true },
      { label: "Technical", val: data.technical, color: [37, 99, 235], bold: true },
      { label: "Communication", val: data.communication, color: [5, 150, 105], bold: true },
      { label: "Behavioral", val: data.behavioral, color: [220, 38, 38], bold: true },
    ];

    scores.forEach((s, i) => {
      const y = 118 + i * 12;
      doc.setFontSize(s.small ? 8 : 10);
      doc.setFont("helvetica", s.bold ? "bold" : "normal");
      doc.setTextColor(s.small ? 100 : 30, s.small ? 116 : 58, s.small ? 139 : 95);
      doc.text(s.label, 15, y);
      doc.setFillColor(230, 232, 240);
      doc.roundedRect(75, y - 4, 100, 5, 2, 2, "F");
      doc.setFillColor(...s.color);
      doc.roundedRect(75, y - 4, (s.val / 100) * 100, 5, 2, 2, "F");
      doc.setTextColor(30, 58, 95);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text(`${s.val}%`, 182, y);
    });

    // Watermark
    doc.setTextColor(235, 235, 235);
    doc.setFontSize(52);
    doc.setFont("helvetica", "bold");
    doc.text("GUEST COPY", 28, 200, { angle: 25 });

    // Footer CTA
    doc.setFillColor(30, 58, 95);
    doc.rect(0, 268, 210, 29, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Register FREE at metadamen.com to unlock full AI-powered career tools", 15, 280);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(191, 219, 254);
    doc.text("Full CRI Dashboard · AI Mock Interview · Skill Gap Roadmap · Progress Tracking", 15, 290);

    doc.save("CRI_Report_Guest.pdf");
    setPdfLoading(false);
  };

  if (showSignup) {
    // Store guest CRI in localStorage so AuthModal can pick it up during registration
    if (data) {
      localStorage.setItem("guest_cri", JSON.stringify(data));
    }
    return (
      <AuthModal
        mode="signup"
        onClose={() => setShowSignup(false)}
        onSuccess={() => { window.location.href = createPageUrl("Dashboard"); }}
        pendingCRI={data}
      />
    );
  }

  const premiumFeatures = [
    { icon: TrendingUp, text: "Full CRI dashboard with progress tracking" },
    { icon: Zap, text: "1 FREE AI Mock Interview with ARIA" },
    { icon: Star, text: "Discover your skill gaps — instantly" },
    { icon: Users, text: "Personalized placement roadmap & mentors" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 overflow-y-auto" style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(6px)" }}>
      <div className="w-full max-w-md rounded-3xl overflow-hidden shadow-2xl my-4" style={{ background: "white" }}>

        {/* Header */}
        <div className="relative px-6 pt-6 pb-5 text-center" style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%)" }}>
          <button onClick={onClose} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/20 transition-colors">
            <X size={16} color="white" />
          </button>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3" style={{ background: "rgba(255,255,255,0.15)" }}>🧠</div>
          <h2 className="text-xl font-black text-white leading-tight">Your CRI Report is Ready!</h2>
          <p className="text-blue-200 text-xs mt-1">Career Readiness Index — Guest Assessment</p>
        </div>

        <div className="p-5 space-y-4 max-h-[82vh] overflow-y-auto">

          {/* CRI Score */}
          <div className="text-center py-4 rounded-2xl relative overflow-hidden" style={{ background: "linear-gradient(135deg, #f8fafc, #eff6ff)", border: "2px solid #dbeafe" }}>
            <p className="text-xs uppercase tracking-widest font-semibold mb-1" style={{ color: "#64748b" }}>Overall CRI Score</p>
            <div className="text-7xl font-black leading-none" style={{ color: getCRIColor(data.overall_cri) }}>{data.overall_cri}<span className="text-3xl">%</span></div>
            <span className="inline-block mt-2 px-4 py-1 rounded-full text-xs font-bold text-white" style={{ background: getCRIColor(data.overall_cri) }}>
              {getCRILabel(data.overall_cri)}
            </span>
            <p className="text-xs font-semibold mt-2" style={{ color: "#2563eb" }}>Placement Probability: <strong>{data.placement_probability}%</strong></p>
          </div>

          {/* Score Breakdown */}
          <div className="rounded-2xl p-4 space-y-2.5" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
            <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: "#1e3a5f" }}>Score Breakdown</p>

            {/* Aptitude overall */}
            {[
              { label: "Aptitude (Overall)", val: data.aptitude, color: "#f97316", emoji: "🧮" },
            ].map(({ label, val, color, emoji }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="text-sm w-5">{emoji}</span>
                <span className="text-xs w-28 font-bold" style={{ color: "#1e3a5f" }}>{label}</span>
                <div className="flex-1 h-2.5 rounded-full" style={{ background: "#e2e8f0" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${val}%`, background: color }} />
                </div>
                <span className="text-xs font-bold w-9 text-right" style={{ color }}>{val}%</span>
              </div>
            ))}

            {/* Aptitude sub-scores */}
            <div className="ml-4 pl-3 space-y-1.5" style={{ borderLeft: "2px solid #fed7aa" }}>
              {[
                { label: "Quantitative", val: data.quantitative, color: "#f97316", emoji: "🔢" },
                { label: "Logical", val: data.logical, color: "#0891b2", emoji: "🧩" },
                { label: "Verbal", val: data.verbal, color: "#7c3aed", emoji: "📝" },
              ].map(({ label, val, color, emoji }) => (
                <div key={label} className="flex items-center gap-2">
                  <span className="text-xs w-4">{emoji}</span>
                  <span className="text-xs w-24 font-medium" style={{ color: "#64748b" }}>{label}</span>
                  <div className="flex-1 h-1.5 rounded-full" style={{ background: "#e2e8f0" }}>
                    <div className="h-full rounded-full transition-all" style={{ width: `${val || 0}%`, background: color }} />
                  </div>
                  <span className="text-xs font-semibold w-9 text-right" style={{ color }}>{val || 0}%</span>
                </div>
              ))}
            </div>

            {/* Other categories */}
            {[
              { label: "Technical", val: data.technical, color: "#2563eb", emoji: "💻" },
              { label: "Communication", val: data.communication, color: "#059669", emoji: "🗣️" },
              { label: "Behavioral", val: data.behavioral, color: "#dc2626", emoji: "🎯" },
            ].map(({ label, val, color, emoji }) => (
              <div key={label} className="flex items-center gap-2">
                <span className="text-sm w-5">{emoji}</span>
                <span className="text-xs w-28 font-medium" style={{ color: "#475569" }}>{label}</span>
                <div className="flex-1 h-2 rounded-full" style={{ background: "#e2e8f0" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${val}%`, background: color }} />
                </div>
                <span className="text-xs font-bold w-9 text-right" style={{ color }}>{val}%</span>
              </div>
            ))}
          </div>

          {/* ── CTA 1: Download PDF (FREE) ── */}
          <div className="rounded-2xl overflow-hidden" style={{ border: "2px solid #2563eb" }}>
            <div className="px-4 py-2 flex items-center gap-2" style={{ background: "#eff6ff" }}>
              <Download size={14} style={{ color: "#2563eb" }} />
              <span className="text-xs font-bold uppercase tracking-wide" style={{ color: "#2563eb" }}>Download CRI Report — FREE</span>
              <span className="ml-auto px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: "#dbeafe", color: "#1d4ed8" }}>PDF</span>
            </div>
            <div className="px-4 py-3">
              <p className="text-xs mb-3" style={{ color: "#64748b" }}>Get your full score breakdown as a PDF. Guest copy includes a watermark — register free to get a clean version.</p>
              <button
                onClick={handleDownloadPDF}
                disabled={pdfLoading}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90 disabled:opacity-60"
                style={{ background: "linear-gradient(135deg, #2563eb, #1d4ed8)", color: "white", boxShadow: "0 4px 14px rgba(37,99,235,0.35)" }}>
                <Download size={15} />
                {pdfLoading ? "Generating PDF..." : "⬇️ Download My CRI Report (Free)"}
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: "#e2e8f0" }} />
            <span className="text-xs font-semibold px-2" style={{ color: "#94a3b8" }}>OR UNLOCK MORE</span>
            <div className="flex-1 h-px" style={{ background: "#e2e8f0" }} />
          </div>

          {/* ── CTA 2: Register Free ── */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #1e3a5f, #1d4ed8)", border: "2px solid #3b82f6" }}>
            <div className="p-4 space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(249,115,22,0.25)", color: "#fb923c", border: "1px solid rgba(249,115,22,0.4)" }}>
                  🚀 100% FREE · No Credit Card
                </span>
              </div>
              <div>
                <h3 className="text-base font-black text-white">Become a FREE Registered User</h3>
                <p className="text-xs text-blue-300 mt-0.5 font-medium">Discover your gaps — instantly. Unlock premium features for free.</p>
              </div>

              <div className="space-y-2 py-1">
                {premiumFeatures.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2.5">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#22c55e" }}>
                      <CheckCircle2 size={11} color="white" />
                    </div>
                    <span className="text-xs text-blue-100">{text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => setShowSignup(true)}
                className="w-full py-3.5 rounded-xl font-black text-sm transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 4px 18px rgba(249,115,22,0.5)" }}>
                ✨ Create Free Account — Get Full Access →
              </button>

              <p className="text-center text-blue-400 text-xs">Join 10,000+ students already on Metadamen</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}