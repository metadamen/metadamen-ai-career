import React, { useMemo, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from "recharts";
import { TrendingUp, Award, ChevronUp, ChevronDown, Brain, Building2 } from "lucide-react";

// ── helpers ──────────────────────────────────────────────────────────────────
const SEVEN_DAYS_AGO = Date.now() - 7 * 24 * 60 * 60 * 1000;
const isActive = (report) => report && new Date(report.updated_date).getTime() > SEVEN_DAYS_AGO;
const getCRI = (report) => report?.overall_cri ?? report?.cri_points ?? 0;

const criColor = (cri) => {
  if (cri >= 80) return "#16a34a";
  if (cri >= 70) return "#f97316";
  return "#dc2626";
};

const getRecommendationTag = (report) => {
  if (!report) return null;
  const cri = getCRI(report);
  if (cri >= 95) return { label: "MetaDamen Recommended", color: "#7c3aed", bg: "#faf5ff" };
  if ((report.technical_score ?? 0) >= 80) return { label: "Cisco Ready", color: "#0891b2", bg: "#ecfeff" };
  if ((report.aptitude_score ?? 0) >= 80) return { label: "TCS Ready", color: "#2563eb", bg: "#eff6ff" };
  if ((report.communication_score ?? 0) >= 80) return { label: "Accenture Ready", color: "#16a34a", bg: "#f0fdf4" };
  return { label: "Placement Ready", color: "#f97316", bg: "#fff7ed" };
};

const READINESS_COLORS = { ready: "#16a34a", almost: "#f97316", not: "#dc2626" };

// ── Executive Summary Cards ───────────────────────────────────────────────────
function SummaryCards({ students, criMap }) {
  const totalColleges = useMemo(() => new Set(students.map(s => s.college).filter(Boolean)).size, [students]);
  const totalStudents = students.length;
  const activeStudents = students.filter(s => isActive(criMap[s.email || s.id])).length;
  const placementReady = students.filter(s => getCRI(criMap[s.email || s.id]) >= 88).length;
  const allCRIs = students.map(s => getCRI(criMap[s.email || s.id])).filter(c => c > 0);
  const avgCRI = allCRIs.length ? (allCRIs.reduce((a, b) => a + b, 0) / allCRIs.length).toFixed(1) : "0";

  const cards = [
    { label: "Total Colleges", value: totalColleges, icon: "🏛️", color: "#7c3aed", bg: "#faf5ff" },
    { label: "Registered Students", value: totalStudents, icon: "👥", color: "#2563eb", bg: "#eff6ff" },
    { label: "Active (7 days)", value: activeStudents, icon: "⚡", color: "#16a34a", bg: "#f0fdf4" },
    { label: "Placement Ready", value: placementReady, icon: "🏆", color: "#f97316", bg: "#fff7ed" },
    { label: "Global Avg CRI", value: `${avgCRI}%`, icon: "📊", color: "#0891b2", bg: "#ecfeff" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      {cards.map((c, i) => (
        <div key={i} className="bg-white rounded-2xl p-4 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xl">{c.icon}</span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: c.bg, color: c.color }}>Live</span>
          </div>
          <p className="text-2xl font-black" style={{ color: c.color }}>{value(c.value)}</p>
          <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>{c.label}</p>
        </div>
      ))}
    </div>
  );
}

function value(v) { return typeof v === "number" ? v.toLocaleString() : v; }

