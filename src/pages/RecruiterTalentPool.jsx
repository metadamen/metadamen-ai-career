import React, { useState, useEffect, useMemo } from "react";
import { base44 } from "@/api/base44Client";
import { Search, Filter, Star, Target, Users, TrendingUp, Download } from "lucide-react";
import { getPlacementProbability, getReadinessStatus } from "@/components/dashboard/PlacementProbabilityGauge";

function ReadinessBadge({ cri }) {
  const r = getReadinessStatus(cri);
  return (
    <span className="px-2.5 py-1 rounded-full text-xs font-bold"
      style={{ background: r.bg, color: r.color, border: `1px solid ${r.border}` }}>
      {r.emoji} {r.label}
    </span>
  );
}

function StarRating({ count }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star key={i} size={11} style={{ color: i <= count ? "#f97316" : "#e2e8f0", fill: i <= count ? "#f97316" : "#e2e8f0" }} />
      ))}
      <span className="ml-1 text-xs font-semibold" style={{ color: "#64748b" }}>{count}/5</span>
    </div>
  );
}

export default function RecruiterTalentPool() {
  const [students, setStudents] = useState([]);
  const [criReports, setCriReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterCollege, setFilterCollege] = useState("");
  const [filterMinCRI, setFilterMinCRI] = useState(0);
  const [filterReadiness, setFilterReadiness] = useState("");
  const [filterSkill, setFilterSkill] = useState("");
  const [filterPlacementReady, setFilterPlacementReady] = useState(false);
  const [sortBy, setSortBy] = useState("cri_desc");

  useEffect(() => {
    Promise.all([
      base44.entities.Student.list("-total_points", 200),
      base44.entities.CRIReport.list("-created_date", 500),
    ]).then(([s, r]) => {
      setStudents(s || []);
      setCriReports(r || []);
      setLoading(false);
    });
  }, []);

  // Build criMap: user_id → latest report
  const criMap = useMemo(() => {
    const map = {};
    [...criReports].sort((a, b) => (b.attempt_number || 0) - (a.attempt_number || 0))
      .forEach(r => { if (r.user_id && !map[r.user_id]) map[r.user_id] = r; });
    return map;
  }, [criReports]);

  const colleges = useMemo(() => [...new Set(students.map(s => s.college).filter(Boolean))].sort(), [students]);

  // Talent pool: CRI ≥ 88 OR manually set filter
  const talentPool = useMemo(() => {
    const minCRI = filterMinCRI > 0 ? filterMinCRI : 0;
    return students.map(s => {
      const uid = s.user_id || s.id || s.email;
      const report = criMap[uid];
      const cri = Math.round(report?.overall_cri || 0);
      const prob = getPlacementProbability(cri);
      const modules = [
        s.aptitude_status === "passed" ? "Aptitude" : null,
        s.technical_status === "passed" ? "Technical" : null,
        s.communication_status === "passed" ? "Communication" : null,
        s.hr_status === "passed" ? "HR" : null,
      ].filter(Boolean);
      return { ...s, cri, prob, modules, report };
    }).filter(s => {
      const r = getReadinessStatus(s.cri);
      if (s.cri < minCRI) return false;
      if (filterCollege && s.college !== filterCollege) return false;
      if (filterReadiness && r.label !== filterReadiness) return false;
      if (filterSkill && !s.modules.includes(filterSkill)) return false;
      // "Placement Ready" auto-filter: CRI≥88, modules≥3, stars≥4
      if (filterPlacementReady && !(s.cri >= 88 && s.modules.length >= 3 && (s.total_stars || 0) >= 4)) return false;
      if (search) {
        const q = search.toLowerCase();
        if (!(s.full_name?.toLowerCase().includes(q) || s.email?.toLowerCase().includes(q) || s.college?.toLowerCase().includes(q))) return false;
      }
      return true;
    });
  }, [students, criMap, filterMinCRI, filterCollege, filterReadiness, filterSkill, filterPlacementReady, search]);

  const sorted = useMemo(() => {
    const arr = [...talentPool];
    if (sortBy === "cri_desc") arr.sort((a, b) => b.cri - a.cri);
    else if (sortBy === "prob_desc") arr.sort((a, b) => b.prob.pct - a.prob.pct);
    else if (sortBy === "stars_desc") arr.sort((a, b) => (b.total_stars || 0) - (a.total_stars || 0));
    return arr;
  }, [talentPool, sortBy]);

  const placementReadyCount = talentPool.filter(s => s.cri >= 88).length;
  const almostReadyCount = talentPool.filter(s => s.cri >= 75 && s.cri < 88).length;
  const autoQualifiedCount = talentPool.filter(s => s.cri >= 88 && s.modules.length >= 3 && (s.total_stars || 0) >= 4).length;

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#f8fafc" }}>
      <div className="text-center space-y-3">
        <div className="w-10 h-10 border-4 border-t-orange-500 border-blue-200 rounded-full animate-spin mx-auto" />
        <p className="text-sm" style={{ color: "#64748b" }}>Loading talent pool...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen" style={{ background: "#f8fafc" }}>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl font-black" style={{ color: "#1e3a5f" }}>🎯 Recruiter Talent Pool</h1>
            <p className="text-sm mt-1" style={{ color: "#64748b" }}>High-readiness candidates ready for campus placement</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: "#f0fdf4", border: "1px solid #86efac" }}>
            <Users size={14} style={{ color: "#16a34a" }} />
            <span className="text-sm font-black" style={{ color: "#16a34a" }}>{sorted.length} Candidates</span>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {[
            { label: "Total Candidates", value: sorted.length, color: "#2563eb", icon: "👥" },
            { label: "Placement Ready", value: placementReadyCount, color: "#16a34a", icon: "🏆" },
            { label: "Almost Ready", value: almostReadyCount, color: "#f97316", icon: "⚡" },
            { label: "Avg CRI", value: sorted.length ? Math.round(sorted.reduce((s, c) => s + c.cri, 0) / sorted.length) + "%" : "—", color: "#7c3aed", icon: "📊" },
            { label: "Auto-Qualified", value: autoQualifiedCount, color: "#16a34a", icon: "⭐" },
          ].map(({ label, value, color, icon }) => (
            <div key={label} className="bg-white rounded-2xl p-4 text-center shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
              <p className="text-xl mb-1">{icon}</p>
              <p className="text-2xl font-black" style={{ color }}>{value}</p>
              <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-4 shadow-sm flex flex-wrap gap-3 items-center" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center gap-2 flex-1 min-w-48 rounded-xl px-3 py-2" style={{ border: "1px solid #e2e8f0" }}>
            <Search size={14} style={{ color: "#94a3b8" }} />
            <input placeholder="Search name, email, college..." value={search} onChange={e => setSearch(e.target.value)}
              className="flex-1 text-xs outline-none" style={{ color: "#1e3a5f" }} />
          </div>
          <select value={filterCollege} onChange={e => setFilterCollege(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold outline-none"
            style={{ border: "1px solid #e2e8f0", color: "#1e3a5f", background: "white" }}>
            <option value="">All Colleges</option>
            {colleges.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select value={filterMinCRI} onChange={e => setFilterMinCRI(Number(e.target.value))}
            className="px-3 py-2 rounded-xl text-xs font-semibold outline-none"
            style={{ border: "1px solid #e2e8f0", color: "#1e3a5f", background: "white" }}>
            <option value={0}>Any CRI</option>
            <option value={70}>CRI ≥ 70</option>
            <option value={75}>CRI ≥ 75</option>
            <option value={80}>CRI ≥ 80</option>
            <option value={88}>CRI ≥ 88 (Ready)</option>
            <option value={90}>CRI ≥ 90 (Top)</option>
          </select>
          <select value={filterReadiness} onChange={e => setFilterReadiness(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold outline-none"
            style={{ border: "1px solid #e2e8f0", color: "#1e3a5f", background: "white" }}>
            <option value="">All Readiness</option>
            <option value="Placement Ready">🏆 Placement Ready</option>
            <option value="Almost Ready">⚡ Almost Ready</option>
            <option value="Needs Improvement">📚 Needs Improvement</option>
          </select>
          <select value={filterSkill} onChange={e => setFilterSkill(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold outline-none"
            style={{ border: "1px solid #e2e8f0", color: "#1e3a5f", background: "white" }}>
            <option value="">All Skills</option>
            <option value="Aptitude">Aptitude</option>
            <option value="Technical">Technical</option>
            <option value="Communication">Communication</option>
            <option value="HR">HR</option>
          </select>
          <button
            onClick={() => setFilterPlacementReady(v => !v)}
            className="px-3 py-2 rounded-xl text-xs font-bold transition-all"
            style={{
              background: filterPlacementReady ? "#16a34a" : "white",
              color: filterPlacementReady ? "white" : "#16a34a",
              border: `1px solid ${filterPlacementReady ? "#16a34a" : "#86efac"}`
            }}>
            🏆 Auto-Qualify Filter
          </button>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold outline-none"
            style={{ border: "1px solid #e2e8f0", color: "#1e3a5f", background: "white" }}>
            <option value="cri_desc">Sort: CRI ↓</option>
            <option value="prob_desc">Sort: Probability ↓</option>
            <option value="stars_desc">Sort: Stars ↓</option>
          </select>
        </div>

        {/* Candidate Cards */}
        {sorted.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center" style={{ border: "1px solid #e2e8f0" }}>
            <p className="text-4xl mb-3">🎯</p>
            <p className="font-bold" style={{ color: "#64748b" }}>No candidates match the current filters</p>
            <p className="text-sm mt-1" style={{ color: "#94a3b8" }}>Try adjusting the CRI threshold or readiness filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {sorted.map((s, i) => {
              const prob = getPlacementProbability(s.cri);
              return (
                <div key={s.id || i} className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
                  style={{ border: s.cri >= 88 && s.modules.length >= 3 && (s.total_stars || 0) >= 4 ? "2px solid #16a34a" : s.cri >= 88 ? "2px solid #86efac" : "1px solid #e2e8f0" }}>
                  {/* Auto-qualify badge */}
                  {s.cri >= 88 && s.modules.length >= 3 && (s.total_stars || 0) >= 4 && (
                    <div className="mb-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black"
                      style={{ background: "#f0fdf4", color: "#16a34a", border: "1px solid #86efac" }}>
                      🏆 Auto-Qualified for Talent Pool
                    </div>
                  )}
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center text-base font-black"
                        style={{ background: "linear-gradient(135deg, #eff6ff, #fff7ed)", color: "#2563eb" }}>
                        {(s.full_name || "S")[0].toUpperCase()}
                      </div>
                      <div>
                        <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>{s.full_name || "—"}</p>
                        <p className="text-xs" style={{ color: "#94a3b8" }}>{s.college || "—"}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black" style={{ color: prob.color }}>{s.cri}%</p>
                      <p className="text-xs" style={{ color: "#94a3b8" }}>CRI</p>
                    </div>
                  </div>

                  {/* Readiness */}
                  <div className="flex items-center justify-between mb-3">
                    <ReadinessBadge cri={s.cri} />
                    <div className="flex items-center gap-1 text-xs font-bold" style={{ color: prob.color }}>
                      <Target size={11} />
                      {prob.pct}% placement probability
                    </div>
                  </div>

                  {/* Stars */}
                  <StarRating count={s.total_stars || 0} />

                  {/* Modules */}
                  {s.modules.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {s.modules.map(m => (
                        <span key={m} className="px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
                          ✅ {m}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* CRI bar */}
                  <div className="mt-3 space-y-1.5">
                    <div className="flex justify-between text-xs" style={{ color: "#94a3b8" }}>
                      <span>CRI Score</span><span className="font-bold" style={{ color: prob.color }}>{s.cri}%</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
                      <div className="h-full rounded-full" style={{ width: `${s.cri}%`, background: `linear-gradient(90deg, ${prob.color}, #2563eb)` }} />
                    </div>
                    {s.report?.initial_cri_score && s.report.initial_cri_score !== s.cri && (
                      <p className="text-xs" style={{ color: "#16a34a" }}>
                        📈 Growth: {s.report.initial_cri_score}% → {s.cri}% (+{s.cri - Math.round(s.report.initial_cri_score)}%)
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}