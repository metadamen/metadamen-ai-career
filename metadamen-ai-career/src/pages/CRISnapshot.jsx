import React, { useState, useEffect, useRef } from "react";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import { Download, Lock, TrendingUp, AlertTriangle } from "lucide-react";
import CommunityCTA from "../components/cri/CommunityCTA";
import SignupModal from "../components/cri/SignupModal";

export default function CRISnapshot() {
  const [data, setData] = useState(null);
  const [showSignup, setShowSignup] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const reportRef = useRef(null);

  useEffect(() => {
    const raw = localStorage.getItem("guest_cri");
    if (raw) setData(JSON.parse(raw));
  }, []);

  const handleDownloadPDF = async () => {
    if (!data) return;
    setPdfLoading(true);
    base44.analytics.track({ eventName: "pdf_downloaded", properties: { source: "guest" } });
    // Generate simple text-based PDF via jsPDF
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    const now = new Date().toLocaleString();

    doc.setFillColor(249, 115, 22);
    doc.rect(0, 0, 210, 30, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(18);
    doc.text("MetaDomain OS - CRI Report (Guest Version)", 15, 20);

    doc.setTextColor(100, 100, 100);
    doc.setFontSize(10);
    doc.text(`Generated: ${now}`, 15, 38);
    doc.text("⚠ GUEST VERSION - Sign up to unlock full dashboard", 15, 46);

    doc.setTextColor(30, 58, 95);
    doc.setFontSize(14);
    doc.text(`Overall CRI Score: ${data.overall_cri}%`, 15, 60);
    doc.text(`Placement Probability: ${data.placement_probability}%`, 15, 70);

    doc.setFontSize(12);
    doc.text("Score Breakdown:", 15, 84);
    doc.setFontSize(10);
    doc.text(`• Aptitude: ${data.aptitude}%`, 20, 94);
    doc.text(`• Technical: ${data.technical}%`, 20, 102);
    doc.text(`• Communication: ${data.communication}%`, 20, 110);
    doc.text(`• Behavioral: ${data.behavioral}%`, 20, 118);

    doc.setFontSize(12);
    doc.text("Improvement Roadmap:", 15, 132);
    doc.setFontSize(10);
    let y = 142;
    if (data.improvement_roadmap) {
      Object.entries(data.improvement_roadmap).forEach(([cat, tips]) => {
        doc.setTextColor(249, 115, 22);
        doc.text(cat.charAt(0).toUpperCase() + cat.slice(1) + ":", 20, y);
        y += 8;
        doc.setTextColor(100, 100, 100);
        (Array.isArray(tips) ? tips : []).forEach(tip => {
          const lines = doc.splitTextToSize("- " + tip, 165);
          doc.text(lines, 25, y);
          y += lines.length * 7;
        });
        y += 4;
      });
    }

    // Watermark
    doc.setTextColor(200, 200, 200);
    doc.setFontSize(40);
    doc.text("GUEST VERSION", 30, 200, { angle: 30 });

    doc.save("CRI_Report_Guest.pdf");
    setPdfLoading(false);
  };

  if (!data) return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "#f8fafc" }}>
      <div className="text-center space-y-4">
        <p className="text-lg font-semibold" style={{ color: "#1e3a5f" }}>No guest session found.</p>
        <a href={createPageUrl("CareerDiagnostic") + "?mode=guest"}
          className="inline-block px-6 py-3 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
          Take Assessment →
        </a>
      </div>
    </div>
  );

  const getCRIColor = (v) => v >= 75 ? "#16a34a" : v >= 50 ? "#f97316" : "#dc2626";
  const getCRILabel = (v) => v >= 75 ? "Hire Ready" : v >= 50 ? "Near Ready" : "Developing";

  const strengths = Object.entries({
    aptitude: data.aptitude, technical: data.technical,
    communication: data.communication, behavioral: data.behavioral
  }).filter(([, v]) => v >= 65).map(([k]) => k);

  const weakAreas = Object.entries({
    aptitude: data.aptitude, technical: data.technical,
    communication: data.communication, behavioral: data.behavioral
  }).filter(([, v]) => v < 65).map(([k]) => k);

  return (
    <div className="min-h-screen p-6 space-y-6" style={{ background: "#f8fafc" }}>
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Top Upsell Banner */}
        <div className="rounded-2xl p-6 space-y-4" style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb)", color: "white" }}>
          <div className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(249,115,22,0.3)", color: "#fbbf24", border: "1px solid rgba(249,115,22,0.4)" }}>
            🚀 100% FREE — No Credit Card Required
          </div>
          <h2 className="text-xl font-black leading-snug">Ready to Get Placement-Ready?</h2>
          <p className="text-sm opacity-80">Get your CRI score, download your report, and discover your gaps — instantly.</p>
          <div className="space-y-2">
            {[
              "Full Career Diagnostic Assessment + CRI Score",
              "1 FREE AI Mock Interview session with ARIA",
              "Personalized skill gap analysis & roadmap",
              "Save & track your progress over time",
            ].map(item => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#22c55e" }}>
                  <span style={{ color: "white", fontSize: 9, fontWeight: "bold" }}>✓</span>
                </div>
                <span className="text-blue-100 text-sm">{item}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button onClick={() => setShowSignup(true)}
              className="flex-1 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 4px 16px rgba(249,115,22,0.4)" }}>
              Create Free Account →
            </button>
            <a href={createPageUrl("CareerDiagnostic")}
              className="flex-1 py-3 rounded-xl font-semibold text-sm text-center transition-all hover:bg-white/10"
              style={{ border: "1.5px solid rgba(255,255,255,0.4)", color: "white" }}>
              Start Free Assessment →
            </a>
          </div>
          <p className="text-blue-300 text-xs text-center">Guest users can take the assessment & download a watermarked CRI report. Register free to unlock everything.</p>
        </div>

        {/* Header */}
        <div className="text-center space-y-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "#fff7ed", color: "#f97316" }}>
            Guest Report
          </span>
          <h1 className="text-2xl font-bold" style={{ color: "#1e3a5f" }}>Your Career Readiness Index</h1>
          <p className="text-sm" style={{ color: "#64748b" }}>Generated {new Date(data.timestamp).toLocaleString()}</p>
        </div>

        {/* CRI Score */}
        <div ref={reportRef} className="rounded-2xl p-8 text-center space-y-3" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <p className="text-xs uppercase tracking-widest" style={{ color: "#64748b" }}>Overall CRI Score</p>
          <div className="text-7xl font-black" style={{ color: getCRIColor(data.overall_cri) }}>{data.overall_cri}%</div>
          <span className="inline-block px-4 py-1 rounded-full text-sm font-bold text-white" style={{ background: getCRIColor(data.overall_cri) }}>
            {getCRILabel(data.overall_cri)}
          </span>
          <div className="text-lg font-semibold mt-2" style={{ color: "#2563eb" }}>
            Placement Probability: {data.placement_probability}%
          </div>
        </div>

        {/* Breakdown */}
        <div className="rounded-2xl p-6 space-y-3" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <h2 className="font-semibold" style={{ color: "#1e3a5f" }}>Score Breakdown</h2>
          {[
            { label: "Aptitude", val: data.aptitude, color: "#f97316" },
            { label: "Technical", val: data.technical, color: "#2563eb" },
            { label: "Communication", val: data.communication, color: "#059669" },
            { label: "Behavioral", val: data.behavioral, color: "#7c3aed" },
          ].map(({ label, val, color }) => (
            <div key={label} className="flex items-center gap-3">
              <span className="text-sm w-24" style={{ color: "#64748b" }}>{label}</span>
              <div className="flex-1 h-3 rounded-full" style={{ background: "#e2e8f0" }}>
                <div className="h-full rounded-full" style={{ width: `${val}%`, background: color }} />
              </div>
              <span className="text-sm font-bold w-10 text-right" style={{ color }}>{val}%</span>
            </div>
          ))}
        </div>

        {/* Strengths & Weak Areas */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl p-4 space-y-2" style={{ background: "#f0fdf4", border: "1px solid #bbf7d0" }}>
            <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "#16a34a" }}>
              <TrendingUp size={14} /> Strengths
            </h3>
            {strengths.length ? strengths.map(s => (
              <span key={s} className="block text-xs capitalize px-2 py-1 rounded-lg" style={{ background: "#dcfce7", color: "#166534" }}>{s}</span>
            )) : <p className="text-xs" style={{ color: "#64748b" }}>Keep practicing!</p>}
          </div>
          <div className="rounded-2xl p-4 space-y-2" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
            <h3 className="text-sm font-semibold flex items-center gap-2" style={{ color: "#f97316" }}>
              <AlertTriangle size={14} /> Focus Areas
            </h3>
            {weakAreas.length ? weakAreas.map(s => (
              <span key={s} className="block text-xs capitalize px-2 py-1 rounded-lg" style={{ background: "#ffedd5", color: "#9a3412" }}>{s}</span>
            )) : <p className="text-xs" style={{ color: "#64748b" }}>Great job!</p>}
          </div>
        </div>

        {/* Locked sections */}
        <div className="rounded-2xl p-6 flex items-center gap-4 relative overflow-hidden" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <div className="absolute inset-0 backdrop-blur-sm flex flex-col items-center justify-center z-10 gap-3"
            style={{ background: "rgba(248,250,252,0.85)" }}>
            <Lock size={24} style={{ color: "#2563eb" }} />
            <p className="font-semibold text-sm" style={{ color: "#1e3a5f" }}>Improvement Roadmap & History Locked</p>
            <button onClick={() => setShowSignup(true)}
              className="px-5 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
              Unlock for Free →
            </button>
          </div>
          <div className="opacity-20 pointer-events-none space-y-2 w-full">
            <p className="font-semibold" style={{ color: "#1e3a5f" }}>Roadmap Preview</p>
            <div className="h-4 rounded" style={{ background: "#e2e8f0" }} />
            <div className="h-4 rounded w-3/4" style={{ background: "#e2e8f0" }} />
          </div>
        </div>

        {/* PDF Download */}
        <button
          onClick={handleDownloadPDF}
          disabled={pdfLoading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm"
          style={{ border: "2px solid #2563eb", color: "#2563eb", background: "white" }}
        >
          <Download size={16} />
          {pdfLoading ? "Generating PDF..." : "Download Full CRI Report (PDF)"}
        </button>

        {/* Conversion Banner */}
        <div className="rounded-2xl p-6 space-y-4" style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb)", color: "white" }}>
          <div className="inline-block px-3 py-1 rounded-full text-xs font-bold" style={{ background: "rgba(249,115,22,0.3)", color: "#fbbf24", border: "1px solid rgba(249,115,22,0.4)" }}>
            🎁 100% FREE — First Time Ever
          </div>
          <p className="font-bold text-lg leading-snug">Want to improve your CRI and get placement-ready?</p>
          <p className="text-sm opacity-80">Register as a Metadamen member (completely free) and unlock the full platform:</p>
          <div className="space-y-2">
            {[
              "📊 Full dashboard with score history & progress tracking",
              "🤖 1 FREE AI Mock Interview with ARIA — first time ever!",
              "🗺️ Personalized improvement roadmap based on your CRI gaps",
              "🏆 Skill Lab, Learning Paths & certified growth tracking",
            ].map(item => (
              <div key={item} className="flex items-start gap-2">
                <span className="text-sm text-blue-100">{item}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setShowSignup(true)}
            className="w-full py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white", boxShadow: "0 4px 16px rgba(249,115,22,0.4)" }}>
            Register Free & Claim My AI Interview →
          </button>
          <p className="text-blue-300 text-xs text-center">No credit card. No cost. Just your growth.</p>
        </div>

        <CommunityCTA source="guest" />
      </div>

      {showSignup && (
        <SignupModal
          onClose={() => setShowSignup(false)}
          onSuccess={() => window.location.href = createPageUrl("CRIDashboard")}
          pendingCRI={data}
        />
      )}
    </div>
  );
}