// ── College Performance Table ──────────────────────────────────────────────────
function CollegeTable({ students, criMap, filterCollege, onFilter }) {
  const [sortBy, setSortBy] = useState("avgCRI");
  const [sortDir, setSortDir] = useState("desc");

  const collegeData = useMemo(() => {
    const map = {};
    students.forEach(s => {
      const col = s.college || "Unknown College";
      if (!map[col]) map[col] = [];
      map[col].push(s);
    });
    return Object.entries(map).map(([college, studs]) => {
      const reports = studs.map(s => criMap[s.email || s.id]).filter(Boolean);
      const activeCount = studs.filter(s => isActive(criMap[s.email || s.id])).length;
      const activeCRIs = studs.filter(s => isActive(criMap[s.email || s.id]))
        .map(s => getCRI(criMap[s.email || s.id])).filter(c => c > 0);
      const avgCRI = activeCRIs.length ? Math.round(activeCRIs.reduce((a, b) => a + b, 0) / activeCRIs.length) : 0;
      const placementReady = studs.filter(s => getCRI(criMap[s.email || s.id]) >= 88).length;
      return { college, total: studs.length, active: activeCount, avgCRI, placementReady, readinessPct: studs.length ? Math.round((placementReady / studs.length) * 100) : 0 };
    });
  }, [students, criMap]);

  const sorted = [...collegeData].sort((a, b) => {
    const mul = sortDir === "desc" ? -1 : 1;
    return (a[sortBy] - b[sortBy]) * mul;
  });

  const toggle = (field) => {
    if (sortBy === field) setSortDir(d => d === "desc" ? "asc" : "desc");
    else { setSortBy(field); setSortDir("desc"); }
  };

  const SortIcon = ({ field }) => sortBy === field
    ? (sortDir === "desc" ? <ChevronDown size={11} /> : <ChevronUp size={11} />)
    : <ChevronDown size={11} style={{ opacity: 0.3 }} />;

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
      <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "#f1f5f9" }}>
        <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>🏛️ College Performance Index</h3>
        <span className="text-xs" style={{ color: "#94a3b8" }}>{sorted.length} colleges</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead style={{ background: "#f8fafc" }}>
            <tr>
              <th className="text-left px-4 py-3 font-bold" style={{ color: "#94a3b8" }}>College</th>
              <th className="text-center px-3 py-3 font-bold cursor-pointer" style={{ color: "#94a3b8" }} onClick={() => toggle("total")}>
                <span className="flex items-center justify-center gap-1">Students <SortIcon field="total" /></span>
              </th>
              <th className="text-center px-3 py-3 font-bold cursor-pointer" style={{ color: "#94a3b8" }} onClick={() => toggle("active")}>
                <span className="flex items-center justify-center gap-1">Active <SortIcon field="active" /></span>
              </th>
              <th className="text-center px-3 py-3 font-bold cursor-pointer" style={{ color: "#94a3b8" }} onClick={() => toggle("avgCRI")}>
                <span className="flex items-center justify-center gap-1">Avg CRI <SortIcon field="avgCRI" /></span>
              </th>
              <th className="text-center px-3 py-3 font-bold cursor-pointer" style={{ color: "#94a3b8" }} onClick={() => toggle("placementReady")}>
                <span className="flex items-center justify-center gap-1">Ready <SortIcon field="placementReady" /></span>
              </th>
              <th className="text-center px-3 py-3 font-bold cursor-pointer" style={{ color: "#94a3b8" }} onClick={() => toggle("readinessPct")}>
                <span className="flex items-center justify-center gap-1">Readiness% <SortIcon field="readinessPct" /></span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center" style={{ color: "#94a3b8" }}>No data yet</td></tr>
            )}
            {sorted.map((c, i) => (
              <tr key={i} className="border-t hover:bg-blue-50/30 cursor-pointer transition-colors"
                style={{ borderColor: "#f1f5f9" }}
                onClick={() => onFilter(filterCollege === c.college ? "" : c.college)}>
                <td className="px-4 py-3 font-semibold" style={{ color: "#1e3a5f" }}>
                  <div className="flex items-center gap-2">
                    <Building2 size={12} style={{ color: "#94a3b8" }} />
                    {c.college}
                  </div>
                </td>
                <td className="px-3 py-3 text-center" style={{ color: "#64748b" }}>{c.total}</td>
                <td className="px-3 py-3 text-center" style={{ color: "#64748b" }}>{c.active}</td>
                <td className="px-3 py-3 text-center">
                  <span className="font-black px-2 py-0.5 rounded-full text-white text-xs"
                    style={{ background: criColor(c.avgCRI) }}>{c.avgCRI || "—"}</span>
                </td>
                <td className="px-3 py-3 text-center font-bold" style={{ color: "#16a34a" }}>{c.placementReady}</td>
                <td className="px-3 py-3 text-center">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
                      <div className="h-full rounded-full" style={{ width: `${c.readinessPct}%`, background: criColor(c.readinessPct) }} />
                    </div>
                    <span className="font-bold text-xs" style={{ color: criColor(c.readinessPct), minWidth: 28 }}>{c.readinessPct}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Top Performers ────────────────────────────────────────────────────────────
function TopPerformers({ students, criMap, filterCollege }) {
  const topStudents = useMemo(() => {
    return students
      .filter(s => {
        const cri = getCRI(criMap[s.email || s.id]);
        const collegeOk = !filterCollege || s.college === filterCollege;
        return cri >= 88 && collegeOk;
      })
      .map(s => {
        const report = criMap[s.email || s.id];
        const tag = getRecommendationTag(report);
        return { name: s.full_name, college: s.college || "—", cri: getCRI(report), tag, report };
      })
      .sort((a, b) => b.cri - a.cri)
      .slice(0, 20);
  }, [students, criMap, filterCollege]);

  if (topStudents.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 shadow-sm text-center" style={{ border: "1px solid #e2e8f0" }}>
        <p className="text-2xl mb-2">🏆</p>
        <p className="font-bold text-sm" style={{ color: "#1e3a5f" }}>No Placement-Ready Students Yet</p>
        <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>Students who score CRI ≥ 88% will appear here.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
      <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: "#f1f5f9" }}>
        <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>🏆 Top Performers — Placement Ready</h3>
        <span className="text-xs font-bold px-2 py-1 rounded-full" style={{ background: "#f0fdf4", color: "#16a34a", border: "1px solid #86efac" }}>
          {topStudents.length} students
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead style={{ background: "#f8fafc" }}>
            <tr>
              {["#", "Student", "College", "CRI Score", "Tag"].map(h => (
                <th key={h} className="text-left px-4 py-3 font-bold uppercase tracking-wider" style={{ color: "#94a3b8" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topStudents.map((s, i) => (
              <tr key={i} className="border-t" style={{ borderColor: "#f1f5f9" }}>
                <td className="px-4 py-3 font-black" style={{ color: "#94a3b8" }}>{i + 1}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white flex-shrink-0"
                      style={{ background: `hsl(${(i * 47) % 360},70%,55%)` }}>
                      {(s.name || "?")[0].toUpperCase()}
                    </div>
                    <span className="font-bold" style={{ color: "#1e3a5f" }}>{s.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3" style={{ color: "#64748b" }}>{s.college}</td>
                <td className="px-4 py-3">
                  <span className="font-black text-sm px-2 py-0.5 rounded-full text-white"
                    style={{ background: criColor(s.cri) }}>{s.cri}%</span>
                </td>
                <td className="px-4 py-3">
                  {s.tag && (
                    <span className="px-2 py-1 rounded-full text-xs font-bold"
                      style={{ background: s.tag.bg, color: s.tag.color }}>
                      ⭐ {s.tag.label}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── Readiness Forecast ────────────────────────────────────────────────────────
function ReadinessForecast({ students, criMap, filterCollege }) {
  const { ready, almost, notReady } = useMemo(() => {
    const filtered = filterCollege ? students.filter(s => s.college === filterCollege) : students;
    const r = filtered.filter(s => getCRI(criMap[s.email || s.id]) >= 88).length;
    const a = filtered.filter(s => { const c = getCRI(criMap[s.email || s.id]); return c >= 75 && c < 88; }).length;
    const n = filtered.filter(s => getCRI(criMap[s.email || s.id]) < 75).length;
    return { ready: r, almost: a, notReady: n };
  }, [students, criMap, filterCollege]);

  const total = ready + almost + notReady || 1;
  const segments = [
    { label: "Ready (CRI ≥ 88%)", count: ready, pct: Math.round((ready / total) * 100), color: "#16a34a", bg: "#f0fdf4", border: "#86efac" },
    { label: "Almost Ready (75–87%)", count: almost, pct: Math.round((almost / total) * 100), color: "#f97316", bg: "#fff7ed", border: "#fed7aa" },
    { label: "Not Ready (< 75%)", count: notReady, pct: Math.round((notReady / total) * 100), color: "#dc2626", bg: "#fef2f2", border: "#fecaca" },
  ];

  const pieData = segments.map(s => ({ name: s.label, value: s.count }));
  const COLORS = ["#16a34a", "#f97316", "#dc2626"];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <h3 className="font-black text-sm mb-4" style={{ color: "#1e3a5f" }}>📈 Campus Drive Readiness Forecast</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
        <div>
          {segments.map((seg, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between mb-1">
                <span className="text-xs font-semibold" style={{ color: "#475569" }}>{seg.label}</span>
                <span className="text-xs font-black" style={{ color: seg.color }}>{seg.count} ({seg.pct}%)</span>
              </div>
              <div className="h-3 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${seg.pct}%`, background: seg.color }} />
              </div>
            </div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={160}>
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
              {pieData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
            </Pie>
            <Tooltip contentStyle={{ borderRadius: "10px", fontSize: "11px" }} />
            <Legend iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// ── Skill Gap Analysis ────────────────────────────────────────────────────────
function SkillGapPanel({ students, criMap }) {
  const skills = useMemo(() => {
    const reports = students.map(s => criMap[s.email || s.id]).filter(Boolean);
    if (!reports.length) return [];
    const check = (field, threshold = 60) => reports.filter(r => (r[field] ?? 100) < threshold).length;
    return [
      { skill: "Aptitude / Quantitative", weak: check("aptitude_score"), impact: "High" },
      { skill: "Technical (DSA/OS/DBMS)", weak: check("technical_score"), impact: "High" },
      { skill: "Communication", weak: check("communication_score"), impact: "Medium" },
      { skill: "Behavioral / HR", weak: check("behavioral_score"), impact: "Medium" },
    ].sort((a, b) => b.weak - a.weak);
  }, [students, criMap]);

  const impactColor = { High: "#dc2626", Medium: "#f97316", Low: "#16a34a" };
  const total = students.length || 1;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <h3 className="font-black text-sm mb-4" style={{ color: "#1e3a5f" }}>🔍 Skill Gap Analysis</h3>
      {skills.length === 0 ? (
        <p className="text-xs text-center py-4" style={{ color: "#94a3b8" }}>Not enough CRI data yet</p>
      ) : (
        <div className="space-y-3">
          {skills.map((s, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold" style={{ color: "#475569" }}>{s.skill}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black" style={{ color: "#1e3a5f" }}>{s.weak} students</span>
                    <span className="text-xs font-bold px-1.5 py-0.5 rounded"
                      style={{ background: `${impactColor[s.impact]}20`, color: impactColor[s.impact] }}>
                      {s.impact}
                    </span>
                  </div>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
                  <div className="h-full rounded-full"
                    style={{ width: `${Math.round((s.weak / total) * 100)}%`, background: impactColor[s.impact] }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── AI Recommendations ────────────────────────────────────────────────────────
function AIRecsPanel({ students, criMap }) {
  const recs = useMemo(() => {
    const collegeMap = {};
    students.forEach(s => {
      const col = s.college || "Unknown College";
      if (!collegeMap[col]) collegeMap[col] = [];
      collegeMap[col].push(s);
    });
    return Object.entries(collegeMap).map(([college, studs]) => {
      const reports = studs.map(s => criMap[s.email || s.id]).filter(Boolean);
      if (!reports.length) return null;
      const weakTech = reports.filter(r => (r.technical_score ?? 100) < 60).length;
      const weakApt = reports.filter(r => (r.aptitude_score ?? 100) < 60).length;
      const weakComm = reports.filter(r => (r.communication_score ?? 100) < 60).length;
      const issues = [];
      if (weakTech > studs.length * 0.3) issues.push({ issue: `${Math.round((weakTech / studs.length) * 100)}% weak in Technical Skills`, rec: "Assign DSA & Technical Hub Module", days: 21 });
      if (weakApt > studs.length * 0.3) issues.push({ issue: `${Math.round((weakApt / studs.length) * 100)}% weak in Aptitude`, rec: "Assign Aptitude Mastery Module", days: 14 });
      if (weakComm > studs.length * 0.3) issues.push({ issue: `${Math.round((weakComm / studs.length) * 100)}% weak in Communication`, rec: "Assign ARIA Interview Practice", days: 10 });
      if (!issues.length) return null;
      return { college, issues: issues.slice(0, 2) };
    }).filter(Boolean).slice(0, 4);
  }, [students, criMap]);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <div className="flex items-center gap-2 mb-4">
        <Brain size={16} style={{ color: "#7c3aed" }} />
        <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>AI Recommendations</h3>
      </div>
      {recs.length === 0 ? (
        <div className="rounded-xl p-4 text-center" style={{ background: "#f0fdf4", border: "1px solid #86efac" }}>
          <p className="text-sm font-bold" style={{ color: "#16a34a" }}>🎉 All colleges performing well!</p>
          <p className="text-xs mt-1" style={{ color: "#64748b" }}>No critical skill gaps detected.</p>
        </div>
      ) : recs.map((r, i) => (
        <div key={i} className="mb-3 rounded-xl p-3" style={{ background: "#faf5ff", border: "1px solid #e9d5ff" }}>
          <p className="text-xs font-black" style={{ color: "#7c3aed" }}>🏛️ {r.college}</p>
          {r.issues.map((iss, j) => (
            <div key={j} className="mt-2">
              <p className="text-xs" style={{ color: "#475569" }}>⚠️ {iss.issue}</p>
              <p className="text-xs font-semibold mt-0.5" style={{ color: "#1e3a5f" }}>→ {iss.rec}</p>
              <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>Est. improvement: {iss.days} days</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

// ── College Leaderboard ───────────────────────────────────────────────────────
function CollegeLeaderboard({ students, criMap }) {
  const ranked = useMemo(() => {
    const map = {};
    students.forEach(s => {
      const col = s.college || "Unknown";
      if (!map[col]) map[col] = [];
      map[col].push(s);
    });
    return Object.entries(map).map(([college, studs]) => {
      const cris = studs.map(s => getCRI(criMap[s.email || s.id])).filter(c => c > 0);
      const avgCRI = cris.length ? Math.round(cris.reduce((a, b) => a + b, 0) / cris.length) : 0;
      const placementReady = studs.filter(s => getCRI(criMap[s.email || s.id]) >= 88).length;
      return { college, avgCRI, placementReady, total: studs.length };
    }).filter(c => c.avgCRI > 0).sort((a, b) => b.avgCRI - a.avgCRI).slice(0, 10);
  }, [students, criMap]);

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
      <div className="px-5 py-4 border-b" style={{ borderColor: "#f1f5f9", background: "linear-gradient(135deg, #1e3a5f, #2563eb)" }}>
        <div className="flex items-center gap-2">
          <Award size={16} className="text-yellow-400" />
          <h3 className="font-black text-sm text-white">College Leaderboard</h3>
          <span className="text-xs text-white/60 ml-auto">Ranked by Avg CRI</span>
        </div>
      </div>
      {ranked.length === 0 ? (
        <p className="px-5 py-8 text-center text-xs" style={{ color: "#94a3b8" }}>Not enough data to rank colleges yet</p>
      ) : (
        <table className="w-full text-xs">
          <thead style={{ background: "#f8fafc" }}>
            <tr>
              {["Rank", "College", "Avg CRI", "Ready Students"].map(h => (
                <th key={h} className="text-left px-4 py-3 font-bold uppercase tracking-wider" style={{ color: "#94a3b8" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ranked.map((c, i) => (
              <tr key={i} className="border-t" style={{ borderColor: "#f1f5f9", background: i < 3 ? `${["#fffbeb", "#f8fafc", "#fef9f0"][i]}` : "white" }}>
                <td className="px-4 py-3 font-black text-lg">{medals[i] || `#${i + 1}`}</td>
                <td className="px-4 py-3 font-semibold" style={{ color: "#1e3a5f" }}>{c.college}</td>
                <td className="px-4 py-3">
                  <span className="font-black text-sm px-2 py-0.5 rounded-full text-white"
                    style={{ background: criColor(c.avgCRI) }}>{c.avgCRI}%</span>
                </td>
                <td className="px-4 py-3 font-bold" style={{ color: "#16a34a" }}>
                  {c.placementReady} <span style={{ color: "#94a3b8", fontWeight: 400 }}>/ {c.total}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// ── CRI Distribution Chart ────────────────────────────────────────────────────
function CRIDistribution({ students, criMap }) {
  const data = useMemo(() => {
    const buckets = { "0–25": 0, "26–50": 0, "51–75": 0, "76–87": 0, "88–100": 0 };
    students.forEach(s => {
      const cri = getCRI(criMap[s.email || s.id]);
      if (cri <= 25) buckets["0–25"]++;
      else if (cri <= 50) buckets["26–50"]++;
      else if (cri <= 75) buckets["51–75"]++;
      else if (cri <= 87) buckets["76–87"]++;
      else buckets["88–100"]++;
    });
    return Object.entries(buckets).map(([range, count]) => ({ range, count }));
  }, [students, criMap]);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <h3 className="font-black text-sm mb-4" style={{ color: "#1e3a5f" }}>📊 CRI Score Distribution</h3>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="range" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Students">
            {data.map((entry, i) => (
              <Cell key={i} fill={["#dc2626", "#f97316", "#f59e0b", "#3b82f6", "#16a34a"][i]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ── Main Placement Dashboard ──────────────────────────────────────────────────
export default function PlacementDashboard({ students, criReports }) {
  const [filterCollege, setFilterCollege] = useState("");

  // Build criMap: email → report
  const criMap = useMemo(() => {
    const map = {};
    criReports.forEach(r => { if (r.user_id) map[r.user_id] = r; });
    return map;
  }, [criReports]);

  const filteredStudents = filterCollege ? students.filter(s => s.college === filterCollege) : students;
  const colleges = useMemo(() => [...new Set(students.map(s => s.college).filter(Boolean))].sort(), [students]);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-xl font-black" style={{ color: "#1e3a5f" }}>🎯 Placement Intelligence Dashboard</h2>
          <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>Live data from Student & CRI Report entities</p>
        </div>
        {/* Filters */}
        <div className="flex items-center gap-3 flex-wrap">
          <select
            value={filterCollege}
            onChange={e => setFilterCollege(e.target.value)}
            className="px-3 py-2 rounded-xl text-xs font-semibold outline-none"
            style={{ border: "1px solid #e2e8f0", color: "#1e3a5f", background: "white" }}>
            <option value="">All Colleges</option>
            {colleges.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {filterCollege && (
            <button onClick={() => setFilterCollege("")}
              className="px-3 py-2 rounded-xl text-xs font-bold"
              style={{ background: "#fee2e2", color: "#dc2626" }}>
              ✕ Clear
            </button>
          )}
        </div>
      </div>

      {/* 1. Executive Summary */}
      <SummaryCards students={students} criMap={criMap} />

      {/* 2. CRI Distribution + Readiness Forecast */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <CRIDistribution students={filteredStudents} criMap={criMap} />
        <ReadinessForecast students={filteredStudents} criMap={criMap} filterCollege={filterCollege} />
      </div>

      {/* 3. College Performance Table */}
      <CollegeTable students={students} criMap={criMap} filterCollege={filterCollege} onFilter={setFilterCollege} />

      {/* 4. Top Performers */}
      <TopPerformers students={students} criMap={criMap} filterCollege={filterCollege} />

      {/* 5. Skill Gap + AI Recs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <SkillGapPanel students={filteredStudents} criMap={criMap} />
        <AIRecsPanel students={students} criMap={criMap} />
      </div>

      {/* 6. College Leaderboard */}
      <CollegeLeaderboard students={students} criMap={criMap} />
    </div>
  );
}