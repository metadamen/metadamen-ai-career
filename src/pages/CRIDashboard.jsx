import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Shield, TrendingUp, Target, Award, BookOpen, Lock } from "lucide-react";
import CommunityCTA from "../components/cri/CommunityCTA";
import SignupModal from "../components/cri/SignupModal";
import { getStoredAuthUser, getStoredAuthUserId } from "@/lib/studentAuth";

export default function CRIDashboard() {
  const [user, setUser] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const init = async () => {
      try {
        const u = getStoredAuthUser();
        const uid = getStoredAuthUserId();
        if (!u || !uid || u.isGuest || u.role === "guest") {
          setUser(null);
          setReports([]);
        } else {
          setUser(u);
          const rpts = await base44.entities.CRIReport.filter({ user_id: uid }, "-created_date", 50);
          setReports(rpts || []);
        }
      } catch {
        setUser(null);
      }
      setLoading(false);
    };
    init();
  }, []);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#f8fafc" }}>
      <div className="w-10 h-10 rounded-xl animate-pulse" style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }} />
    </div>
  );

  // Block guests
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "#f8fafc" }}>
        <div className="max-w-md text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto" style={{ background: "#fee2e2" }}>
            <Lock size={28} style={{ color: "#dc2626" }} />
          </div>
          <h2 className="text-xl font-bold" style={{ color: "#1e3a5f" }}>Dashboard Requires Login</h2>
          <p style={{ color: "#64748b" }}>Create a free account to access your CRI dashboard, history, and improvement tracking.</p>
          <button onClick={() => setShowSignup(true)}
            className="w-full py-3 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
            Create Free Account
          </button>
          <a href={createPageUrl("CareerDiagnostic") + "?mode=guest"} className="block text-sm" style={{ color: "#64748b" }}>
            Continue as Guest instead →
          </a>
        </div>
        {showSignup && <SignupModal onClose={() => setShowSignup(false)} onSuccess={() => window.location.reload()} />}
      </div>
    );
  }

  const latest = reports[0];
  const previous = reports[1];

  if (!latest) return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: "#f8fafc" }}>
      <div className="text-center space-y-4">
        <p className="text-lg font-semibold" style={{ color: "#1e3a5f" }}>No reports yet!</p>
        <a href={createPageUrl("CareerDiagnostic")}
          className="inline-block px-6 py-3 rounded-xl font-semibold text-white" style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
          Take Your First Assessment →
        </a>
      </div>
    </div>
  );

  const radarData = [
    { subject: "Aptitude", score: latest.aptitude_score },
    { subject: "Technical", score: latest.technical_score },
    { subject: "Communication", score: latest.communication_score },
    { subject: "Behavioral", score: latest.behavioral_score },
  ];

  const historyData = reports.slice().reverse().map((r, i) => ({
    name: `#${r.attempt_number || i + 1}`,
    CRI: r.overall_cri,
    Placement: r.placement_probability,
  }));

  const getCRIColor = (v) => v >= 75 ? "#16a34a" : v >= 50 ? "#f97316" : "#dc2626";
  const getCRILabel = (v) => v >= 75 ? "Hire Ready" : v >= 50 ? "Near Ready" : "Developing";

  return (
    <div className="min-h-screen p-6 space-y-6" style={{ background: "#f8fafc" }}>
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "#1e3a5f" }}>CRI Dashboard</h1>
          <p className="text-sm mt-1" style={{ color: "#64748b" }}>
            Welcome back, {user.fullName || user.full_name || "Student"} · Attempt #{latest.attempt_number}
          </p>
        </div>
        <a href={createPageUrl("CareerDiagnostic")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
          <Target size={14} /> Retake Assessment
        </a>
      </div>

      {/* CRI Hero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-2xl p-6 text-center space-y-2" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <p className="text-xs uppercase tracking-widest" style={{ color: "#64748b" }}>Overall CRI</p>
          <div className="text-6xl font-black" style={{ color: getCRIColor(latest.overall_cri) }}>{latest.overall_cri}%</div>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white" style={{ background: getCRIColor(latest.overall_cri) }}>
            {getCRILabel(latest.overall_cri)}
          </span>
          {previous && (
            <p className="text-xs" style={{ color: latest.overall_cri >= previous.overall_cri ? "#16a34a" : "#dc2626" }}>
              {latest.overall_cri >= previous.overall_cri ? "↑" : "↓"} {Math.abs(latest.overall_cri - previous.overall_cri)}% vs last attempt
            </p>
          )}
        </div>
        <div className="rounded-2xl p-6 text-center space-y-2" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <p className="text-xs uppercase tracking-widest" style={{ color: "#64748b" }}>Placement Probability</p>
          <div className="text-6xl font-black" style={{ color: "#2563eb" }}>{latest.placement_probability}%</div>
          <div className="h-2 rounded-full mt-2" style={{ background: "#e2e8f0" }}>
            <div className="h-full rounded-full" style={{ width: `${latest.placement_probability}%`, background: "linear-gradient(90deg, #2563eb, #f97316)" }} />
          </div>
        </div>
        <div className="rounded-2xl p-6 space-y-3" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <p className="text-xs uppercase tracking-widest" style={{ color: "#64748b" }}>Score Breakdown</p>
          {[
            { label: "Aptitude", val: latest.aptitude_score, color: "#f97316" },
            { label: "Technical", val: latest.technical_score, color: "#2563eb" },
            { label: "Communication", val: latest.communication_score, color: "#059669" },
            { label: "Behavioral", val: latest.behavioral_score, color: "#7c3aed" },
          ].map(({ label, val, color }) => (
            <div key={label} className="flex items-center gap-2">
              <span className="text-xs w-24" style={{ color: "#64748b" }}>{label}</span>
              <div className="flex-1 h-2 rounded-full" style={{ background: "#e2e8f0" }}>
                <div className="h-full rounded-full" style={{ width: `${val}%`, background: color }} />
              </div>
              <span className="text-xs font-semibold w-8 text-right" style={{ color }}>{val}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Radar + History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl p-6" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <h2 className="font-semibold mb-4" style={{ color: "#1e3a5f" }}>Skill Radar</h2>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 12 }} />
              <Radar dataKey="score" stroke="#f97316" fill="#f97316" fillOpacity={0.25} dot={{ fill: "#f97316", r: 4 }} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {historyData.length > 1 && (
          <div className="rounded-2xl p-6" style={{ background: "white", border: "1px solid #e2e8f0" }}>
            <h2 className="font-semibold mb-4" style={{ color: "#1e3a5f" }}>Progress Over Attempts</h2>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="CRI" stroke="#f97316" fill="#fff7ed" strokeWidth={2} />
                <Area type="monotone" dataKey="Placement" stroke="#2563eb" fill="#eff6ff" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Improvement Roadmap */}
      {latest.improvement_roadmap && (
        <div className="rounded-2xl p-6 space-y-4" style={{ background: "white", border: "1px solid #e2e8f0" }}>
          <h2 className="font-semibold flex items-center gap-2" style={{ color: "#1e3a5f" }}>
            <BookOpen size={16} style={{ color: "#f97316" }} /> Your Improvement Roadmap
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(latest.improvement_roadmap).map(([cat, items]) => {
              const catColor = { aptitude: "#f97316", technical: "#2563eb", communication: "#059669", behavioral: "#7c3aed" }[cat];
              return (
                <div key={cat} className="rounded-xl p-4 space-y-2" style={{ background: `${catColor}08`, border: `1px solid ${catColor}20` }}>
                  <p className="text-sm font-semibold capitalize" style={{ color: catColor }}>{cat}</p>
                  <ul className="space-y-1">
                    {(Array.isArray(items) ? items : []).map((tip, i) => (
                      <li key={i} className="text-xs flex items-start gap-2" style={{ color: "#64748b" }}>
                        <span style={{ color: catColor }}>•</span> {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <CommunityCTA source="signed_user" />
    </div>
  );
}
